"""Polish prose lines of a LaTeX file with Antigravity (agy), tool-free.

Prose lines (one paragraph per line) are sent in batches as plain text; agy returns JSON
{"lines":[{"i":<index>,"text":<polished line>}]}. Each returned line is accepted only if it keeps
the line's numeric tokens, \\cite/\\ref/\\label/\\includegraphics/\\fig/section/environment tokens
and brace/dollar balance; otherwise the original line is kept. The whole file is then checked
with tools/check_invariants.py by the caller.

Usage: python -I tools/agy_polish.py <in.tex> <out.tex> <log.json> <agy.exe>
"""
import json, re, subprocess, sys
from collections import Counter

SRC, OUT, LOG, AGY = sys.argv[1:5]
MODEL = "gemini-4-neon-high"
raw = open(SRC, encoding="utf-8", newline="").read()
nl = "\r\n" if "\r\n" in raw else "\n"
lines = raw.split(nl)

# --- choose prose lines: document body, outside tabular/thebibliography, long enough
start = next(i for i, l in enumerate(lines) if l.startswith("\\begin{document}"))
skip, prose = False, []
for i, l in enumerate(lines):
    if i <= start:
        continue
    if re.match(r"\\begin\{(tabular|thebibliography|align|equation)\}", l) or "\\begin{tabular}" in l:
        skip = True
    if not skip and len(l) > 110 and not l.lstrip().startswith(("&", "\\toprule", "\\midrule", "\\bottomrule", "{\\small")):
        prose.append(i)
    if re.search(r"\\end\{(tabular|thebibliography|align|equation)\}", l):
        skip = False

PATS = [r"\d+(?:\.\d+)?", r"\\cite\{[^}]*\}", r"\\ref\{[^}]*\}", r"\\label\{[^}]*\}",
        r"\\includegraphics(?:\[[^\]]*\])?\{[^}]*\}", r"\\fig\{[^}]*\}", r"\\(?:sub)*section\*?\{[^}]*\}",
        r"\\(?:begin|end)\{[^}]*\}", r"\\caption", r"\\par\b", r"\\maketitle"]


def ok(a, b):
    why = [p for p in PATS if Counter(re.findall(p, a)) != Counter(re.findall(p, b))]
    for ch in ("{", "}"):
        if re.sub(r"\\[{}]", "", a).count(ch) != re.sub(r"\\[{}]", "", b).count(ch):
            why.append("brace " + ch)
    if re.sub(r"\\\$", "", a).count("$") != re.sub(r"\\\$", "", b).count("$"):
        why.append("dollar")
    if "\n" in b or "\r" in b:
        why.append("newline")
    return why


RULES = """You are a careful copy editor for a physics journal (optics / nanolithography). Polish the English of each LaTeX paragraph below from a 2D FDTD study of a 193 nm aluminum superlens: clear, concise, natural academic prose, consistent terminology, smooth transitions, no redundancy.

Hard rules (an automatic checker rejects any line that breaks them):
- Return every line, same index, as ONE line of LaTeX (no line breaks).
- Every number must stay exactly as written and appear the same number of times (13.786, 0.0158, 1/14, 2, 20, 42.5 ...). Do not round, spell out, add or remove numbers; do not turn "two" into "2" or "2" into "two".
- Keep every LaTeX command and its argument exactly: \\cite{..}, \\ref{..}, \\label{..}, \\includegraphics, \\fig{..}{..}{..} (edit only the caption text in its second argument), \\caption, \\section/\\subsection titles, \\begin/\\end, $...$ math, ~ before units and references, \\% for percent.
- Do not change the science or weaken/strengthen any claim. Keep every hedge and limitation: h16 is a working candidate (not a unique/global optimum; h16 vs h17 unresolved); finite F3 vs h16 is a complete-structure comparison (different exterior backgrounds); results are a trade-off with lower transmission; harmonic data are consistent with excitation-dependent spatial-spectrum redistribution and do NOT establish increased intrinsic Al gain or a unique SPP mechanism; depths/linewidths are optical metrics, not developed-resist dimensions; mesh/time checks are local, not full-domain convergence. Add no novelty or superiority claims.
- Keep the information content of every sentence; you may restructure sentences within a paragraph.
- If a paragraph is already good, return it unchanged.

Reply with JSON only: {"lines":[{"i":<index>,"text":"<polished paragraph>"}]}

Paragraphs:
"""
SCHEMA = json.dumps({"type": "object", "properties": {"lines": {"type": "array", "items": {
    "type": "object", "properties": {"i": {"type": "integer"}, "text": {"type": "string"}}, "required": ["i", "text"]}}},
    "required": ["lines"]})

def find_lines(o):
    """Locate the {"lines": [...]} payload inside agy's JSON envelope (possibly as a JSON string)."""
    if isinstance(o, dict):
        if isinstance(o.get("lines"), list):
            return o["lines"]
        for v in o.values():
            r = find_lines(v)
            if r is not None:
                return r
    elif isinstance(o, list):
        for v in o:
            r = find_lines(v)
            if r is not None:
                return r
    elif isinstance(o, str) and '"lines"' in o:
        try:
            return find_lines(json.loads(o[o.find("{"):o.rfind("}") + 1]))
        except Exception:
            return None
    return None


batches, cur, size = [], [], 0
for i in prose:
    if cur and size + len(lines[i]) > 9000:
        batches.append(cur); cur, size = [], 0
    cur.append(i); size += len(lines[i])
if cur:
    batches.append(cur)

log = {"source": SRC, "model": MODEL, "batches": len(batches), "accepted": [], "rejected": [], "unchanged": [], "missing": []}
for b in batches:
    payload = "\n".join(json.dumps({"i": i, "text": lines[i]}, ensure_ascii=False) for i in b)
    cmd = [AGY, "-p", RULES + payload, "--model", MODEL, "--output-format", "json", "--json-schema", SCHEMA,
           "--disable-slash-commands", "--sandbox", "--print-timeout", "900s"]
    r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    txt = r.stdout.strip()
    got = {}
    try:
        got = {int(x["i"]): x["text"] for x in find_lines(json.loads(txt[txt.find("{"):txt.rfind("}") + 1]))}
    except Exception as e:
        log.setdefault("errors", []).append({"batch": b, "exit": r.returncode, "stderr": r.stderr[-800:], "stdout": txt[-800:], "err": str(e)})
    for i in b:
        if i not in got:
            log["missing"].append(i); continue
        new = got[i].strip()
        if new == lines[i].strip():
            log["unchanged"].append(i); continue
        why = ok(lines[i], new)
        if why:
            log["rejected"].append({"line": i + 1, "why": why, "proposed": new})
        else:
            log["accepted"].append({"line": i + 1, "old": lines[i], "new": new})
            lines[i] = new
    print(f"batch of {len(b)} lines: exit {r.returncode}, returned {len(got)}", flush=True)

open(OUT, "w", encoding="utf-8", newline="").write(nl.join(lines))
json.dump(log, open(LOG, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"prose lines {len(prose)}; accepted {len(log['accepted'])}, unchanged {len(log['unchanged'])}, "
      f"rejected {len(log['rejected'])}, missing {len(log['missing'])}")
