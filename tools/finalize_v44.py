"""Manual touch-ups on the Antigravity-polished v4_4 files, then install them into revision_v4_4/.
- two wording fixes chosen after reading every accepted change;
- end-of-sentence spacing after an upper-case abbreviation (e.g. "PML.") -> "PML\\@." in body prose
  (not in the bibliography or in tables).
Usage: python -I tools/finalize_v44.py <polished dir> <repo root>
"""
import re, sys
from pathlib import Path

P, R = Path(sys.argv[1]), Path(sys.argv[2])
EDITS = {
    "main": [("aluminum superlens structures incorporating dielectric index matching,",
              "aluminum superlens structures with dielectric index matching,")],
    "supplement": [("can have a mask-center intensity equal to approximately 0.978 of the common threshold",
                    "can have a mask-center intensity of approximately 0.978 times the common threshold")],
}
for name, edits in EDITS.items():
    t = (P / f"{name}_v4_4.polished.tex").read_text(encoding="utf-8")
    for a, b in edits:
        assert t.count(a) == 1, (name, a)
        t = t.replace(a, b)
    head, rest = t.split("\\begin{document}", 1)
    if "\\begin{thebibliography}" in rest:
        body, bib = rest.split("\\begin{thebibliography}", 1)
        bib = "\\begin{thebibliography}" + bib
    else:
        body, bib = rest, ""
    # protect tabular bodies
    parts = re.split(r"(\\begin\{tabular\}.*?\\end\{tabular\})", body, flags=re.S)
    n = 0
    for k in range(0, len(parts), 2):
        parts[k], c = re.subn(r"(?<=[A-Z])\.(?=\s+[A-Z(\\$])", r"\\@.", parts[k])
        n += c
    t = head + "\\begin{document}" + "".join(parts) + bib
    (R / "revision_v4_4" / f"{name}_v4_4.tex").write_bytes(t.encode("utf-8"))
    print(f"{name}: {len(edits)} wording fix(es), {n} sentence-spacing fix(es)")
