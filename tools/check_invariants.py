"""Check that a language-polished LaTeX file keeps every scientific invariant of its baseline.

Usage: python -I tools/check_invariants.py <baseline.tex> <candidate.tex>
Exit code 0 = all invariants hold; 1 = at least one violation (details printed).

Invariants: preamble, bibliography, every tabular body and every equation environment are
byte-identical (after newline normalisation); multiset of numeric tokens, \\cite, \\ref, \\label,
\\includegraphics, section titles and environment begin/end counts are unchanged; braces and
inline-math dollars are balanced.
"""
import re, sys
from collections import Counter

base = open(sys.argv[1], encoding="utf-8").read().replace("\r\n", "\n")
cand = open(sys.argv[2], encoding="utf-8").read().replace("\r\n", "\n")
bad = []


def section(s, a, b):
    i, j = s.find(a), s.find(b, s.find(a) + 1)
    return s[i:j + len(b)] if i >= 0 and j >= 0 else None


def check(name, x, y):
    if x != y:
        bad.append(name)
        if isinstance(x, Counter):
            print(f"  {name}: removed {dict(x - y)}  added {dict(y - x)}")
        else:
            print(f"  {name}: differs")


check("preamble", base.split("\\begin{document}")[0], cand.split("\\begin{document}")[0])
check("bibliography", section(base, "\\begin{thebibliography}", "\\end{thebibliography}"),
      section(cand, "\\begin{thebibliography}", "\\end{thebibliography}"))
for env in ("tabular", "align", "equation"):
    pat = re.compile(r"\\begin\{%s\}.*?\\end\{%s\}" % (env, env), re.S)
    check(f"{env} bodies", pat.findall(base), pat.findall(cand))
check("numeric tokens", Counter(re.findall(r"\d+(?:\.\d+)?", base)), Counter(re.findall(r"\d+(?:\.\d+)?", cand)))
for label, pat in (("\\cite", r"\\cite\{[^}]*\}"), ("\\ref", r"\\ref\{[^}]*\}"), ("\\label", r"\\label\{[^}]*\}"),
                   ("\\includegraphics", r"\\includegraphics(?:\[[^\]]*\])?\{[^}]*\}"),
                   ("section titles", r"\\(?:sub)*section\*?\{[^}]*\}"), ("\\fig macros", r"\\fig\{[^}]*\}"),
                   ("environments", r"\\(?:begin|end)\{[^}]*\}")):
    check(label, Counter(re.findall(pat, base)), Counter(re.findall(pat, cand)))
for nm, s in (("candidate", cand),):
    body = re.sub(r"\\[$%{}]", "", s)
    if body.count("{") != body.count("}"):
        bad.append("brace balance"); print("  brace balance: { %d vs } %d" % (body.count("{"), body.count("}")))
    if body.count("$") % 2:
        bad.append("dollar balance"); print("  odd number of $")

pb = [p for p in base.split("\n") if p.strip()]
pc = [p for p in cand.split("\n") if p.strip()]
changed = sum(1 for a, b in zip(pb, pc) if a != b)
print(f"non-empty lines: baseline {len(pb)}, candidate {len(pc)}; changed lines (positional) {changed}")
print("RESULT:", "PASS" if not bad else "FAIL -> " + ", ".join(bad))
sys.exit(1 if bad else 0)
