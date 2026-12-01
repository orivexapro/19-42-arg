"""Encode two deliverables directly from native 1080p PNGs with the approved screen match."""
import argparse
from pathlib import Path
import struct
import subprocess

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('master',type=Path)
args=parser.parse_args()
root=Path(__file__).resolve().parents[1]
cine=root/'assets/cinematic'
frames=cine/'braise-final-r01'
for i in range(1,481):
    with (frames/f'f_{i:04d}.png').open('rb') as f:
        header=f.read(24)
        if header[:8]!=b'\x89PNG\r\n\x1a\n' or struct.unpack('>II',header[16:24])!=(1920,1080):
            raise ValueError(f'Unexpected render header at frame {i}')
web=root/'assets/intro/paris-braise-final-r01.mp4'
outputs=[(args.master,'[master]',12,'256k'),(web,'[web]',21,'160k')]
command=['ffmpeg','-hide_banner','-v','error','-nostdin','-n',
         '-framerate','30','-start_number','1','-i',str(frames/'f_%04d.png'),
         '-loop','1','-framerate','30','-i',str(cine/'source_assets/generated/desktop-final-1080.png'),
         '-i',str(cine/'audio/final-r01/Paris-Braise_FINAL_R01.wav'),
         '-filter_complex','[0:v]setsar=1,scale=out_color_matrix=bt709:out_range=tv,format=yuv444p[a];'
         '[1:v]setsar=1,scale=out_color_matrix=bt709:out_range=tv,format=yuv444p[b];'
         '[a][b]xfade=transition=fade:duration=0.26:offset=15.70,format=yuv420p,split[master][web]']
for path,label,crf,audio_rate in outputs:
    command+=['-map',label,'-map','2:a:0','-t','16','-c:v','libx264','-preset','medium',
              '-crf',str(crf),'-g','60','-colorspace','bt709','-color_primaries','bt709',
              '-color_trc','bt709','-color_range','tv','-c:a','aac','-b:a',audio_rate,
              '-movflags','+faststart',str(path)]
subprocess.run(command,check=True)
