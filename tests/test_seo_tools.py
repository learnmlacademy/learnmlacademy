"""Offline checks for the weekly page comparison and project exports."""
import csv
import hashlib
import re
from zipfile import ZipFile
from io import StringIO
from pathlib import Path
import runpy
from tempfile import TemporaryDirectory
import unittest

scripts = Path(__file__).resolve().parents[1] / 'scripts'
search = runpy.run_path(str(scripts / 'compare-search-weeks.py'))
projects = runpy.run_path(str(scripts / 'export-standalone-projects.py'))
release = runpy.run_path(str(scripts / 'package-project-release.py'))
header = 'Top pages,Clicks,Impressions,CTR,Position\n'
site = 'https://www.learnmlacademy.com/'


class SeoTools(unittest.TestCase):
    def test_weighted_comparison_and_missing_groups(self):
        old = search['collect'](StringIO(header + site + 'projects/a,1,10,10%,5\n' +
                                         site + 'projects/b,1,90,1.11%,15\n' +
                                         site + 'learn/rag,0,4,0%,25\n'))
        new = search['collect'](StringIO(header + site + 'projects/a,2,200,1%,8\n'))
        out = StringIO()
        search['compare'](old, new, out)
        data = list(csv.reader(StringIO(out.getvalue())))
        self.assertEqual(data[1], ['Project pages', '100', '2', '2.00%', '14.00', '200', '2', '1.00%', '8.00', '100'])
        self.assertEqual(data[2][-5:], [''] * 5)

    def test_wrong_exports(self):
        row = site + 'learn/rag,0,5,0%,9\n'
        for content in (header + row * 2, header + row.replace('www.', 'other.'),
                        header.replace('Top pages', 'Query') + row, header + row.replace(',5,', ',0,')):
            with self.assertRaises(ValueError):
                search['collect'](StringIO(content))

    def test_project_downloads(self):
        root = scripts.parent
        published = root / 'downloads' / 'projects-2026-12-16'
        readme = (root / 'README.md').read_text(encoding='utf-8')
        files = {line.split()[1]: line.split()[0] for line in (published / 'SHA256SUMS').read_text().splitlines()}
        self.assertEqual(set(files), {f'{p}.{ext}' for p in projects['PROJECTS'] for ext in ('zip', 'bundle')})
        for name, digest in files.items():
            self.assertIn('/main/downloads/' + published.name + '/' + name + ')', readme)
            self.assertEqual(hashlib.sha256((published / name).read_bytes()).hexdigest(), digest)
        with TemporaryDirectory() as tmp:
            for project in projects['PROJECTS']:
                checkout = Path(tmp) / project
                release['git'](tmp, 'clone', '-q', str(published / (project + '.bundle')), str(checkout))
                self.assertEqual(release['git'](checkout, 'rev-list', '--count', '--all'), '1')
                self.assertEqual(release['git'](checkout, 'branch', '--show-current'), 'main')
                with ZipFile(published / (project + '.zip')) as archive:
                    zipped = {name: hashlib.sha256(archive.read(name)).hexdigest() for name in archive.namelist()}
                self.assertEqual(zipped, {project + '/' + k: v for k, v in release['files'](checkout).items()})

    def test_public_guide_links(self):
        root = scripts.parent
        guides = list((root / 'docs' / 'practice').glob('*.md'))
        self.assertGreaterEqual(len(guides), 5)
        index = root / 'README.md'
        readme = index.read_text(encoding='utf-8')
        sitemap = (root / 'public' / 'sitemap.xml').read_text(encoding='utf-8')
        for page in [index, *guides]:
            if page != index:
                self.assertIn(page.relative_to(root).as_posix(), readme)
            for url in re.findall(r'\]\(([^)]+)\)', page.read_text(encoding='utf-8')):
                if url.startswith(site):
                    self.assertIn('<loc>' + url + '</loc>', sitemap)
                elif not url.startswith('https://'):
                    self.assertTrue((page.parent / url.split('#')[0]).is_file(), url)

    def test_standalone_projects(self):
        with TemporaryDirectory() as tmp:
            directory = Path(tmp) / 'kits'
            projects['export'](directory)
            self.assertEqual(len(list(directory.iterdir())), 4)
            for folder in directory.iterdir():
                body = (folder / 'README.md').read_text(encoding='utf-8')
                self.assertIn('mermaid', body)
                self.assertIn(site + 'projects/' + folder.name, body)
                self.assertNotIn('git clone', body)
                self.assertTrue((folder / 'requirements.txt').is_file())
                self.assertTrue(any((folder / 'tests').glob('test_*.py')))
                for file in folder.rglob('*'):
                    self.assertNotIn(file.suffix, {'.joblib', '.csv', '.log', '.pyc'})
                    self.assertNotIn(file.name, {'.env', '.git', '__pycache__'})
            with self.assertRaises(FileExistsError):
                projects['export'](directory)


if __name__ == '__main__':
    unittest.main()
