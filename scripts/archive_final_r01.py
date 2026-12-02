"""Preserve a release checkout, 480 native render frames and the HQ master in a verified ZIP."""
import argparse
import hashlib
from pathlib import Path
import subprocess
import zipfile

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("master", type=Path)
parser.add_argument("archive", type=Path)
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
master = args.master.resolve(strict=True)
archive = args.archive.resolve()
if archive.exists():
    raise FileExistsError(archive)

def checksum(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()

tracked = subprocess.check_output(["git", "ls-files", "-z"], cwd=root)
entries = {name.decode(): root / name.decode() for name in tracked.split(b"\0") if name}
for frame in range(1, 481):
    member = f"assets/cinematic/braise-final-r01/f_{frame:04d}.png"
    entries[member] = root / member
master_member = "assets/cinematic/masters/" + master.name
if master_member not in entries or checksum(entries[master_member]) != checksum(master):
    raise ValueError("Archive the same HQ master as the release checkout")
web = "assets/intro/paris-braise-final-r01.mp4"
scene = "assets/cinematic/blender/19-41_Paris-Braise_FINAL_R01.blend"
if web not in entries or scene not in entries:
    raise ValueError("Commit the release scene and web movie before archiving")
commit = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=root, text=True).strip()
temporary = archive.with_suffix(".incomplete.zip")
with zipfile.ZipFile(temporary, "w", compression=zipfile.ZIP_STORED) as package:
    manifest = []
    for member, path in sorted(entries.items()):
        package.write(path, member)
        manifest.append(f"{checksum(path)}  {member}\n")
    package.writestr("SHA256SUMS.txt", "".join(manifest).encode("utf-8"))
    package.writestr("REVISION.txt", commit + "\n")

with zipfile.ZipFile(temporary) as package:
    damaged = package.testzip()
    if damaged:
        raise IOError(f"CRC mismatch: {damaged}")
    for member in (master_member, web, scene):
        with package.open(member) as stream:
            if hashlib.file_digest(stream, "sha256").hexdigest() != checksum(entries[member]):
                raise IOError(f"SHA-256 mismatch: {member}")
temporary.rename(archive)
print(f"{archive.name}: {len(entries)} assets; {archive.stat().st_size} bytes; SHA256 {checksum(archive)}")
