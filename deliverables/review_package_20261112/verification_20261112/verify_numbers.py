"""Read-only consistency check: v4_2 TeX tables vs. source_data CSV/TXT."""
import csv, re, sys, math, os

ROOT = sys.argv[1]
SD = os.path.join(ROOT, "paper_latex_origin", "source_data")
V42 = os.path.join(ROOT, "revision_v4_2")
out = []
nfail = 0


def rd(name):
    with open(os.path.join(SD, name), newline="", encoding="utf-8-sig") as f:
        return list(csv.DictReader(f))


def tex_tables(path):
    src = open(path, encoding="utf-8").read()
    tabs = {}
    for m in re.finditer(r"\\label\{(tab:[^}]+)\}(.*?)\\bottomrule", src, re.S):
        body = m.group(2).split(r"\midrule", 1)[1]
        rows = []
        for line in body.strip().split("\\\\"):
            line = line.strip()
            if not line:
                continue
            cells = [re.sub(r"\\multicolumn\{1\}\{c\}\{(.*?)\}", r"\1", c).strip() for c in line.split("&")]
            cells = [c.replace("$-$", "-").replace("SiO$_2$", "SiO2") for c in cells]
            rows.append(cells)
        tabs[m.group(1)] = rows
    return tabs


def fmt(v, texcell):
    """format CSV value v with as many decimals as texcell shows"""
    if isinstance(v, str):
        if v.strip() in ("NaN", "nan", "N/A"):
            return v.strip()
        v = float(v)
    if math.isnan(v):
        return "NaN"
    dec = len(texcell.split(".")[1]) if "." in texcell else 0
    return f"{v:.{dec}f}"


def check(label, texcell, v):
    global nfail
    got = fmt(v, texcell)
    ok = got == texcell or (got in ("-0.000",) and texcell == "0.000")
    if not ok:
        # tolerate half-ulp rounding edge only if numerically within 1 ulp
        try:
            dec = len(texcell.split(".")[1]) if "." in texcell else 0
            ok2 = abs(float(texcell) - float(v)) <= 0.5 * 10 ** (-dec) * 1.0000001
        except Exception:
            ok2 = False
        status = "ROUND_EDGE" if ok2 else "MISMATCH"
        if not ok2:
            nfail += 1
        out.append(f"{status}: {label}: tex={texcell} data={v}")
    return ok


main = tex_tables(os.path.join(V42, "main_v4_2.tex"))
supp = tex_tables(os.path.join(V42, "supplement_v4_2.tex"))
n_checked = 0

# ---------- uniform controls (S1, S2) ----------
uni = {r["tag"]: r for r in rd("uniform_n_results.csv")}
alias = {"SiO2": "A_original_uniform", "h16": "C_patterned_h16"}
for row in supp["tab:all-depths"]:
    r = uni[alias.get(row[0], row[0])]
    if row[1] != "N/A":
        check(f"S1 {row[0]} n", row[1], r["n"])
    for cell, key in zip(row[2:], ["C03_depth_nm", "C1over3_depth_nm", "C04_depth_nm", "C05_depth_nm"]):
        check(f"S1 {row[0]} {key}", cell, r[key]); n_checked += 1
for row in supp["tab:all-metrics"]:
    r = uni[alias.get(row[0], row[0])]
    for cell, key in zip(row[2:], ["C_top", "C_avg20", "T", "CD_opt_top_nm", "performance_pass"]):
        check(f"S2 {row[0]} {key}", cell, r[key]); n_checked += 1
out.append(f"uniform control rows in CSV: {len(uni)} (controls={sum(1 for r in uni.values() if r['layer_kind']=='uniform_control')})")

# ---------- main periodic table ----------
keymap = {"$d_{0.3}$ (nm)": "C03_depth_nm", "$d_{1/3}$ (nm)": "C1over3_depth_nm", "$d_{0.4}$ (nm)": "C04_depth_nm",
          "$d_{0.5}$ (nm)": "C05_depth_nm", "$C_{\\mathrm{top}}$": "C_top", "$C_{\\mathrm{avg},20}$": "C_avg20",
          "Total transmission": "T", "$\\mathrm{CD}_{\\mathrm{top}}$ (nm)": "CD_opt_top_nm"}
