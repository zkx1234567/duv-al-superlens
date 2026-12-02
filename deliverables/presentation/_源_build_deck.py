"""Fill deck_template.html with real data from the project CSVs -> single self-contained HTML."""
import sys, csv, json, base64, math, os
ROOT, TPL, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
SD = ROOT + "/paper_latex_origin/source_data/"
def rd(p):
    with open(p, newline="", encoding="utf-8-sig") as f: return list(csv.DictReader(f))
def num(v):
    v = float(v); return None if math.isnan(v) else v
uni = {r["tag"]: r for r in rd(SD + "uniform_n_results.csv")}
def ref(t):
    r = uni[t]; return dict(d03=float(r["C03_depth_nm"]), d13=float(r["C1over3_depth_nm"]), d04=float(r["C04_depth_nm"]), d05=float(r["C05_depth_nm"]),
                            T=float(r["T"]), Ctop=float(r["C_top"]), Cavg=float(r["C_avg20"]), CD=float(r["CD_opt_top_nm"]))
D = {"ref": {"SiO2": ref("A_original_uniform"), "F3": ref("F3"), "h16": ref("C_patterned_h16")}}
D["uniform"] = sorted(({"tag": t, "n": float(r["n"]), **{k: v for k, v in ref(t).items() if k in ("d03", "d13", "d04", "d05", "T")}}
                       for t, r in uni.items() if r["layer_kind"] == "uniform_control"), key=lambda u: u["n"])
assert len(D["uniform"]) == 13
D["harm"] = {k: dict(e0=float(uni[t]["input_Ex0_amp"]), e1=float(uni[t]["input_Ex1_amp"]), h1=float(uni[t]["H1_original_planes_amp"]))
             for k, t in (("SiO2", "A_original_uniform"), ("h16", "C_patterned_h16"))}
P0 = ROOT + "/audit_20260926/p0_uniform_n/"
D["curves"] = {k: [[round(float(r["z_nm"]), 4), round(float(r["C_target"]), 5)] for r in rd(P0 + f + "_continuous_depth.csv") if float(r["z_nm"]) <= 30.0001]
               for k, f in (("SiO2", "A_original_uniform"), ("F3", "F3"), ("h16", "C_patterned_h16"))}
fin = rd(SD + "finite_results.csv")
def rows(src, tag, z=None, line=None):
    return [r for r in src if r["tag"] == tag and (z is None or abs(float(r["depth_nm"]) - z) < 1e-9) and (line is None or int(float(r["line_index"])) == line)]
def lineinfo(r):
    return dict(ratio=float(r["peak_over_center_peak"]), cd=num(r["shared_threshold_CD_nm"]), px=float(r["peak_x_nm"]) - (0 if int(float(r["line_index"])) != 5 else float(r["mask_center_nm"])),
                lh=num(r["local_half_peak_CD_nm"]))
FT = {"SiO2": "finite_SiO2", "F3": "finite_F3", "h16": "finite_h16"}
D["finite"] = {k: [[float(r["depth_nm"]), float(r["contrast"])] for r in sorted(rows(fin, t, line=5), key=lambda r: float(r["depth_nm"]))] for k, t in FT.items()}
D["lines"] = {k: [lineinfo(r) for r in sorted(rows(fin, t, z=0.5), key=lambda r: float(r["line_index"]))] for k, t in FT.items()}
D["ftab"] = [dict(k=k, z=z, C=float(r["center_contrast"]), cCD=num(r["center_shared_CD_nm"]), eCD=num(r["shared_threshold_CD_nm"]), sh=float(r["peak_x_nm"]) + 160)
             for z in (0.5, 10, 15) for k in ("SiO2", "F3", "h16") for r in rows(fin, FT[k], z=z, line=1)]
ter = rd(SD + "termination_results.csv")
D["term"] = {}
for L, tag, ridges in ((180, "T0", 9), (260, "T2", 13), (340, "T4", 17), (420, "T6", 21)):
    D["term"][L] = dict(ridges=ridges, lines=[lineinfo(r) for r in sorted(rows(ter, tag, z=0.5), key=lambda r: float(r["line_index"]))],
                        d={str(z if z != 0.5 else 0.5): dict(cd=num(rows(ter, tag, z=z, line=1)[0]["shared_threshold_CD_nm"]), px=float(rows(ter, tag, z=z, line=1)[0]["peak_x_nm"])) for z in (0.5, 5, 10)})
    D["term"][L]["d"] = {("0.5" if k == "0.5" else str(int(float(k)))): v for k, v in D["term"][L]["d"].items()}
for k in D["lines"]: assert len(D["lines"][k]) == 9
def b64(p): return "data:image/jpeg;base64," + base64.b64encode(open(p, "rb").read()).decode()
html = open(TPL, encoding="utf-8").read()
assert html.count("__DATA__") == 1
html = html.replace("__DATA__", json.dumps(D, ensure_ascii=False, separators=(",", ":")))
html = html.replace("__IMG_A__", b64(ROOT + "/revision_v4_2/figures/Fig03a_homogeneous_field.jpg")).replace("__IMG_B__", b64(ROOT + "/revision_v4_2/figures/Fig03b_patterned_field.jpg"))
os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, "w", encoding="utf-8").write(html)
print(len(html), "bytes;", "h16 left line:", D["lines"]["h16"][0], "| term420:", D["term"][420]["lines"][0], "| center px:", D["lines"]["h16"][4]["px"])
