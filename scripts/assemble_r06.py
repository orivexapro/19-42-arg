"""Assemble the R06 picture with an unchanged AAC stream from the R05 review."""
import argparse
import json
import subprocess
from pathlib import Path

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument("r05", type=Path, help="Existing R05 MP4 with the approved timing")
parser.add_argument("output",type=Path)
args=parser.parse_args()
root=Path(__file__).resolve().parents[1]/"assets/cinematic"
frames=root/"braise-r06"
for i in range(1,481):
    if not (frames/f"f_{i:04d}.png").is_file():
        raise FileNotFoundError(f"Missing R06 frame {i}")
probe=json.loads(subprocess.check_output(["ffprobe","-v","error","-select_streams","a:0","-show_streams","-of","json",str(args.r05)]))
track=probe["streams"][0]
if track["codec_name"]!="aac" or track["channels"]!=2 or abs(float(track["duration"])-16)>.025:
    raise ValueError("Expected the 16-second stereo R05 AAC track")
subprocess.run(["ffmpeg","-nostdin","-v","error","-n",
    "-framerate","30","-start_number","1","-i",str(frames/"f_%04d.png"),
    "-loop","1","-framerate","30","-i",str(root/"source_assets/generated/desktop-review.png"),
    "-i",str(args.r05),"-filter_complex",
    "[0:v]setsar=1,format=yuv444p[a];[1:v]setsar=1,format=yuv444p[b];"
    "[a][b]xfade=transition=fade:duration=0.26:offset=15.70,format=yuv420p[v]",
    "-map","[v]","-map","2:a:0","-c:v","libx264","-crf","16","-preset","medium",
    "-c:a","copy","-t","16","-movflags","+faststart",str(args.output)],check=True)
