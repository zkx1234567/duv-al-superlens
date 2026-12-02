"""Create revision_v4_4 from revision_v4_3 and apply the two factual corrections
recorded in docs/HANDOFF.md. Language polishing is done afterwards (Antigravity),
then checked with tools/check_invariants.py.
Usage: python -I tools/make_v44.py <repo root>
"""
import shutil, sys
from pathlib import Path

R = Path(sys.argv[1]); SRC = R / "revision_v4_3"; DST = R / "revision_v4_4"
DST.mkdir(exist_ok=False)
shutil.copytree(SRC / "figures", DST / "figures")
shutil.copytree(SRC / ".vscode", DST / ".vscode")
shutil.copy2(SRC / "v4_3.code-workspace", DST / "v4_4.code-workspace")

FIX_MAIN = [
    # 1. h16/h17 mesh change: 0.069 nm is the change between the two finest meshes; the coarser step changed d0.3 by ~0.10 nm
    ("Over the tested local refinements, the largest observed change in the h16/h17 depths is 0.069~nm, which exceeds their finest-grid separation of 0.0158~nm.",
     "Between the two finest local meshes, the h16 and h17 depths each change by 0.069~nm, and the preceding, coarser refinement step changed them by approximately 0.10~nm; both changes exceed their finest-grid separation of 0.0158~nm."),
    # 2. the two infeasible cases are one etch-depth and one upper-layer-thickness setting
    ("The remaining two cases are etch-depth settings that are infeasible because the etch would exceed the layer thickness.",
     "The remaining two cases, a 2~nm increase in etch depth and a 2~nm reduction in upper-layer thickness, are infeasible because the etch would exceed the layer thickness."),
]


def apply(name_in, name_out, fixes):
    raw = (SRC / name_in).read_bytes().decode("utf-8")
    for a, b in fixes:
        assert raw.count(a) == 1, a
        raw = raw.replace(a, b)
    (DST / name_out).write_bytes(raw.encode("utf-8"))


apply("main_v4_3.tex", "main_v4_4.tex", FIX_MAIN)
apply("supplement_v4_3.tex", "supplement_v4_4.tex", [])
print("revision_v4_4 created")
