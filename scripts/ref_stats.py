"""Taste training T5: tag counts from <profile>/inspiration/annotations.tsv, cross-checked against INVENTORY.csv.
usage: python scripts/ref_stats.py <profile>/inspiration
annotations.tsv columns: id <tab> tags (comma separated) <tab> note. Prints references with no annotation, unknown IDs, and tags by count.
A tag seen in fewer than three references is a one-off unless the owner confirms it."""
import collections, csv, os, sys

if len(sys.argv) < 2:
    sys.exit(__doc__)
base = sys.argv[1]
inv = {r['id'] for r in csv.DictReader(open(os.path.join(base, 'INVENTORY.csv'), encoding='utf-8')) if not r.get('duplicate_of')}
ann = list(csv.DictReader(open(os.path.join(base, 'annotations.tsv'), encoding='utf-8'), delimiter='\t'))
ids = {a['id'] for a in ann}
print('inventory', len(inv), '| annotated', len(ann), '| missing', sorted(inv - ids), '| unknown', sorted(ids - inv))
c = collections.Counter(t.strip() for a in ann for t in a['tags'].split(',') if t.strip())
for t, n in c.most_common():
    print(f"{n:4d} {t}{'   (one-off)' if n < 3 else ''}")
