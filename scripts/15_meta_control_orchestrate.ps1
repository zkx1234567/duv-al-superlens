$ErrorActionPreference='Stop'
$root='E:\codex\2026-09-18\files-pasted-by-the-user-ansys\outputs\DUV_MetaSuperlens'
$stage="$root/results/meta_mechanism"
$exe='D:\zkx\ANSYSs\ANSYS Inc\v251\Lumerical\bin\fdtd-solutions.exe'
try {
 'RUNNING: two geometry lanes; four new mechanism-control solves' | Set-Content "$stage/batch_status.txt"
 $jobs=@(foreach($gi in 1..2){Start-Process -FilePath $exe -ArgumentList @('-nw','-run',("$root/scripts/15_meta_control_g${gi}.lsf".Replace('\','/')),'-exit') -WindowStyle Hidden -PassThru})
 foreach($job in $jobs){$job.WaitForExit()}
 foreach($gi in 1..2){$rd="$stage/meta_controls_20260924_r01_g$gi";if((Get-Content "$rd/progress.txt" -Raw).Trim() -ne 'COMPLETE'){throw "Geometry $gi incomplete"};if((Get-Content "$rd/driver_error.txt" -Raw).Trim().Length -gt 0){throw "Geometry $gi error"}}
 $logs=@(Get-ChildItem "$root/models/meta_mechanism/meta_controls_20260924_r01*" -Recurse -Filter '*_p0.log')
 if($logs.Count -ne 4){throw 'Expected four new solver logs'}
 foreach($log in $logs){if(-not(Select-String -LiteralPath $log.FullName -SimpleMatch 'Simulation completed successfully' -Quiet)){throw 'Solver failure'}}
 'POSTPROCESSING_IN_LSF' | Set-Content "$stage/batch_status.txt"
 $job=Start-Process -FilePath $exe -ArgumentList @('-nw','-run',("$root/scripts/15_meta_control_compare_driver.lsf".Replace('\','/')),'-exit') -WindowStyle Hidden -PassThru;$job.WaitForExit()
 if(-not(Test-Path "$stage/comparison_complete.txt")){throw 'Comparison incomplete'}
 'COMPLETE: six control records; four successful new solves; inspect mechanism_control_report.md' | Set-Content "$stage/batch_status.txt"
} catch {('FAILED: '+$_.Exception.Message) | Set-Content "$stage/batch_status.txt";throw}
