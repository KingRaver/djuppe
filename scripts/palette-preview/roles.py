# Computes roles.json: the five palette pairs from plans/PALETTE_ROLLOUT.md, plus muted text
# and the copper accent for each (A7). Run with `python3 -I roles.py` from any directory.
import json, pathlib

def h2r(h): h = h.lstrip('#'); return [int(h[i:i+2], 16) for i in (0, 2, 4)]
def r2h(c): return '#' + ''.join(f'{max(0, min(255, round(x))):02x}' for x in c)
def L(h):
    c = [x/255 for x in h2r(h)]
    c = [x/12.92 if x <= 0.04045 else ((x+0.055)/1.055)**2.4 for x in c]
    return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2]
def cr(a, b): x, y = sorted([L(a), L(b)], reverse=True); return (x+.05)/(y+.05)
def mix(a, b, t): A, B = h2r(a), h2r(b); return r2h([A[i] + (B[i]-A[i])*t for i in range(3)])
def muted(fg, bg):
    best = fg
    for i in range(61):
        c = mix(fg, bg, i/100)
        if cr(c, bg) >= 4.6: best = c
    return best

# Copper per surface, from the plan's copper table. Blue and Lichen take a pale copper (A23).
COPPER = {'#F1E8D2': '#9A4A26', '#E8E7DF': '#9A4A26', '#C7C7B9': '#7A3315',
          '#CBD3D6': '#8C3F1E', '#303D46': '#E4A57A', '#68506F': '#F5D6BA',
          '#476A87': '#F8E2CC', '#56654F': '#F5D6BA'}

P = {
 'bl': {'hero': ('#476A87', '#F1E8D2'), 'gallery': ('#F1E8D2', '#303D46'), 'panel': ('#303D46', '#F1E8D2'),
        'process': ('#C7C7B9', '#303D46'), 'contact': ('#56654F', '#F1E8D2')},
 'sc': {'hero': ('#303D46', '#E8E7DF'), 'gallery': ('#E8E7DF', '#303D46'), 'panel': ('#476A87', '#E8E7DF'),
        'process': ('#68506F', '#E8E7DF'), 'contact': ('#CBD3D6', '#303D46')},
}
out = {}
for p, pairs in P.items():
    out[p] = {}
    for k, (bg, fg) in pairs.items():
        m, cu = muted(fg, bg), COPPER[bg]
        out[p][k] = dict(bg=bg, fg=fg, muted=m, copper=cu)
        print(p, k, bg, fg, 'fg', round(cr(fg, bg), 2), 'muted', m, round(cr(m, bg), 2),
              'copper', cu, round(cr(cu, bg), 2))
(pathlib.Path(__file__).parent / 'roles.json').write_text(json.dumps(out, indent=1) + '\n')
