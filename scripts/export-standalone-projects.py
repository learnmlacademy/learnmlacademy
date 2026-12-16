"""Export independent project folders without creating remotes or uploading data."""
from hashlib import sha256
import json
from pathlib import Path, PurePosixPath
import re
import sys
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
KITS = ROOT / "public/project-starters"
PROJECTS = {
    "pdf-rag": (
        "PDF question answering with page citations",
        "pdf, rag, scikit-learn, streamlit",
        "PDF pages --> Text chunks --> TF-IDF vectors --> Cosine ranking --> Page citations",
        "Ask about cancellation. Check page 3 of the sample PDF before trusting the answer.",
    ),
    "ai-research-assistant": (
        "Research assistant with source checks",
        "ai-agents, information-retrieval, python, streamlit",
        "Question --> Plan --> Sources --> Notes --> Quote verification --> Report",
        "Run the offline tree-canopy example. Match a quotation in the report to a source in the trace.",
    ),
    "model-to-production": (
        "Churn prediction with FastAPI and model rollback",
        "mlops, fastapi, scikit-learn, model-monitoring",
        "IBM sample --> Training pipeline --> Versioned model --> FastAPI --> Prediction",
        "Train both versions, change the active version and restart the API. Check model-info before and after rollback.",
    ),
    "ai-content-creator": (
        "Content studio for a bookshop campaign",
        "streamlit, pydantic, python, structured-output",
        "Campaign brief --> Draft --> Schema checks --> Human review --> Export",
        "Use the offline template demo. Check every date, price and offer against the original brief.",
    ),
}


def standalone_readme(slug, folder, original):
    title, topics, flow, exercise = PROJECTS[slug]
    body = original.split("\n", 1)[1].lstrip()
    body = re.sub(r"## Learner path — get files before installing.*?(?=\n## )", "", body, flags=re.S)
    body = body.replace(f"projects/{folder}/app.py", "app.py").replace(f"projects/{folder}", slug)
    # The source ZIP omits website CI, screenshot scripts and recorded artifacts.
    lines = []
    for line in body.splitlines():
        line = line.split("; `scripts/capture_screenshots.py`")[0].split("; `.github/workflows/")[0]
        if "scripts/capture_screenshots.py" not in line and ".github/workflows/" not in line:
            lines.append(line)
    body = "\n".join(lines).replace(
        "and capture real Streamlit desktop/mobile screenshots in CI",
        "and inspect the Streamlit interface on desktop and mobile",
    ).replace("## Start from an empty folder", "## Run the project").replace(
        "## Begin from an empty VS Code folder", "## Run the project in VS Code")
    if slug == "model-to-production":
        body = body.replace("Python 3.13.16.", "Use Python 3.13 locally. For Docker, train with Python 3.13.16 to match the pinned image exactly.")
        body = body.split("## Continuous integration and engineering checks")[0] + """## Engineering checks

With both versions trained, drift references generated and v1 selected,
run `python -m scripts.final_checks` in a Git checkout with tracked source files.
Run `python -m scripts.smoke_http --version v1` with the v1 service running locally.
BUILD_RECORD.md and PROJECT_STATUS.md describe the upstream website repository.
This teaching service needs authentication, TLS, rate limits, monitoring and
business validation before any public deployment.
"""
    graph = " --> ".join(f"{chr(65+i)}[{stage}]" for i, stage in enumerate(flow.split(" --> ")))
    body = body.strip() + "\n"
    return f"""# {title}

[LearnMLAcademy walkthrough](https://www.learnmlacademy.com/projects/{slug}) · {topics}

Open the folder containing this README and requirements.txt in your terminal.

```mermaid
flowchart TD
    {graph}
```

**Try this first**\n\n{exercise}

{body}"""


def export(target):
    manifest = {entry["project"]: entry for entry in json.loads((KITS / "manifest.json").read_text())}
    target.mkdir(parents=True, exist_ok=False)
    for slug in PROJECTS:
        archive = KITS / f"{slug}.zip"
        if sha256(archive.read_bytes()).hexdigest() != manifest[slug]["sha256"]:
            raise ValueError(f"Starter checksum mismatch for {slug}")
        destination = target / slug
        with ZipFile(archive) as source:
            folder = PurePosixPath(source.namelist()[0]).parts[0]
            for entry in source.infolist():
                path = PurePosixPath(entry.filename)
                if path.is_absolute() or path.parts[0] != folder or ".." in path.parts or "\\" in entry.filename:
                    raise ValueError(f"Unexpected archive path {path}")
                if entry.is_dir():
                    continue
                out = destination.joinpath(*path.parts[1:])
                out.parent.mkdir(parents=True, exist_ok=True)
                with out.open("xb") as stream:
                    stream.write(source.read(entry))
        readme = destination / "README.md"
        revised = standalone_readme(slug, folder, readme.read_text(encoding="utf8"))
        if "git clone" in revised or "projects/" + folder + "/app.py" in revised:
            raise ValueError("Review upstream instructions for standalone use")
        readme.write_text(revised, encoding="utf8")
        with (destination / ".gitignore").open("a", encoding="utf8") as stream:
            stream.write("\n.env.*\n!.env.example\n")
            if slug == "pdf-rag":
                stream.write("sample_docs/\n")
        if slug == "model-to-production":
            smoke = destination / "scripts/smoke_http.py"
            smoke.write_text(smoke.read_text().replace("real HTTP to Docker container", "real HTTP to local service")
                             .replace('f"docker-', 'f"http-'))
            checks = destination / "scripts/final_checks.py"
            old = '["git", "ls-files", "projects/model-to-production"], cwd=ROOT.parents[1]'
            text = checks.read_text()
            if text.count(old) != 1:
                raise ValueError("Review the upstream Git check for standalone use")
            text = text.replace(old, '["git", "ls-files"], cwd=ROOT').replace(
                '    forbidden = ', '    assert "requirements.txt" in tracked\n    forbidden = ')
            checks.write_text(text.replace('"/.venv/" in path or "/__pycache__/" in path',
                                           '".venv/" in path or "__pycache__/" in path'))
            license_file = "data/IBM-LICENSE.txt"
            (destination / "data").mkdir(exist_ok=True)
            (destination / license_file).write_bytes((ROOT / "projects" / slug / license_file).read_bytes())
        print(destination)


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Provide a new output directory")
    export(Path(sys.argv[1]))
