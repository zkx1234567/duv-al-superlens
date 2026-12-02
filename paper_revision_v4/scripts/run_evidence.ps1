$ErrorActionPreference='Stop'
$root='E:\codex\2026-09-18\files-pasted-by-the-user-ansys\outputs\DUV_MetaSuperlens'
$stage=Join-Path $root 'results\v4_evidence_20260927_r01'
$models=Join-Path $root 'models\v4_evidence_20260927_r01'
$scripts=Join-Path $root 'paper_revision_v4\scripts'
$exe='D:\zkx\ANSYSs\ANSYS Inc\v251\Lumerical\bin\fdtd-solutions.exe'
function Invoke-Checked([string]$tag,[string]$script,[string]$marker,[string]$err) {
 if(Test-Path (Join-Path $stage 'STOP.txt')) {throw 'STOP requested'}
 $proc=Start-Process -FilePath $exe -ArgumentList @('-nw','-run',(Join-Path $scripts $script),'-exit') -WindowStyle Hidden -PassThru
 [pscustomobject]@{tag=$tag;pid=$proc.Id;started_at=(Get-Date -Format o)} | Export-Csv (Join-Path $stage 'launcher_processes.csv') -Append -NoTypeInformation
 $proc.WaitForExit()
 [pscustomobject]@{tag=$tag;exit_code=$proc.ExitCode;ended_at=(Get-Date -Format o)} | Export-Csv (Join-Path $stage 'launcher_exits.csv') -Append -NoTypeInformation
 if($proc.ExitCode -ne 0) {throw "$tag launcher failed"}
 if(!(Test-Path (Join-Path $stage $err))) {throw "$tag error record missing"}
 if((Get-Content -Raw (Join-Path $stage $err)).Trim()) {throw "$tag LSF error"}
 if(!(Test-Path (Join-Path $stage $marker)) -or (Get-Content -Raw (Join-Path $stage $marker)).Trim() -ne 'COMPLETE') {throw "$tag not complete"}
}
try {
 if(Test-Path (Join-Path $stage 'launcher_processes.csv')) {throw 'Existing launch ledger; refuse duplicate launch'}
 if((Get-Content -Raw (Join-Path $stage 'preflight_status.txt')).Trim() -ne 'COMPLETE_LAYOUT_ONLY') {throw 'Preflight incomplete'}
 if((Get-Content -Raw (Join-Path $stage 'preflight_error.txt')).Trim()) {throw 'Preflight error'}
 $cases=Get-Content -Raw (Join-Path $stage 'cases.json') | ConvertFrom-Json
 $hashes=Import-Csv (Join-Path $stage 'preflight_hashes.csv')
 foreach($case in $cases) {
  $tag=$case.tag
  $file=Join-Path $models "$tag.fsp"
  if((Get-FileHash $file).Hash -ne ($hashes | Where-Object tag -eq $tag).sha256) {throw "$tag preflight hash changed"}
  "RUNNING $tag" | Set-Content (Join-Path $stage 'batch_status.txt')
  Invoke-Checked $tag "run_$tag.lsf" "${tag}_progress.txt" "${tag}_error.txt"
  if(!(Select-String -LiteralPath (Join-Path $models "${tag}_p0.log") -SimpleMatch 'Simulation completed successfully' -Quiet)) {throw "$tag solver success log missing"}
  [pscustomobject]@{tag=$tag;path=$file;sha256=(Get-FileHash $file).Hash;completed=$true;checked_at=(Get-Date -Format o)} | Export-Csv (Join-Path $stage 'solver_audit.csv') -Append -NoTypeInformation
  if($tag -eq 'U6_m16') {Invoke-Checked 'post_periodic' 'invoke_post_periodic.lsf' 'periodic_postprocess_status.txt' 'post_periodic_error.txt'}
 }
 Invoke-Checked 'post_finite' 'invoke_post_finite.lsf' 'finite_postprocess_status.txt' 'post_finite_error.txt'
 if(@(Import-Csv (Join-Path $stage 'periodic_results.csv')).Count -ne 9) {throw 'Expected 9 periodic rows'}
 if(@(Import-Csv (Join-Path $stage 'finite_results.csv')).Count -ne 162) {throw 'Expected 162 finite rows'}
 'COMPUTATION_COMPLETE_SCIENTIFIC_REVIEW_REQUIRED' | Set-Content (Join-Path $stage 'batch_status.txt')
} catch {
 ('FAILED '+$_.Exception.Message) | Set-Content (Join-Path $stage 'batch_status.txt')
 $_ | Out-String | Set-Content (Join-Path $stage 'driver_error.txt')
 exit 1
}
