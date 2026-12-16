"""Compare two private, English-language Search Console page exports locally."""
import argparse
from collections import defaultdict
import csv
from decimal import Decimal, InvalidOperation
from pathlib import Path
import sys
from urllib.parse import urlsplit


def group(path):
    if path.startswith('/learn/agent-'):
        return 'Agent lessons'
    if path.startswith('/projects/'):
        return 'Project pages'
    if path.startswith('/blog/') and path.endswith('-interview-prep-guide'):
        return 'Interview guides'
    return {
        '/learn/advanced-rag': 'Advanced RAG',
        '/learn/ai-engineering-mlops': 'AI engineering and MLOps',
        '/learn/rag': 'RAG lesson',
        '/blog/what-is-rag': 'Python RAG guide',
    }.get(path)


def collect(file):
    rows = csv.DictReader(file)
    fields = {s.strip().lower(): s for s in (rows.fieldnames or [])}
    page = fields.get('top pages') or fields.get('page')
    if not page or not {'clicks', 'impressions', 'position'} <= fields.keys():
        raise ValueError('Expected Top pages or Page, Clicks, Impressions and Position')
    if {'query', 'top queries', 'date'} & fields.keys():
        raise ValueError('Use a single page-level summary for the entire week')
    totals = defaultdict(lambda: [0, 0, Decimal(0)])
    seen = set()
    for row in rows:
        raw = row[page].strip()
        url = urlsplit(raw)
        if url.hostname != 'www.learnmlacademy.com' or url.scheme != 'https':
            raise ValueError(f'Unexpected property on row {rows.line_num}')
        if raw in seen:
            raise ValueError(f'Duplicate page on row {rows.line_num}')
        seen.add(raw)
        category = group(url.path)
        if not category:
            continue
        impressions = int(row[fields['impressions']].replace(',', ''))
        clicks = int(row[fields['clicks']].replace(',', ''))
        position = Decimal(row[fields['position']])
        if impressions <= 0 or clicks < 0 or not position.is_finite() or position < 1:
            raise ValueError(f'Invalid metrics on row {rows.line_num}')
        result = totals[category]
        result[0] += impressions
        result[1] += clicks
        result[2] += impressions * position
    if not totals:
        raise ValueError('No selected page groups found in this export')
    return totals


def measures(total):
    if total is None:
        return [''] * 4
    impressions, clicks, weighted = total
    return [impressions, clicks, f'{clicks / impressions:.2%}', f'{weighted / impressions:.2f}']


def compare(previous, latest, output):
    writer = csv.writer(output, lineterminator='\n')
    names = ['Impressions', 'Clicks', 'CTR', 'Position']
    writer.writerow(['Group', *[f'{week} {name}' for week in ('Previous', 'Latest') for name in names],
                     'Impression change'])
    for key in sorted(previous.keys() | latest.keys()):
        before, after = previous.get(key), latest.get(key)
        difference = after[0] - before[0] if before and after else ''
        writer.writerow([key, *measures(before), *measures(after), difference])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('previous', type=Path)
    parser.add_argument('latest', type=Path)
    args = parser.parse_args()
    if args.previous.resolve() == args.latest.resolve():
        parser.error('Choose two different weekly exports')
    try:
        with args.previous.open(encoding='utf-8-sig', newline='') as previous, \
                args.latest.open(encoding='utf-8-sig', newline='') as latest:
            compare(collect(previous), collect(latest), sys.stdout)
    except (OSError, ValueError, InvalidOperation, AttributeError, TypeError, csv.Error) as error:
        parser.error(str(error))


if __name__ == '__main__':
    main()
