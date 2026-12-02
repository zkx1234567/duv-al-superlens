$ErrorActionPreference='Stop'
$root='E:\codex\2026-09-18\files-pasted-by-the-user-ansys\outputs\DUV_MetaSuperlens'
$stage="$root/results/meta_subperiod"
$exe='D:\zkx\ANSYSs\ANSYS Inc\v251\Lumerical\bin\fdtd-solutions.exe'
try {
 if(Test-Path "$stage/STOP.txt"){throw 'STOP exists'}
 'RUNNING: P20 and P10 parallel; each h0 control then three offsets' | Set-Content "$stage/batch_status.txt"
 $jobs=@(foreach($period in @(20,10)){Start-Process -FilePath $exe -ArgumentList @('-nw','-run',("$root/scripts/15_meta_subperiod_p${period}.lsf".Replace('\','/')),'-exit') -WindowStyle Hidden -PassThru})
 foreach($job in $jobs){$job.WaitForExit()}
 if(Test-Path "$stage/STOP.txt"){throw 'Control/geometry gate failed'}
 foreach($period in @(20,10)){$rd="$stage/meta_subperiod_20260924_r01_p$period";if((Get-Content "$rd/progress.txt" -Raw).Trim() -ne 'COMPLETE'){throw 'Batch incomplete'};if((Get-Content "$rd/driver_error.txt" -Raw).Trim().Length -gt 0){throw 'Driver error'}}
 $logs=@(Get-ChildItem "$root/models/meta_subperiod" -Recurse -Filter '*_p0.log');if($logs.Count -ne 8){throw 'Expected eight solve logs'}
 foreach($log in $logs){if(-not(Select-String -LiteralPath $log.FullName -SimpleMatch 'Simulation completed successfully' -Quiet)){throw 'Solver failed'}}
 'POSTPROCESSING' | Set-Content "$stage/batch_status.txt"
 $job=Start-Process -FilePath $exe -ArgumentList @('-nw','-run',("$root/scripts/15_meta_subperiod_compare_driver.lsf".Replace('\','/')),'-exit') -WindowStyle Hidden -PassThru;$job.WaitForExit()
 if(-not(Test-Path "$stage/comparison_complete.txt")){throw 'Comparison incomplete'}
 'COMPLETE: six patterned points, two h0 controls; subperiod_report.md saved' | Set-Content "$stage/batch_status.txt"
} catch {('FAILED: '+$_.Exception.Message) | Set-Content "$stage/batch_status.txt";throw}
