#!/usr/bin/env python3
"""Survey every road of an interchange from lidar, for Barrelman's "Build Interchanges".

    python3 tools/interchange_survey.py <id> <west,south,east,north> [--ways ways.json] [--dataset NAME] [--out DIR]

Reads the surface of all roads, cycleways and foot bridges of OSM in the box
every 5 m from the newest USGS 3DEP point cloud that shows them, by the method
of bridge_roadway.py, and writes <DIR>/<id>.json in the format of
catalog/roadways, the roads on the ground (layer 0) among them. Takes one to
five minutes for a square kilometre. A road hidden under a deck is left out, or
in part reads the deck: Barrelman, which sees both, sorts that out.

--ways takes the elements of an Overpass answer (`out body geom`) from a file.
"""
import argparse, json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bridge_roadway as bridges  # noqa: E402

STEP = 5      # metres between places read
ENOUGH = 0.8  # share of places read with which no older survey is tried
SURVEYS = 3   # surveys tried
ROAD = {'motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'unclassified', 'residential', 'service', 'living_street', 'busway'}


def layer_of(tags):
    try:
        layer = int(float(tags.get('layer', 0)))
    except ValueError:
        layer = 0
    return max(layer, 1) if tags.get('bridge', 'no') != 'no' else layer


def is_read(tags):
    highway = tags.get('highway', '')
    if tags.get('tunnel', 'no') != 'no' or tags.get('area') == 'yes':
        return False
    return highway.removesuffix('_link') in ROAD or highway == 'cycleway' or (highway in ('footway', 'path', 'pedestrian') and tags.get('bridge', 'no') != 'no')


def split(line):
    """The stretches of a line that have heights."""
    run = []
    for place in [*line, (0, 0, None)]:
        if place[2] is not None:
            run.append(place)
            continue
        if len(run) > 1:
            yield run
        run = []


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('id')
    ap.add_argument('box')
    ap.add_argument('--ways')
    ap.add_argument('--dataset')
    ap.add_argument('--out', default='.')
    a = ap.parse_args()
    west, south, east, north = map(float, a.box.split(','))
    ways = json.load(open(a.ways)) if a.ways else bridges.overpass(f'[out:json][timeout:60];way[highway]({south},{west},{north},{east});out body geom;')
    # A bridge without a layer is on 1, as Barrelman has it.
    bridges.layer_of = layer_of
    lines = bridges.chains([w for w in ways if is_read(w['tags'])])
    places, spans = [], []
    for line in lines:
        frame = bridges.Frame(*line['line'][0])
        points, at = frame.walk([frame.xy(p) for p in line['line']], STEP)
        spans.append((len(places), at))
        places += [frame.lonlat(p) for p in points]
    best = None
    for name in [a.dataset] if a.dataset else bridges.covering((west + east) / 2, (south + north) / 2)[:SURVEYS]:
        found = bridges.decks(lines, spans, places, bridges.Cloud(name).around(places), None)
        read = sum(len(at) for (_, at), f in zip(spans, found) if not f[2])
        print(f'{name}: {read} of {len(places)} places read', flush=True)
        if best is None or read > best[0]:
            best = (read, name, found)
        if read > ENOUGH * len(places):
            break
    if not best or not best[0]:
        sys.exit('no survey shows this place')
    roadways = []
    for line, (first, at), (heights, _, why, _) in zip(lines, spans, best[2]):
        if why:
            continue
        of = [(round(x, 7), round(y, 7), None if h is None else round(h, 2)) for (x, y), h in zip(places[first:first + len(at)], heights)]
        roadways += [{'kind': line['kind'], 'layer': line['layer'], 'ways': line['ways'], 'line': run} for run in split(of)]
    out = os.path.join(a.out, a.id + '.json')
    json.dump({'id': a.id, 'datum': 'NAVD88', 'survey': best[1], 'roadways': roadways}, open(out, 'w'), separators=(',', ':'))
    print(f'{out}: {len(roadways)} stretches')


if __name__ == '__main__':
    main()
