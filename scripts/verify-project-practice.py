"""Execute every independent handbook mini-lab and compare its exact stdout."""
import json
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
source = (root / "src/data/projectPractice.ts").read_text(encoding="utf-8")
prefix = "export const projectPractice = "
suffix = " as const;"
assert source.startswith(prefix) and source.strip().endswith(suffix)
labs = json.loads(source.strip()[len(prefix):-len(suffix)])
manifest = json.loads((root / "public/project-starters/manifest.json").read_text(encoding="utf-8"))
assert set(labs) == {item["project"] for item in manifest}, "Missing or extra project exercises"
for project, lab in labs.items():
    assert len(lab["explain"]) >= 4 and len(lab["fixes"]) >= 3, project
    result = subprocess.run([sys.executable, "-I", "-c", lab["code"]],
                            capture_output=True, text=True, check=True, timeout=10)
    assert result.stdout.rstrip("\n") == lab["output"], (project, result.stdout, lab["output"])
    print("PASS", project)
print(f"PASS: {len(labs)} independent Python mini-labs")
