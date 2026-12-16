"""Build independently downloadable ZIPs and cloneable Git bundles locally."""
import argparse
import hashlib
from pathlib import Path
import runpy
import subprocess
import tempfile
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
starter = runpy.run_path(str(ROOT / 'scripts' / 'export-standalone-projects.py'))


def git(directory, *args):
    return subprocess.run(['git', *args], cwd=directory, check=True, text=True,
                          stdout=subprocess.PIPE).stdout.strip()


def files(directory):
    result = {}
    for path in directory.rglob('*'):
        relative = path.relative_to(directory)
        if '.git' in relative.parts or not path.is_file():
            continue
        if (path.is_symlink() or path.name.startswith('.env') or
                path.suffix in {'.csv', '.joblib', '.pyc', '.log', '.key', '.pem'} or
                any(name in relative.parts for name in ('.venv', '__pycache__', 'node_modules'))):
            raise ValueError(f'Unexpected file in starter: {relative}')
        result[relative.as_posix()] = hashlib.sha256(path.read_bytes()).hexdigest()
    return result


def package(project, destination, temp, revision):
    slug = project.name
    expected = files(project)
    archive = destination / f'{slug}.zip'
    with ZipFile(archive, 'x', compression=ZIP_DEFLATED) as output:
        for name in sorted(expected):
            output.write(project / name, f'{slug}/{name}')
    with ZipFile(archive) as source:
        if source.testzip() is not None:
            raise ValueError(f'Invalid ZIP for {slug}')
        source.extractall(temp / 'unpacked')

    # Start a new history. Include only the exported folder and no website Git data.
    git(project, 'init', '-q', '-b', 'main')
    git(project, 'add', '--', '.')
    git(project, '-c', 'user.name=LearnMLAcademy', '-c',
        'user.email=learnmlacademy@users.noreply.github.com', 'commit', '-qm',
        f'Export {slug} from learnmlacademy/learnmlacademy at {revision}')
    bundle = destination / f'{slug}.bundle'
    git(project, 'bundle', 'create', str(bundle), 'HEAD', 'refs/heads/main')
    clone = temp / 'cloned' / slug
    git(temp, 'clone', '-q', str(bundle), str(clone))
    if (git(clone, 'branch', '--show-current') != 'main' or
            git(clone, 'rev-list', '--count', 'HEAD') != '1' or
            files(clone) != expected or files(temp / 'unpacked' / slug) != expected):
        raise ValueError(f'Package contents differ from the tested export for {slug}')
    print(f'{slug}: ZIP and Git clone match all {len(expected)} files')


def build(destination):
    destination = destination.resolve()
    revision = git(ROOT, 'rev-parse', 'HEAD')
    destination.mkdir(parents=True, exist_ok=False)
    with tempfile.TemporaryDirectory() as staging:
        temp = Path(staging)
        starter['export'](temp / 'projects')
        for slug in starter['PROJECTS']:
            package(temp / 'projects' / slug, destination, temp, revision)
    checksums = [f'{hashlib.sha256(path.read_bytes()).hexdigest()}  {path.name}\n'
                 for path in sorted(destination.iterdir())]
    (destination / 'SHA256SUMS').write_text(''.join(checksums), encoding='utf-8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('destination', type=Path, help='New folder for release assets')
    build(parser.parse_args().destination)
