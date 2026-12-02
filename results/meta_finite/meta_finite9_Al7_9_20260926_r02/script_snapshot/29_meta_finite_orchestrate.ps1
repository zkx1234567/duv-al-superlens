$ErrorActionPreference='Stop'
$root='E:\codex\2026-09-18\files-pasted-by-the-user-ansys\outputs\DUV_MetaSuperlens'
$rid='meta_finite9_Al7_9_20260926_r02';$stage="$root/results/meta_finite/$rid"
$exe='D:\zkx\ANSYSs\ANSYS Inc\v251\Lumerical\bin\fdtd-solutions.exe'
try {
 'RUNNING: finite Al thickness 7 and 9 nm sensitivity' | Set-Content "$stage/batch_status.txt"
 $jobs=@(foreach($tag in @('Al7','Al9')){Start-Process -FilePath $exe -ArgumentList @('-nw','-run',("$root/scripts/29_meta_finite_${tag}.lsf".Replace('\','/')),'-exit') -WindowStyle Hidden -PassThru})
  $jobs | Select-Object Id,ProcessName,StartTime | Export-Csv "$stage/launcher_processes.csv" -NoTypeInformation
 while(@($jobs | Where-Object {-not $_.HasExited}).Count -gt 0){
  [pscustomobject]@{checked_at=(Get-Date -Format o);launcher_ids=($jobs.Id -join ',');engine_ids=((Get-Process fdtd-engine -ErrorAction SilentlyContinue).Id -join ',')} | Export-Csv "$stage/process_heartbeat.csv" -Append -NoTypeInformation
  Start-Sleep -Seconds 30
 }
 foreach($job in $jobs){$job.WaitForExit();[pscustomobject]@{id=$job.Id;exit_code=$job.ExitCode;checked_at=(Get-Date -Format o)} | Export-Csv "$stage/launcher_exit_codes.csv" -Append -NoTypeInformation}
 foreach($tag in @('Al7','Al9')){
  if((Get-Content "$stage/${tag}_progress.txt" -Raw).Trim() -ne 'COMPLETE'){throw "$tag incomplete"}
  if((Get-Content "$stage/${tag}_error.txt" -Raw).Trim().Length -gt 0){throw "$tag driver error"}
  if(-not(Select-String -LiteralPath "$root/models/meta_finite/$rid/${tag}_p0.log" -SimpleMatch 'Simulation completed successfully' -Quiet)){throw "$tag solver log failure"}
 }
 'POSTPROCESSING_IN_LSF' | Set-Content "$stage/batch_status.txt"
 $job=Start-Process -FilePath $exe -ArgumentList @('-run',("$root/scripts/29_meta_finite_postprocess_driver.lsf".Replace('\','/')),'-exit') -WindowStyle Hidden -PassThru;$job.WaitForExit()
 if(-not(Test-Path "$stage/postprocess_status.txt")){throw 'Missing postprocess status'}
 if((Get-Content "$stage/postprocess_error.txt" -Raw).Trim().Length -gt 0){throw 'Postprocess error'}
 if((Get-Content "$stage/postprocess_status.txt" -Raw) -notmatch '^COMPUTATION_COMPLETE'){throw 'Postprocessing incomplete'}
 Get-ChildItem "$root/models/meta_finite/$rid" -Filter '*.fsp' | ForEach-Object {[pscustomobject]@{path=$_.FullName;sha256=(Get-FileHash $_.FullName).Hash;bytes=$_.Length}} | Export-Csv "$stage/model_manifest.csv" -NoTypeInformation
 'COMPUTATION_COMPLETE: paired finite results and plots saved; candidate boundary/time/mesh review still required' | Set-Content "$stage/batch_status.txt"
} catch {('FAILED: '+$_.Exception.Message) | Set-Content "$stage/batch_status.txt";throw}
