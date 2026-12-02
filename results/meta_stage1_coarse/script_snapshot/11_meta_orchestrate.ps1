$ErrorActionPreference='Stop'
$root='E:\codex\2026-09-18\files-pasted-by-the-user-ansys\outputs\DUV_MetaSuperlens'
$stage=Join-Path $root 'results/meta_stage1_coarse'
$exe='D:\zkx\ANSYSs\ANSYS Inc\v251\Lumerical\bin\fdtd-solutions.exe'
$active=@{}
$nextGroup=@{1=1;2=1;3=1}
function Start-MetaBatch($oi,$gi){
 $offset=@(0,10,20)[$oi-1]; $group=@('00_06','08_12','14_16')[$gi-1]
 $rid="meta_stage1_20260922_r01_o${offset}_h${group}"
 $proc=Start-Process -FilePath $exe -ArgumentList @('-nw','-run',("$root/scripts/11_meta_batch_${oi}_${gi}.lsf".Replace('\','/')),'-exit') -WindowStyle Hidden -PassThru
 return @{Process=$proc;RunId=$rid;Group=$gi}
}
try {
 if((Get-Content "$stage/preflight/progress.txt" -Raw).Trim() -ne 'COMPLETE'){throw 'Preflight incomplete'}
 if(Test-Path "$stage/STOP_H0_FAILED.txt"){throw 'h0 stop exists'}
 'RUNNING: three independent offset lanes, nine independent subbatches' | Set-Content "$stage/batch_status.txt"
 foreach($oi in 1..3){$active[$oi]=Start-MetaBatch $oi 1; $nextGroup[$oi]=2}
 while($active.Count -gt 0){
  if(Test-Path "$stage/STOP_H0_FAILED.txt"){throw 'h0 gate failure: remaining dispatch stopped; active LSF drivers check global stop before every point'}
  foreach($oi in @($active.Keys)){
   $entry=$active[$oi]; $entry.Process.Refresh()
   if($entry.Process.HasExited){
    $progress="$stage/$($entry.RunId)/progress.txt"
    if(-not(Test-Path $progress)){throw "Missing status: $($entry.RunId)"}
    if((Get-Content $progress -Raw).Trim() -ne 'COMPLETE'){throw "Batch failed: $($entry.RunId). Inspect driver_error.txt"}
    $errPath="$stage/$($entry.RunId)/driver_error.txt"
    if((Test-Path $errPath) -and ((Get-Content $errPath -Raw).Trim().Length -gt 0)){throw "Driver error: $($entry.RunId)"}
    $active.Remove($oi)
    if($nextGroup[$oi] -le 3){$active[$oi]=Start-MetaBatch $oi $nextGroup[$oi];$nextGroup[$oi]++}
   }
  }
  if($active.Count -gt 0){Start-Sleep -Seconds 15}
 }
 'MERGING_IN_LSF' | Set-Content "$stage/batch_status.txt"
 $proc=Start-Process -FilePath $exe -ArgumentList @('-nw','-run',("$root/scripts/13_meta_stage1_merge_driver.lsf".Replace('\','/')),'-exit') -WindowStyle Hidden -PassThru
 $proc.WaitForExit()
 if(-not(Test-Path "$stage/merge_status.txt")){throw 'Merge did not complete; inspect merge_error.txt'}
 if((Get-Content "$stage/merge_status.txt" -Raw).Trim() -ne 'COMPLETE'){throw 'Merge incomplete'}
 Get-ChildItem "$root/models/meta_stage1" -Recurse -Filter *.fsp | ForEach-Object {[pscustomobject]@{path=$_.FullName;bytes=$_.Length;sha256=(Get-FileHash -LiteralPath $_.FullName).Hash}} | Export-Csv "$stage/model_manifest.csv" -NoTypeInformation
 Get-ChildItem "$root/models/meta_stage1" -Recurse -Filter *_p0.log | ForEach-Object {[pscustomobject]@{path=$_.FullName;solver_completed=(Select-String -LiteralPath $_.FullName -SimpleMatch 'Simulation completed successfully' -Quiet)}} | Export-Csv "$stage/solver_log_audit.csv" -NoTypeInformation
 'COMPUTATION_COMPLETE: LSF merge/report saved; inspect failed points and review science before fine scan' | Set-Content "$stage/batch_status.txt"
} catch {
 ('FAILED: '+$_.Exception.Message) | Set-Content "$stage/batch_status.txt"
 throw
}