for row in main["tab:periodic"]:
    key = keymap[row[0]]
    for cell, tag in zip(row[1:], ["A_original_uniform", "F3", "C_patterned_h16"]):
        check(f"T2 {tag} {key}", cell, uni[tag][key]); n_checked += 1

# ---------- stability table S4 ----------
per = {r["tag"]: r for r in rd("periodic_results.csv")}
for row in supp["tab:stability"]:
    tag = row[0].replace("\\_\\allowbreak{}", "_")
    r = per[tag]
    check(f"S4 {tag} time", row[2], r["time_fs"])
    step = {"1/14": 1 / 14, "1/12": 1 / 12, "1/16": 1 / 16}[row[1]]
    out.append(f"S4 {tag}: tex step {row[1]}; CSV first_depth_nm={float(r['first_depth_nm']):.6f} (step={step:.6f})")
    for cell, key in zip(row[3:], ["C03_nm", "C05_nm", "T"]):
        check(f"S4 {tag} {key}", cell, r[key]); n_checked += 1

# ---------- finite tables ----------
fin = rd("finite_results.csv")
tags = sorted({r["tag"] for r in fin})
out.append(f"finite tags: {tags}; rows={len(fin)}")


def frow(rows, tag, depth, line):
    for r in rows:
        if r["tag"] == tag and abs(float(r["depth_nm"]) - depth) < 1e-9 and int(float(r["line_index"])) == line:
            return r
    raise KeyError((tag, depth, line))


def ftag(name):
    cands = [t for t in tags if name.lower() in t.lower()]
    assert len(cands) == 1, (name, cands)
    return cands[0]


for tabname, tab in (("T3", main["tab:finite"]), ("S5", supp["tab:finite-detail"])):
    for row in tab:
        tag = ftag(row[0]); depth = float(row[1])
        l1 = frow(fin, tag, depth, 1)
        check(f"{tabname} {tag} z={depth} centerC", row[2], l1["center_contrast"])
        check(f"{tabname} {tag} z={depth} centerCD", row[3], l1["center_shared_CD_nm"])
        check(f"{tabname} {tag} z={depth} leftCD", row[4], l1["shared_threshold_CD_nm"])
        px = float(l1["peak_x_nm"])
        if tabname == "T3":
            check(f"{tabname} {tag} z={depth} left shift (peak_x+160)", row[5], px + 160.0)
        else:
            check(f"{tabname} {tag} z={depth} left peak x", row[5], px)
        n_checked += 4
        # cross-check centre values against line 5 itself
        l5 = frow(fin, tag, depth, 5)
        if abs(float(l5["contrast"]) - float(l1["center_contrast"])) > 1e-12:
            out.append(f"NOTE: {tag} z={depth}: line-5 contrast != center_contrast field")

# ---------- termination ----------
ter = rd("termination_results.csv")
ttags = sorted({r["tag"] for r in ter})
out.append(f"termination tags: {ttags}; rows={len(ter)}")
span2tag = {}
p0 = rd("p0_exact_numerical_table.csv")
for r in p0:
    m = re.search(r"halfspan_(\d+)nm", r["geometry"])
    if m:
        span2tag[m.group(1)] = r["tag"]
out.append(f"half-span -> tag (from p0_exact_numerical_table): {span2tag}")
span2tag.setdefault("180", "T0")
for row in main["tab:termination"]:
    tag = span2tag[row[0]]
    l1 = frow(ter, tag, 0.5, 1); l9 = frow(ter, tag, 0.5, 9)
    check(f"T4 L={row[0]} centerCD", row[2], l1["center_shared_CD_nm"])
    check(f"T4 L={row[0]} leftCD", row[3], l1["shared_threshold_CD_nm"])
    check(f"T4 L={row[0]} rightCD", row[4], l9["shared_threshold_CD_nm"])
    check(f"T4 L={row[0]} left ratio", row[5], l1["peak_over_center_peak"])
    n_checked += 4
    out.append(f"  L={row[0]} ({tag}) z=0.5 left peak x={float(l1['peak_x_nm']):.3f}; "
               f"z=5: {float(frow(ter, tag, 5, 1)['peak_x_nm']):.3f}; z=10: {float(frow(ter, tag, 10, 1)['peak_x_nm']):.3f}; "
               f"local half-peak CD={float(l1['local_half_peak_CD_nm']):.3f}")
