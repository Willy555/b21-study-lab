#!/usr/bin/env python3
"""Adds (or refreshes) the C2.1 'Proposal + Reading' section in index.html.

Usage: python3 c21/add_focus.py <input index.html> <output index.html>
Run after c21/build.py. Data: c21/data/focus_c21.js, interface: c21/focus_ui.js.
"""
import os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
src, out = sys.argv[1], sys.argv[2]
html = open(src, encoding="utf-8").read()
A, B = "\n// <<FOCUS C2.1>>\n", "\n// <</FOCUS C2.1>>\n"
CA, CB = "/*FOCUS-CSS*/", "/*FOCUS-CSS-END*/"
new = A not in html
if not new:
    i, j = html.index(A), html.index(B) + len(B)
    html = html[:i] + html[j:]
    i, j = html.index(CA), html.index(CB) + len(CB)
    html = html[:i] + html[j:]

read = lambda *p: open(os.path.join(HERE, *p), encoding="utf-8").read().strip()
block = A + read("data", "focus_c21.js") + "\n" + read("focus_ui.js") + B
i = html.rfind("\nrender();")
assert i > 0, "final render() not found"
html = html[:i] + block + html[i:]

css = CA + """
.fxsec{border-left:5px solid var(--fc);padding:4px 0 4px 14px;display:grid;gap:6px;min-width:0}
.fxsec>b{color:var(--fc)}
.fxplan{display:grid;gap:14px}
.fxmodel{display:grid;gap:14px;max-width:72ch;font-family:var(--serif);font-size:1.04rem;line-height:1.65}
.fxmodel b,.fxmodel h3{font-family:var(--body)}
mark.fxp{background:#FDF0B5;color:inherit;border-radius:3px;padding:0 2px}
.fxg{text-decoration:underline;text-decoration-color:#2563EB;text-decoration-thickness:2px;text-underline-offset:3px}
.fxtpl{white-space:pre-wrap;line-height:1.7;border:1px solid var(--line);border-radius:10px;padding:14px;max-width:72ch}
.fxgap{background:#E1ECFD;border-radius:4px;padding:0 3px}
.fxta{width:100%;min-height:420px;line-height:1.6}
.fxcl{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.fxcl li{display:flex;gap:8px;align-items:flex-start;color:var(--muted)}
.fxcl li span{flex:0 0 20px;height:20px;border:2px solid var(--line);border-radius:5px;display:grid;place-items:center;font-size:.8rem;font-weight:800;margin-top:2px}
.fxcl li.on{color:var(--ink)}.fxcl li.on span{background:#1F8A5B;border-color:#1F8A5B;color:#fff}
.fxhero{width:100%;border-color:var(--ink)}
#fxsel,#fxrs{width:100%}
""" + CB
k = html.index("</style>")
html = html[:k] + css + html[k:]

if new:
    def sub(a, b):
        global html
        assert html.count(a) == 1, (html.count(a), a[:70])
        html = html.replace(a, b)
    # the app accepted only two ways of stating the purpose; add the ones taught in class
    sub(r"/\b(the (aim|purpose) of this (report|proposal)|this (report|proposal) (aims|is intended))\b/i",
        r"/\b((aims?|purpose|objectives?) of this (report|proposal)|this (report|proposal) (aims|is intended)|in this (report|proposal),? i (will )?(describe|evaluate|present|assess))\b/i")
    # pick reading and writing versions from the chosen level, not from B2.1
    sub("orig();X.lv=x.dataset.start;after(m)",
        'orig();X.lv=x.dataset.start;if(X.kind==="skills"){X.r=nextVer("r"+X.lv,RXL().length);X.w=nextVer("w"+X.lv,WXL().length)}after(m)')
    m = re.search(r'const APP_BUILD=\{v:(\d+),t:"[^"]*",log:\[', html)
    v, stamp = int(m.group(1)) + 1, os.environ["BUILD_TIME"]
    html = html[:m.start()] + f'const APP_BUILD={{v:{v},t:"{stamp}",log:[' + html[m.end():]
    e = html.index("]]};", m.start())
    html = html[:e] + f'], [{v}, "{stamp}", "New section Proposal + Reading for the C2.1 exam (units 3, 4 and 5): template, phrases, 9 proposals of 220-260 words with model answers, 6 reading texts with explanations and a mock exam."]' + html[e + 1:]
open(out, "w", encoding="utf-8").write(html)
print("ok", len(html))
