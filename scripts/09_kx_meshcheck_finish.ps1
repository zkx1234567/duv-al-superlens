$ErrorActionPreference='Stop'
$root='E:\codex\2026-09-18\files-pasted-by-the-user-ansys\outputs\DUV_MetaSuperlens'
$stage=Join-Path $root 'results\priority7_meshcheck_20260921_r01'
try {
 'RUNNING' | Set-Content "$stage\batch_status.txt"
 while((Get-Content "$stage\fixed_duty_cycle\progress.txt" -Raw).Trim() -ne 'COMPLETE') {
  if(-not(Get-Process -Id 22188 -ErrorAction SilentlyContinue)){throw 'Driver exited before completion'}
  Start-Sleep -Seconds 15
 }
 'POSTPROCESSING' | Set-Content "$stage\batch_status.txt"
 $proc=Start-Process -FilePath 'D:\zkx\ANSYSs\ANSYS Inc\v251\Lumerical\bin\fdtd-solutions.exe' -ArgumentList @('-nw','-run',("$root\scripts\09_kx_meshcheck_compare.lsf".Replace('\','/')),'-exit') -WindowStyle Hidden -PassThru
 $proc.WaitForExit()
 if(-not(Test-Path "$stage\comparison_status.txt")){throw 'Missing comparison completion marker'}
 if(@(Import-Csv "$stage\mesh_comparison.csv").Count -ne 4){throw 'Comparison row count'}
 $modelRoot=Join-Path $root 'models\priority7_meshcheck_20260921_r01'
 $logs=@(Get-ChildItem $modelRoot -Recurse -Filter *.log)
 if($logs.Count -ne 4){throw 'Expected four logs'}
 foreach($log in $logs){if(-not(Select-String -LiteralPath $log.FullName -SimpleMatch 'Simulation completed successfully' -Quiet)){throw 'Solver log failure'}}
 Get-ChildItem $modelRoot -Recurse -Filter *.fsp | ForEach-Object {[pscustomobject]@{relative_path=$_.FullName.Substring($modelRoot.Length+1);sha256=(Get-FileHash $_.FullName).Hash;bytes=$_.Length}} | Export-Csv "$stage\model_sha256.csv" -NoTypeInformation
 'COMPUTATION_COMPLETE: Four mesh checks and LSF comparison complete. Scientific review pending; not finalized.' | Set-Content "$stage\batch_status.txt"
} catch {
 ('FAILED: '+$_.Exception.Message) | Set-Content "$stage\batch_status.txt"
 exit 1
}
