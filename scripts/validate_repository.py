"""Check tracked internal Markdown links, naming and generated simulation copy."""
import posixpath
import re
import subprocess
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
paths = set(subprocess.check_output(
    ["git", "-C", str(ROOT), "ls-files"], text=True
).splitlines())
dirs = {str(parent.as_posix()) for file in paths for parent in Path(file).parents}
errors = []
checked = 0
for filename in sorted(paths):
    if not filename.endswith(".md"):
        continue
    text = (ROOT / filename).read_text(encoding="utf-8")
    for match in re.finditer(r'!?\[[^\]\n]*\]\(([^)\n]+)\)|(?:src|href)="([^"]+)"', text):
        value = (match[1] or match[2]).split(' "')[0].strip("<>")
        if not value or re.match(r"^(?:https?://|mailto:|#|data:)", value):
            continue
        checked += 1
        target = posixpath.normpath(posixpath.join(
            posixpath.dirname(filename), unquote(value.split("#")[0])
        ))
        if target not in paths and target not in dirs:
            errors.append(f"{filename}: missing {target}")
for filename in sorted(paths):
    if filename.startswith(("learning/", "hardware/", "simulation/")):
        if re.search(r"(?:^|/)(?:week|day|lesson|chapter|task|project|experiment)[_-]?\d+(?:[./_-]|$)", filename, re.I):
            errors.append(f"Chronological path: {filename}")
sim = ROOT / "simulation/motor_control/motor_control_lab.html"
public = ROOT / "website/public/motor_control_lab.html"
if sim.read_bytes() != public.read_bytes():
    errors.append("Generated simulator and website asset differ")
print(f"Checked {checked} relative Markdown/HTML paths and generated simulation copy.")
if errors:
    raise SystemExit("\n".join(errors))
print("PASS repository references and concept naming")
