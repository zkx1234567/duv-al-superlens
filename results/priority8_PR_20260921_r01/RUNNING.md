# Priority 8: PR absorption and normalized threshold CD

Three copied, solved Priority 6 models: TM_Al, TM_noAl, TE_Al. No new solve. Original logs retained as *_source_P6.log. Work is not finalized until numerical and visual review.

One common Q_reference is the maximum TM_Al absorption density at depth 0.5 nm. The configured dose_threshold applies to all depths and controls. This is a normalized exposure threshold model, not a calibrated chemical development model.

Existing PR_field results have no direct absorbed power density (available_PR_results.txt). Compute Q=0.5 omega eps0 Im(eps_r)|E|^2 for positive k and exp(-i omega t), with stored-model getfdtdindex at 193 nm. Exclude interface samples; compare volume integral to inward PR flux. Q units W/m^3 for CW source amplitude 1 V/m. CSV matrix columns are x in nm; first column is depth in nm.

CD status: 0 bounded central feature; 1 no exposure (CD=0); 2 off-target exposure; 3 threshold region reaches periodic boundary. Invalid width is NaN. Full-depth variation is valid only if every sampled depth contains a bounded central feature.

Official references:

- [Phase convention](https://optics.ansys.com/hc/en-us/articles/1500006150981-Circular-polarization-and-phase-convention)
- [Material fit query](https://optics.ansys.com/hc/en-us/articles/360034409694-getfdtdindex-Script-command)
- [Absorption and interface interpolation](https://optics.ansys.com/hc/en-us/articles/360034915693-Calculating-absorbed-optical-power-Higher-accuracy)

The absorption article's displayed negative-sign expression is not applied to the positive-loss convention here. Check positive loss and agreement with net PR inward flux. The initial method uses interpolated interior fields, so interface and quadrature errors must be recorded.

COMPLETED AND SEALED: see validation_note.md and FINALIZED.txt.
