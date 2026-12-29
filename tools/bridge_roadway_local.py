#!/usr/bin/env python3
"""Survey bridge roadways outside the US, from point clouds or surface models on disk.

    python3 tools/bridge_roadway_local.py <landmark-id> ... --data FILE ... --epsg 25832 --source TEXT

The same survey as tools/bridge_roadway.py, which reads only USGS 3DEP. Here
the returns come from files you have downloaded from a state's open data: LAZ
or LAS point clouds, or surface models as XYZ text or GeoTIFF, in the projected
system `--epsg` names (25832 and 25833 are UTM 32 and 33 in Germany).

Heights are kept as the data has them (NHN in Germany) and filed as `EGM96`:
outside the US the map uses them unchanged, as its terrain there is in the
same national heights.

Look at every profile it writes. A surface model holds one height a metre, so
a truss, an arch or a cable over a deck can be all it shows there.
"""
import argparse, json, os, sys

import laspy
import numpy as np
from pyproj import Transformer

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bridge_roadway as br  # noqa: E402

CELL = 4.0  # metres of the squares the returns are filed in


def points(path):
    """x, y, height and class of every return or pixel of a file."""
    low = path.lower()
    if low.endswith(('.laz', '.las')):
        with laspy.open(path) as f:
            for chunk in f.chunk_iterator(2_000_000):
                yield np.asarray(chunk.x), np.asarray(chunk.y), np.asarray(chunk.z), np.asarray(chunk.classification)
    elif low.endswith(('.tif', '.tiff')):
        import tifffile
        with tifffile.TiffFile(path) as t:
            page = t.pages[0]
            z = page.asarray().astype(float)
            sx, sy, _ = page.tags['ModelPixelScaleTag'].value
            i, j, _, x0, y0, _ = page.tags['ModelTiepointTag'].value
        row, col = np.mgrid[0:z.shape[0], 0:z.shape[1]]
        keep = np.isfinite(z) & (z > -100)
        yield (x0 + (col - i + 0.5) * sx)[keep], (y0 - (row - j + 0.5) * sy)[keep], z[keep], np.ones(int(keep.sum()))
    else:
        a = np.loadtxt(path, usecols=(0, 1, 2), ndmin=2)
        yield a[:, 0], a[:, 1], a[:, 2], np.ones(len(a))


class Files:
    """Returns around places, read from files in one projected system."""
    def __init__(self, paths, epsg):
        self.paths = paths
        self.to = Transformer.from_crs(4326, epsg, always_xy=True)

    def __call__(self, name):
        return self

    def around(self, places):
        centres = np.array([self.to.transform(*p) for p in places])
        wanted = {}
        for i, (x, y) in enumerate(centres):
            for dx in (-1, 0, 1):
                for dy in (-1, 0, 1):
                    wanted.setdefault((int(x // CELL) + dx, int(y // CELL) + dy), []).append(i)
        codes = np.array([a * 10 ** 9 + b for a, b in wanted])
        found = [[] for _ in places]
        for path in self.paths:
            for x, y, z, c in points(path):
                cx, cy = (x // CELL).astype(np.int64), (y // CELL).astype(np.int64)
                keep = np.isin(cx * 10 ** 9 + cy, codes) & (c != 7) & (c != 18)
                x, y, z, c, cx, cy = (v[keep] for v in (x, y, z, c, cx, cy))
                if not len(x):
                    continue
                order = np.lexsort((cy, cx))
                x, y, z, c, cx, cy = (v[order] for v in (x, y, z, c, cx, cy))
                cut = np.flatnonzero((np.diff(cx) != 0) | (np.diff(cy) != 0)) + 1
                for lo, hi in zip(np.r_[0, cut], np.r_[cut, len(x)]):
                    for i in wanted[(int(cx[lo]), int(cy[lo]))]:
                        near = (x[lo:hi] - centres[i, 0]) ** 2 + (y[lo:hi] - centres[i, 1]) ** 2 <= br.REACH ** 2
                        if near.any():
                            found[i].append(np.stack([z[lo:hi][near], c[lo:hi][near]], 1))
        return [np.concatenate(f) if f else np.zeros((0, 2)) for f in found]


def main():
    p = argparse.ArgumentParser(description=__doc__.split('\n\n')[0])
    p.add_argument('ids', nargs='+')
    p.add_argument('--data', nargs='+', required=True, help='LAZ, LAS, XYZ or GeoTIFF files')
    p.add_argument('--epsg', type=int, required=True, help='projected system of the files')
    p.add_argument('--source', required=True, help='what the files are and whose, with the licence')
    p.add_argument('--keep', help="folder to keep Overpass' answers in")
    p.add_argument('--out', default=os.path.join(br.ROOT, 'catalog/roadways'))
    a = p.parse_args()
    if a.keep:
        br.KEEP = a.keep
        os.makedirs(br.KEEP, exist_ok=True)
    marks = [json.load(open(os.path.join(br.ROOT, 'catalog/landmarks', f'{i}.json'))) for i in a.ids]
    ways = br.bridge_ways(marks)
    br.Cloud = Files(a.data, a.epsg)
    os.makedirs(a.out, exist_ok=True)
    for mark in marks:
        r = br.survey(mark, ways.get(mark['id'], []), 'files')
        r['datum'], r['source'] = 'EGM96', a.source
        with open(os.path.join(a.out, mark['id'] + '.json'), 'w') as f:
            f.write(br.written(r))
        print(f"{mark['id']}: {len(r['roadways'])} surveyed, {len(r['unsurveyed'])} not")
        for w in r['roadways']:
            z = [q[2] for q in w['line']]
            print(f"  {w['kind']} {w['layer']} {w['ways'][0]}: {min(z):.1f} to {max(z):.1f} m, ends {z[0]:.1f} {z[-1]:.1f}, spread {w['spread']}")
        for w in r['unsurveyed']:
            print(f"  NOT {w['kind']} {w['ways'][0]}: {w['why']}")


if __name__ == '__main__':
    main()
