# P0 termination preflight

Generated: 2026-09-27T09:45:02.9864652+08:00

Status: PASS — layout only; no new solver was launched during preflight.

Mask centers for every case (nm): -160, -120, -80, -40, 0, 40, 80, 120, 160. Opening width20nm; outer opening edges±170nm. Original nine ridges retain their names and coordinates; only symmetric additional ridges are added.

|Case|Ridges|First bounds nm|Last bounds nm|Residual/termination nm|Edge gap nm|Matching mesh x nm|TFSF x nm|FDTD x nm|
|---|---:|---|---|---|---:|---|---|---|
|T0 reused|9|-173..-147|147..173|-180..180|10|-182..182|-500..500|-600..600|
|T2|13|-253.0000000000000..-227|227..253.0000000000000|-260..260|90|-262..262|-500.0000000000001..500.0000000000001|-600..600|
|T4|17|-333..-306.9999999999999|306.9999999999999..333|-340..340|170|-341.9999999999999..341.9999999999999|-500.0000000000001..500.0000000000001|-600..600|
|T6|21|-413..-386.9999999999999|386.9999999999999..413|-420..420|250|-422..422|-500.0000000000001..500.0000000000001|-600..600|

Matching mesh y=6..27nm; dx=dy=1/14nm unchanged. Mask,Al,PR,TFSF,FDTD coordinate arrays compared to the loaded original and passed. Source amplitude1, TM angle0, wavelength193nm, time50fs. Materials checked by getfdtdindex. TFSF sidewalls remain in identical planar backgrounds; largest ridge extent413nm is inside sidewall500nm.

T0 saved-field extraction reproduced center CD21.44100129012538nm, left edge CD10.00687455821256nm, peak ratio0.5737118800996454 and local half-peak CD22.15802376474447nm. No T0 solve.

Output results: audit_20260926/p0_termination/. Model paths:
- E:/codex/2026-09-18/files-pasted-by-the-user-ansys/outputs/DUV_MetaSuperlens/models/p0_termination_20260927_r01/T2.fsp
- E:/codex/2026-09-18/files-pasted-by-the-user-ansys/outputs/DUV_MetaSuperlens/models/p0_termination_20260927_r01/T4.fsp
- E:/codex/2026-09-18/files-pasted-by-the-user-ansys/outputs/DUV_MetaSuperlens/models/p0_termination_20260927_r01/T6.fsp

All three model paths were absent before layout creation. No production script patched. Audit helper uses the original CD definition with explicit invalid handling.

Preflight confirms geometry and configured mesh strategy, not final realized mesh coordinates. New actual grids will be exported after solving; differing central grids must be considered in causal attribution.