cd = {s: float(frow(ter, span2tag[s], 0.5, 1)["shared_threshold_CD_nm"]) for s in ["180", "260", "340", "420"]}
out.append(f"termination increments: 180->260 = {cd['260']-cd['180']:.3f} (tex 4.576); 340->420 = {cd['420']-cd['340']:.3f} (tex 0.046)")

# ---------- derived text numbers ----------
A, F3, H = uni["A_original_uniform"], uni["F3"], uni["C_patterned_h16"]
d = lambda r, k: float(r[k])
out.append(f"h16 vs SiO2 d0.3: +{(d(H,'C03_depth_nm')/d(A,'C03_depth_nm')-1)*100:.2f}% (tex 42.5%)")
out.append(f"h16 vs F3  d0.3: +{(d(H,'C03_depth_nm')/d(F3,'C03_depth_nm')-1)*100:.2f}% (tex 21.0%)")
out.append(f"pre-Al Ex0: {d(A,'input_Ex0_amp'):.5f} -> {d(H,'input_Ex0_amp'):.5f} (tex 0.44210 -> 0.39115)")
out.append(f"pre-Al Ex1: {d(A,'input_Ex1_amp'):.5f} -> {d(H,'input_Ex1_amp'):.5f} (tex 0.17961 -> 0.22858)")
out.append(f"ratio Ex1/Ex0: {d(A,'input_Ex1_amp')/d(A,'input_Ex0_amp'):.5f} -> {d(H,'input_Ex1_amp')/d(H,'input_Ex0_amp'):.5f} (tex 0.40626 -> 0.58439)")
out.append(f"H1: {d(A,'H1_original_planes_amp'):.5f}, {d(H,'H1_original_planes_amp'):.5f} (tex both ~1.11292)")
best = {k: max((r for r in uni.values() if r['layer_kind'] == 'uniform_control'), key=lambda r: float(r[k]))['tag']
        for k in ["C03_depth_nm", "C1over3_depth_nm", "C04_depth_nm", "C05_depth_nm", "C_top", "C_avg20", "T"]}
out.append(f"best sampled uniform control per metric: {best}")
for nm in ("finite_F3_threshold_depths.csv", "finite_h16_threshold_depths.csv"):
    r = rd(nm)[0]
    out.append(f"{nm}: d0.3={float(r['crossing_nm']):.3f} (tex F3 11.382 / h16 14.027)")

# Al thickness table S6
al = rd("meta_finite9_Al7_9_20260926_r02_finite_summary.csv")
out.append(f"Al summary variants: {sorted({r['variant'] for r in al})}")
for row in supp["tab:thickness"]:
    if row[0] == "8":
        continue
    v = "Al" + row[0]
    for depth, ci, cdi in ((10.0, 1, 2), (15.0, 3, 4)):
        r = [x for x in al if x["variant"] == v and abs(float(x["depth_nm"]) - depth) < 1e-9][0]
        check(f"S6 {v} z={depth} C", row[ci], r["center_contrast"])
        check(f"S6 {v} z={depth} CD", row[cdi], r["center_CD_nm"]); n_checked += 2

# plot-input cross-checks
def txt(name):
    return [[float(x) for x in l.split()] for l in open(os.path.join(SD, name)) if l.strip()]
for name in ("Fig05_offset_contrast.txt", "Fig06_Al_contrast.txt"):
    out.append(f"{name}: " + "; ".join(" ".join(f"{x:.4f}" for x in r) for r in txt(name)))

# tolerance counts
tol = rd("tolerance_metrics.csv")
from collections import Counter
out.append(f"tolerance rows={len(tol)}; by parameter={dict(Counter(r['parameter'] for r in tol))}; "
           f"status={dict(Counter(r['status'] for r in tol))}; valid_tradeoff={dict(Counter(r['valid_tradeoff'] for r in tol))}")
for r in tol:
    if r["valid_tradeoff"] != "1":
        out.append(f"  not valid: {r['parameter']} delta={r['delta_nm']} EED={float(r['EED_nm']):.3f}")
out.append(f"Q_reference values: {sorted({r['Q_reference'] for r in tol})}")

out.append(f"\nTABLE CELLS CHECKED: {n_checked}; HARD MISMATCHES: {nfail}")
print("\n".join(out))
