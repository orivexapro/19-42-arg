"""Print the final 48 kHz stereo mix and aligned 24-bit stems from the licensed field recordings."""
import subprocess
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[1] / 'assets/cinematic/audio'
OUT = ROOT / 'final-r01'
OUT.mkdir(exist_ok=True)
RATE = 48000
LENGTH = 16 * RATE
stems = {name: np.zeros((LENGTH, 2), dtype=np.float64)
         for name in ('door', 'steps', 'chair', 'computer', 'exterior')}

def record(bus, source, start, length, at, level, pan, band, attack=.018, release=.07):
    """Match the loudest 20-ms RMS window, retaining the dynamics inside the field recording."""
    command = ['ffmpeg','-nostdin','-v','error','-ss',str(start),'-i',str(ROOT/'source'/(source+'.mp3')),
               '-t',str(length),'-vn','-af',f'highpass=f={band[0]},lowpass=f={band[1]}',
               '-ac','1','-ar',str(RATE),'-f','f32le','pipe:1']
    audio = np.frombuffer(subprocess.check_output(command), dtype='<f4').astype(np.float64)
    t = np.arange(len(audio)) / RATE
    fade = np.minimum(np.clip(t/attack,0,1), np.clip((len(audio)/RATE-t)/release,0,1))
    audio *= np.sin(np.pi * fade / 2) ** 2
    windows = audio[:len(audio)//960*960].reshape(-1,960)
    loudest = np.max(np.mean(windows**2,axis=1))**.5
    scale = min(10**(level/20)/max(loudest,1e-8),10**((level+10)/20)/max(abs(audio)))
    audio *= scale
    position = (pan + 1) * np.pi/4
    sample = round(at * RATE)
    n = min(len(audio), LENGTH-sample)
    stems[bus][sample:sample+n] += audio[:n,None] * [np.cos(position),np.sin(position)]

# Closed window: keep the remote fire steady and leave room for the first latch.
record('exterior','exterior-embers',4,16,0,-43,-.33,(120,640),.6,.6)
# Low-level handle, release, seal of the door closing off camera once the gaze turns to Paris.
record('door','door-handle-open',.16,.41,1.00,-27.5,-.06,(145,3300),.032,.065)
record('door','door-handle-open',.58,.42,1.61,-33,-.19,(125,2100),.06,.10)
# Short wooden hinge under the first swing of the door.
record('door','wooden-hinge',.16,.65,1.81,-39,-.18,(320,2250),.09,.18)
record('door','door-handle-open',.99,.18,2.29,-34,-.25,(165,2300),.02,.04)
record('door','door-handle-open',1.17,.48,5.02,-34,.28,(145,1250),.075,.18)
# Distinct, softer shoe contacts. The recorded envelope crests at each animated footfall.
for frame, peak, level, pan in [
    (88,3.64,-29.3,-.13),(104,7.30,-30.8,.12),(121,9.96,-30,-.10),
    (138,11.66,-31,.12),(158,13.20,-31.6,-.12),(179,15.34,-32,.10),
    (213,18.66,-33,.09),(251,19.08,-30.6,-.13),(268,20.18,-31.4,.11),
    (285,32.22,-30.4,-.10),(300,33.74,-32,.09)]:
    record('steps','footsteps-interior',peak-.10,.35,(frame-1)/30-.10,
           level,pan,(145,3800),.024,.075)
record('chair','chair-drag',.46,1.12,6.53,-29.5,.13,(120,1900),.12,.22)
record('chair','chair-drag',8.29,.43,10.43,-34,0,(160,1550),.065,.13)
record('computer','power-click',0,.19,11.997,-32,.15,(250,3800),.008,.06)
record('computer','boot286',.10,3.92,12.08,-33,.06,(115,1750),.25,.25)

def write(name,data):
    if np.max(abs(data))>=1: raise ValueError(f'Clipped stem {name}')
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(RATE),'-ac','2',
                    '-i','pipe:0','-c:a','pcm_s24le',str(OUT/(name+'.wav'))],
                   input=data.astype('<f4').tobytes(),check=True)
for data in stems.values(): data *= 10**(4.5/20)
for name,data in stems.items(): write(name,data)
write('Paris-Braise_FINAL_R01',sum(stems.values()))
