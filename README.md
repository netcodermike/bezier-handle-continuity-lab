# Bezier Handle Continuity Lab

Join two cubic Bézier curves and inspect position, tangent, and curvature at the join as you move their handles.

[Open the browser app](https://surfingcoder.com/apps/bezier-handle-continuity-lab/)

![Browser capture of the working app](docs/demo.webp)

Try the four presets, then adjust the outgoing handle direction and length. The second handle tunes curvature. Plotted values use an equal unit scale for both axes. Continuity comparisons allow a numerical tolerance of 0.000001.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.
