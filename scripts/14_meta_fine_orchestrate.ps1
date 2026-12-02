$ErrorActionPreference='Stop'
$root='E:\codex\2026-09-18\files-pasted-by-the-user-ansys\outputs\DUV_MetaSuperlens'
$stage="$root/results/meta_stage2_fine/meta_stage2_fine_20260923_r01"
$exe='D:\zkx\ANSYSs\ANSYS Inc\v251\Lumerical\bin\fdtd-solutions.exe'
try {
 if(-not(Select-String -LiteralPath "$root/results/meta_stage1_coarse/audit_20260923/summary.txt" -SimpleMatch 'models_reopened=243; audit_failures=0' -Quiet)){throw 'Stage 1 audit not passed'}
 if(-not(Test-Path "$root/results/meta_stage2_fine/mesh_compare_complete.txt")){throw 'Mesh comparison incomplete'}
 if(Test-Path "$stage/STOP.txt"){throw 'Global stop requires investigation'}
 $nextOffset=1;$active=@{}
 'RUNNING: local fine scan; three concurrent offset batches, resume from solved files' | Set-Content "$stage/batch_status.txt"
 while(($nextOffset -le 11) -or ($active.Count -gt 0)){
  if(Test-Path "$stage/STOP.txt"){throw 'Global h0 failure/stop; no further batches dispatched'}
  while(($nextOffset -le 11) -and ($active.Count -lt 3)){
   $oi=$nextOffset;$nextOffset++
   $progress="$stage/o$oi/progress.txt"
   if((Test-Path $progress) -and ((Get-Content $progress -Raw).Trim() -eq 'COMPLETE')){continue}
   $active[$oi]=Start-Process -FilePath $exe -ArgumentList @('-nw','-run',("$root/scripts/14_meta_fine_o${oi}.lsf".Replace('\','/')),'-exit') -WindowStyle Hidden -PassThru
  }
  foreach($oi in @($active.Keys)){
   $proc=$active[$oi];$proc.Refresh()
   if($proc.HasExited){
    $progress="$stage/o$oi/progress.txt"
    if(-not(Test-Path $progress)){throw "Offset batch $oi missing status"}
    if((Get-Content $progress -Raw).Trim() -ne 'COMPLETE'){throw "Offset batch $oi incomplete"}
    if((Get-Content "$stage/o$oi/driver_error.txt" -Raw).Trim().Length -gt 0){throw "Offset batch $oi driver error"}
    $active.Remove($oi)
   }
  }
  if($active.Count -gt 0){Start-Sleep -Seconds 15}
 }
 'MERGING_IN_LSF' | Set-Content "$stage/batch_status.txt"
 $job=Start-Process -FilePath $exe -ArgumentList @('-nw','-run',("$root/scripts/14_meta_fine_merge_driver.lsf".Replace('\','/')),'-exit') -WindowStyle Hidden -PassThru
 $job.WaitForExit()
 if(-not(Test-Path "$stage/merge_complete.txt")){throw 'Fine merge incomplete; inspect merge_error.txt'}
 $logs=@(Get-ChildItem "$root/models/meta_stage2/meta_stage2_fine_20260923_r01*" -Recurse -Filter '*_p0.log')
 $logs | ForEach-Object {[pscustomobject]@{path=$_.FullName;completed=(Select-String -LiteralPath $_.FullName -SimpleMatch 'Simulation completed successfully' -Quiet)}} | Export-Csv "$stage/solver_audit.csv" -NoTypeInformation
 Get-ChildItem "$root/models/meta_stage2/meta_stage2_fine_20260923_r01*" -Recurse -Filter '*.fsp' | ForEach-Object {[pscustomobject]@{path=$_.FullName;bytes=$_.Length;sha256=(Get-FileHash -LiteralPath $_.FullName).Hash}} | Export-Csv "$stage/model_manifest.csv" -NoTypeInformation
 'COMPUTATION_COMPLETE: fine scan merged; review failure coverage and confirm final candidates at finer mesh' | Set-Content "$stage/batch_status.txt"
} catch {('FAILED: '+$_.Exception.Message) | Set-Content "$stage/batch_status.txt";throw}
