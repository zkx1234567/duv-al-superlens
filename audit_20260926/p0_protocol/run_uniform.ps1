$ErrorActionPreference='Stop'
$root='E:\codex\2026-09-18\files-pasted-by-the-user-ansys\outputs\DUV_MetaSuperlens'
$audit="$root/audit_20260926";$stage="$audit/p0_uniform_n";$scripts="$audit/p0_protocol/scripts";$models="$root/models/p0_uniform_n_20260927_r01"
$exe='D:\zkx\ANSYSs\ANSYS Inc\v251\Lumerical\bin\fdtd-solutions.exe'
function Check-Stop {if(Test-Path "$stage/STOP.txt"){throw 'STOP.txt present; no further launches'}}
function Invoke-Lsf([string]$tag,[string]$body,[string]$marker,[string]$expected){
 Check-Stop
 if($marker){'STARTED' | Set-Content $marker}
 $errorFile="$stage/${tag}_driver_error.txt";$wrapper="$scripts/invoke_${tag}.lsf"
 $bodyPath="$scripts/body_${tag}.lsf"
 [IO.File]::WriteAllText($bodyPath,$body)
 $bodyLsf=$bodyPath.Replace('\','/');$errorLsf=$errorFile.Replace('\','/')
 $text="p0_error=`"`";try {feval(`"$bodyLsf`");}catch(p0_error);write(`"$errorLsf`",p0_error,`"overwrite`");"
 [IO.File]::WriteAllText($wrapper,$text)
 $proc=Start-Process -FilePath $exe -ArgumentList @('-nw','-run',$wrapper,'-exit') -WindowStyle Hidden -PassThru
 $proc.WaitForExit()
 if($proc.ExitCode -ne 0){throw "$tag launcher exit failure"}
 if(!(Test-Path $errorFile) -or (Get-Content $errorFile -Raw).Trim()){throw "$tag LSF error; inspect driver output"}
 if($marker -and (Get-Content $marker -Raw).Trim() -ne $expected){throw "$tag completion marker missing"}
}
function Run-Cases([object[]]$cases,[string]$manifest){
 $hashes=Import-Csv $manifest
 $queue=[Collections.Generic.Queue[object]]::new();foreach($case in $cases){$queue.Enqueue($case)}
 $active=@()
 while($queue.Count -gt 0 -or $active.Count -gt 0){
  while($queue.Count -gt 0 -and $active.Count -lt 2){
   Check-Stop;$case=$queue.Dequeue();$tag=$case.tag;$file="$models/$tag.fsp"
   $entry=$hashes | Where-Object {$_.path.Replace('\','/') -eq $file.Replace('\','/')}
   if(!$entry -or (Get-FileHash -LiteralPath $file).Hash -ne $entry.sha256){throw "Preflight hash mismatch: $tag"}
   $wrapper="$scripts/run_$tag.lsf";$call="$scripts/03_solve_case.lsf".Replace('\','/');$err="$stage/${tag}_error.txt".Replace('\','/')
   $text="p0_kind=`"uniform`";p0_tag=`"$tag`";p0_error=`"`";try {feval(`"$call`");}catch(p0_error);write(`"$err`",p0_error,`"overwrite`");"
   [IO.File]::WriteAllText($wrapper,$text)
   $proc=Start-Process -FilePath $exe -ArgumentList @('-nw','-run',$wrapper,'-exit') -WindowStyle Hidden -PassThru
   [pscustomobject]@{tag=$tag;n=$case.n;id=$proc.Id;started_at=(Get-Date -Format o)} | Export-Csv "$stage/launcher_processes.csv" -Append -NoTypeInformation
   $active+=[pscustomobject]@{tag=$tag;process=$proc}
  }
  Start-Sleep -Seconds 20
  [pscustomobject]@{checked_at=(Get-Date -Format o);active_tags=($active.tag -join ',');launcher_ids=($active.process.Id -join ',');queued=$queue.Count} | Export-Csv "$stage/process_heartbeat.csv" -Append -NoTypeInformation
  $remain=@()
  foreach($item in $active){
   $item.process.Refresh();if(!$item.process.HasExited){$remain+=$item;continue};$item.process.WaitForExit()
   [pscustomobject]@{tag=$item.tag;id=$item.process.Id;exit_code=$item.process.ExitCode;checked_at=(Get-Date -Format o)} | Export-Csv "$stage/launcher_exit_codes.csv" -Append -NoTypeInformation
   if($item.process.ExitCode -ne 0){throw "$($item.tag) launcher failure"}
   if((Get-Content "$stage/$($item.tag)_progress.txt" -Raw).Trim() -ne 'COMPLETE'){throw "$($item.tag) incomplete"}
   if((Get-Content "$stage/$($item.tag)_error.txt" -Raw).Trim()){throw "$($item.tag) driver error"}
   if(!(Select-String -LiteralPath "$models/$($item.tag)_p0.log" -SimpleMatch 'Simulation completed successfully' -Quiet)){throw "$($item.tag) solver success log missing"}
  }
  $active=$remain
 }
}
try {
 if((Get-Content "$audit/p0_termination/scientific_review_status.txt" -Raw).Trim() -ne 'TERMINATION_SCIENTIFIC_REVIEW_COMPLETE'){throw 'Termination analysis gate not passed'}
 if((Get-Content "$stage/preflight_status.txt" -Raw).Trim() -ne 'PASS_LAYOUT_ONLY'){throw 'Uniform preflight not passed'}
 if((Get-Content "$stage/geometry_snapshot_status.txt" -Raw).Trim() -ne 'COMPLETE_ALL_COORDINATES_MATCH'){throw 'Uniform geometry snapshot gate not passed'}
 if(Test-Path "$stage/launcher_processes.csv"){throw 'Existing launch ledger; do not duplicate/restart without audit'}
 'UNIFORM_COARSE_RUNNING' | Set-Content "$stage/batch_status.txt"
 Run-Cases @(Import-Csv "$stage/coarse_manifest.csv") "$audit/p0_protocol/preflight_model_manifest.csv"
 $scriptRoot=$scripts.Replace('\','/')
 'UNIFORM_COARSE_POSTPROCESSING' | Set-Content "$stage/batch_status.txt"
 Invoke-Lsf 'coarse_analysis' "p0_uniform_phase=`"coarse`";feval(`"$scriptRoot/06_uniform_postprocess.lsf`");" "$stage/coarse_postprocess_status.txt" 'COMPLETE'
 if(@(Import-Csv "$stage/uniform_n_coarse_results.csv").Count -ne 9){throw 'Expected9 coarse/reference rows'}
 'PREPARING_SINGLE_PREREGISTERED_REFINEMENT' | Set-Content "$stage/batch_status.txt"
 Invoke-Lsf 'prepare_fine' "feval(`"$scriptRoot/07_prepare_one_refinement.lsf`");" '' ''
 $refine=(Get-Content "$stage/refinement_status.txt" -Raw).Trim()
 if($refine -eq 'READY_LAYOUT_ONLY'){
  $fine=@(Import-Csv "$stage/fine_manifest.csv")
  if($fine.Count -gt 6 -or $fine.Count -lt 1){throw 'Fine model count outside preregistered bound'}
  Invoke-Lsf 'fine_geometry_snapshot' "feval(`"$scriptRoot/08_uniform_geometry_snapshot.lsf`");" "$stage/geometry_snapshot_status.txt" 'COMPLETE_ALL_COORDINATES_MATCH'
  $fine | ForEach-Object {$file=Get-Item -LiteralPath $_.fsp;[pscustomobject]@{path=$file.FullName;sha256=(Get-FileHash $file.FullName).Hash;bytes=$file.Length}} | Export-Csv "$stage/fine_preflight_hashes.csv" -NoTypeInformation
  'UNIFORM_FINE_RUNNING' | Set-Content "$stage/batch_status.txt"
  Run-Cases $fine "$stage/fine_preflight_hashes.csv"
 } elseif($refine -ne 'SKIPPED_ALL_C03_ZERO'){throw "Unexpected refinement status: $refine"}
 'UNIFORM_FINAL_POSTPROCESSING' | Set-Content "$stage/batch_status.txt"
 Invoke-Lsf 'final_analysis' "p0_uniform_phase=`"final`";feval(`"$scriptRoot/06_uniform_postprocess.lsf`");" "$stage/final_postprocess_status.txt" 'COMPLETE'
 $rows=@(Import-Csv "$stage/uniform_n_results.csv")
 $expectedRows=9;if($refine -eq 'READY_LAYOUT_ONLY'){$expectedRows+=$fine.Count}
 if($rows.Count -ne $expectedRows){throw 'Final row count mismatch'}
 Get-ChildItem $models -Filter '*.fsp' | ForEach-Object {[pscustomobject]@{path=$_.FullName;sha256=(Get-FileHash $_.FullName).Hash;bytes=$_.Length}} | Export-Csv "$stage/model_manifest.csv" -NoTypeInformation
 'UNIFORM_COMPLETE_FINAL_SCIENTIFIC_REVIEW_REQUIRED' | Set-Content "$stage/batch_status.txt"
 'Both P0 numerical stages complete; prepare p0_decision_report.md and stop. No additional model family is authorized.' | Set-Content "$audit/p0_protocol/workflow_status.txt"
} catch {
 ('FAILED: '+$_.Exception.Message) | Set-Content "$stage/batch_status.txt"
 $_ | Out-String | Set-Content "$stage/orchestrator_error.txt"
 exit 1
}
