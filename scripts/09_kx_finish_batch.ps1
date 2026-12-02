# Waits only for this explicitly started FDTD batch; no scientific computation.
$ErrorActionPreference = 'Stop'
$projectRoot = 'E:\codex\2026-09-18\files-pasted-by-the-user-ansys\outputs\DUV_MetaSuperlens'
$stage = Join-Path $projectRoot 'results/priority7_kx_20260921_r01'
$statusFile = Join-Path $stage 'batch_status.txt'
$modeNames = @('fixed_duty_cycle','fixed_CD')
$driverIds = @(7572,35020)
'RUNNING: waiting for both LSF scans' | Set-Content -LiteralPath $statusFile
$allDone = $false
while (-not $allDone) {
    $doneFlags = foreach ($modeName in $modeNames) {
        $progressPath = Join-Path $stage "$modeName/progress.txt"
        (Test-Path -LiteralPath $progressPath) -and ((Get-Content -Raw -LiteralPath $progressPath).Trim() -eq 'COMPLETE')
    }
    $allDone = ($doneFlags -notcontains $false)
    if ($allDone) { break }
    $liveDrivers = @(Get-Process -Id $driverIds -ErrorAction SilentlyContinue)
    if ($liveDrivers.Count -eq 0) {
        'FAILED: driver processes exited before both scans completed; inspect mode progress and driver_error.txt' | Set-Content -LiteralPath $statusFile
        exit 1
    }
    Start-Sleep -Seconds 15
}
'POSTPROCESSING: Lumerical is generating tables and figures' | Set-Content -LiteralPath $statusFile
$exe = 'D:\zkx\ANSYSs\ANSYS Inc\v251\Lumerical\bin\fdtd-solutions.exe'
$lsfPath = (Join-Path $projectRoot 'scripts/09_kx_finalize.lsf').Replace('\','/')
$cadProcess = Start-Process -FilePath $exe -ArgumentList @('-run',$lsfPath,'-exit') -WindowStyle Hidden -PassThru
$cadProcess.WaitForExit()
$postStatus = Join-Path $stage 'postprocess_status.txt'
if (-not (Test-Path -LiteralPath $postStatus)) {
    'FAILED: missing Lumerical postprocessing completion marker' | Set-Content -LiteralPath $statusFile
    exit 1
}
$rows = @()
foreach ($modeName in $modeNames) {
    $modeCsv = Join-Path $stage "$modeName/H_kx.csv"
    $modeRows = @(Import-Csv -LiteralPath $modeCsv)
    if ($modeRows.Count -ne 12) { throw "Expected 12 pairs in $modeName" }
    $rows += $modeRows
    foreach ($figure in @('H_kx.jpg','contrast_period.jpg','EED_period.jpg')) {
        if (-not (Test-Path -LiteralPath (Join-Path $stage "$modeName/$figure"))) { throw "Missing figure $modeName/$figure" }
    }
}
# Only concatenate LSF-generated records; do not calculate physics in PowerShell.
$rows | Export-Csv -LiteralPath (Join-Path $stage 'H_kx.csv') -NoTypeInformation -Encoding utf8
$modelRoot = Join-Path $projectRoot 'models/priority7_kx_20260921_r01'
$logs = @(Get-ChildItem -LiteralPath $modelRoot -Recurse -File -Filter '*.log')
$badLogs = @($logs | Where-Object { -not (Select-String -LiteralPath $_.FullName -SimpleMatch 'Simulation completed successfully' -Quiet) })
if ($logs.Count -ne 48 -or $badLogs.Count -ne 0) { throw 'Engine log audit failed' }
Get-ChildItem -LiteralPath $modelRoot -Recurse -File -Filter '*.fsp' | Sort-Object FullName | ForEach-Object {
    [pscustomobject]@{relative_path=$_.FullName.Substring($modelRoot.Length+1);sha256=(Get-FileHash -LiteralPath $_.FullName -Algorithm SHA256).Hash.ToLower();bytes=$_.Length}
} | Export-Csv -LiteralPath (Join-Path $stage 'model_sha256.csv') -NoTypeInformation -Encoding utf8
'COMPUTATION_COMPLETE: 24 Al/noAl pairs, 48 solved model files including 4 reused P6 copies. Visual review, numerical assessment and scientific validation note are pending. Not finalized.' | Set-Content -LiteralPath $statusFile

