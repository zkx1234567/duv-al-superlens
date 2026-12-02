$ErrorActionPreference='Stop'
$root='E:\codex\2026-09-18\files-pasted-by-the-user-ansys\outputs\DUV_MetaSuperlens'
$audit="$root/audit_20260926"; $stage="$audit/p0_termination"; $scripts="$audit/p0_protocol/scripts"
$models="$root/models/p0_termination_20260927_r01"
$exe='D:\zkx\ANSYSs\ANSYS Inc\v251\Lumerical\bin\fdtd-solutions.exe'
function Check-Stop { if(Test-Path "$stage/STOP.txt"){throw 'STOP.txt found; no additional models will start'} }
function Launch-Case([string]$tag) {
 Check-Stop
 $path="$models/$tag.fsp"
 $expected=Import-Csv "$audit/p0_protocol/preflight_model_manifest.csv" | Where-Object { $_.path.Replace('\','/') -eq $path.Replace('\','/') }
 if(!$expected -or (Get-FileHash -LiteralPath $path).Hash -ne $expected.sha256){throw "Preflight model hash mismatch: $tag"}
 $job=Start-Process -FilePath $exe -ArgumentList @('-nw','-run',"$scripts/run_$tag.lsf",'-exit') -WindowStyle Hidden -PassThru
 [pscustomobject]@{tag=$tag;id=$job.Id;started_at=(Get-Date -Format o)} | Export-Csv "$stage/launcher_processes.csv" -Append -NoTypeInformation
 return [pscustomobject]@{tag=$tag;process=$job}
}
try {
 if((Get-Content "$stage/preflight_status.txt" -Raw).Trim() -ne 'PASS_LAYOUT_ONLY'){throw 'No passed termination preflight'}
 if(!(Test-Path "$stage/preflight.md")){throw 'Missing preflight.md'}
 if((Get-Content "$stage/reference_postprocess_status.txt" -Raw).Trim() -ne 'COMPLETE_T0_REUSE_ONLY'){throw 'T0 extraction gate missing'}
 if(Test-Path "$stage/launcher_processes.csv"){throw 'Existing launch ledger; manual resume audit required, no duplicate launch'}
 'TERMINATION_RUNNING' | Set-Content "$stage/batch_status.txt"
 $queue=[Collections.Generic.Queue[string]]::new(); @('T2','T4','T6') | ForEach-Object {$queue.Enqueue($_)}
 $active=@()
 while($queue.Count -gt 0 -or $active.Count -gt 0){
  while($queue.Count -gt 0 -and $active.Count -lt 2){$active+=Launch-Case $queue.Dequeue()}
  Start-Sleep -Seconds 30
  [pscustomobject]@{checked_at=(Get-Date -Format o);active_tags=($active.tag -join ',');launcher_ids=($active.process.Id -join ',');engine_ids=((Get-Process fdtd-engine -ErrorAction SilentlyContinue).Id -join ',');queued=$queue.Count} | Export-Csv "$stage/process_heartbeat.csv" -Append -NoTypeInformation
  $remaining=@()
  foreach($item in $active){
   $item.process.Refresh()
   if(!$item.process.HasExited){$remaining+=$item;continue}
   $item.process.WaitForExit()
   [pscustomobject]@{tag=$item.tag;id=$item.process.Id;exit_code=$item.process.ExitCode;checked_at=(Get-Date -Format o)} | Export-Csv "$stage/launcher_exit_codes.csv" -Append -NoTypeInformation
   if($item.process.ExitCode -ne 0){throw "$($item.tag) nonzero launcher exit"}
   if((Get-Content "$stage/$($item.tag)_progress.txt" -Raw).Trim() -ne 'COMPLETE'){throw "$($item.tag) missing COMPLETE"}
   if((Get-Content "$stage/$($item.tag)_error.txt" -Raw).Trim()){throw "$($item.tag) LSF driver error"}
   if(!(Select-String -LiteralPath "$models/$($item.tag)_p0.log" -SimpleMatch 'Simulation completed successfully' -Quiet)){throw "$($item.tag) missing solver success log"}
  }
  $active=$remaining
 }
 Check-Stop
 'TERMINATION_POSTPROCESSING' | Set-Content "$stage/batch_status.txt"
 $post=Start-Process -FilePath $exe -ArgumentList @('-nw','-run',"$scripts/run_termination_postprocess.lsf",'-exit') -WindowStyle Hidden -PassThru
 $post.WaitForExit()
 if($post.ExitCode -ne 0){throw 'Postprocess launcher failure'}
 if((Get-Content "$stage/postprocess_error.txt" -Raw).Trim()){throw 'Postprocess LSF error'}
 if((Get-Content "$stage/postprocess_status.txt" -Raw).Trim() -ne 'COMPLETE_ANALYSIS_REVIEW_REQUIRED'){throw 'Postprocess incomplete'}
 $data=Import-Csv "$stage/termination_results.csv"
 if($data.Count -ne 216){throw "Expected216 line-depth-case rows, found $($data.Count)"}
 Get-ChildItem $models -Filter '*.fsp' | ForEach-Object {[pscustomobject]@{path=$_.FullName;sha256=(Get-FileHash $_.FullName).Hash;bytes=$_.Length}} | Export-Csv "$stage/model_manifest.csv" -NoTypeInformation
 'TERMINATION_COMPLETE_REVIEW_BEFORE_UNIFORM' | Set-Content "$stage/batch_status.txt"
 'Termination numeric analysis ready. Review causal interpretation and realized grid before starting uniform-n. No uniform solves launched by this runner.' | Set-Content "$audit/p0_protocol/workflow_status.txt"
} catch {
 ('FAILED: '+$_.Exception.Message) | Set-Content "$stage/batch_status.txt"
 $_ | Out-String | Set-Content "$stage/orchestrator_error.txt"
 exit 1
}
