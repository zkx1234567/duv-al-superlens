$ErrorActionPreference='Stop'
$root='E:\codex\2026-09-18\files-pasted-by-the-user-ansys\outputs\DUV_MetaSuperlens'
$stage=Join-Path $root 'results/meta_final_validation'
$exe='D:\zkx\ANSYSs\ANSYS Inc\v251\Lumerical\bin\fdtd-solutions.exe'
try {
 'RUNNING: matched homogeneous control and fine-scan four candidates; three mesh lanes' | Set-Content "$stage/mesh_batch_status.txt"
 $jobs=@(foreach($mi in 1..3){Start-Process -FilePath $exe -ArgumentList @('-nw','-run',("$root/scripts/14_meta_final_m${mi}.lsf".Replace('\','/')),'-exit') -WindowStyle Hidden -PassThru})
 foreach($job in $jobs){$job.WaitForExit()}
 foreach($mi in 1..3){
  $rd="$stage/meta_final_mesh_20260924_r01_m$mi"
  if(-not(Test-Path "$rd/progress.txt")){throw "Missing m$mi progress"}
  if((Get-Content "$rd/progress.txt" -Raw).Trim() -ne 'COMPLETE'){throw "m$mi incomplete; inspect driver error"}
  if((Get-Content "$rd/driver_error.txt" -Raw).Trim().Length -gt 0){throw "m$mi driver error"}
 }
 'COMPARING_IN_LSF' | Set-Content "$stage/mesh_batch_status.txt"
 $job=Start-Process -FilePath $exe -ArgumentList @('-nw','-run',("$root/scripts/14_meta_final_compare_driver.lsf".Replace('\','/')),'-exit') -WindowStyle Hidden -PassThru
 $job.WaitForExit()
 if(-not(Test-Path "$stage/mesh_compare_complete.txt")){throw 'Comparison incomplete'}
 Get-ChildItem "$root/models/meta_stage2/meta_final_mesh_20260924_r01*" -Recurse -Filter '*_p0.log' | ForEach-Object {[pscustomobject]@{path=$_.FullName;completed=(Select-String -LiteralPath $_.FullName -SimpleMatch 'Simulation completed successfully' -Quiet)}} | Export-Csv "$stage/mesh_solver_audit.csv" -NoTypeInformation
 'COMPLETE: inspect mesh_comparison.csv and mesh_validation_report.md; no fine scan dispatched' | Set-Content "$stage/mesh_batch_status.txt"
} catch {('FAILED: '+$_.Exception.Message) | Set-Content "$stage/mesh_batch_status.txt"; throw}

