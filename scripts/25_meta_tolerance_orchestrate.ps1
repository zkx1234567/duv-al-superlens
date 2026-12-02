$ErrorActionPreference='Stop'
$root='E:\codex\2026-09-18\files-pasted-by-the-user-ansys\outputs\DUV_MetaSuperlens'
$stage="$root/results/meta_tolerance/meta_tolerance_20260925_r01"
$models="$root/models/meta_tolerance/meta_tolerance_20260925_r01"
$exe='D:\zkx\ANSYSs\ANSYS Inc\v251\Lumerical\bin\fdtd-solutions.exe'
try {
'RUNNING: 26 planned conditions; 24 feasible fresh solves; 2 infeasible geometries' | Set-Content "$stage/batch_status.txt"
$jobs=@(foreach($ln in 1..2){Start-Process -FilePath $exe -ArgumentList @('-nw','-run',("$root/scripts/25_meta_tolerance_lane$ln.lsf".Replace('\','/')),'-exit') -WindowStyle Hidden -PassThru})
foreach($job in $jobs){$job.WaitForExit()}
foreach($ln in 1..2){
if((Get-Content ($stage+'/lane'+$ln+'_progress.txt') -Raw).Trim() -ne 'COMPLETE'){throw "Lane $ln incomplete"}
if((Get-Content ($stage+'/lane'+$ln+'_error.txt') -Raw).Trim().Length -gt 0){throw "Lane $ln error"}
}
$logs=@(Get-ChildItem $models -Filter '*_p0.log')
if($logs.Count -ne 24){throw 'Expected 24 solver logs'}
foreach($log in $logs){if(-not(Select-String -LiteralPath $log.FullName -SimpleMatch 'Simulation completed successfully' -Quiet)){throw "Solver failure: $($log.Name)"}}
$rows=@(Import-Csv "$stage/lane1_metrics.csv";Import-Csv "$stage/lane2_metrics.csv")
if($rows.Count -ne 24){throw 'Expected 24 metric records'}
$rows | Export-Csv "$stage/tolerance_metrics.csv" -NoTypeInformation
Get-ChildItem $models -Filter '*.fsp' | ForEach-Object {[pscustomobject]@{path=$_.FullName;sha256=(Get-FileHash $_.FullName).Hash;bytes=$_.Length}} | Export-Csv "$stage/model_manifest.csv" -NoTypeInformation
'COMPUTATION_COMPLETE: 24 solved conditions; review geometry exclusions, performance and finite-edge applicability before conclusions' | Set-Content "$stage/batch_status.txt"
} catch {('FAILED: '+$_.Exception.Message) | Set-Content "$stage/batch_status.txt";throw}