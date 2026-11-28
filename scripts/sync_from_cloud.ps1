<#
.SYNOPSIS
  Cloud-first sync: pulls latest holz2022/agent-skills from GitHub and mirrors
  all cloud-managed skills into local Codex, Antigravity, Kimi, WorkBuddy, and Hermes.
  Local-only private skills outside the cloud registry are NEVER touched or deleted.
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File scripts/sync_from_cloud.ps1
  powershell -ExecutionPolicy Bypass -File scripts/sync_from_cloud.ps1 -DryRun
  powershell -ExecutionPolicy Bypass -File scripts/sync_from_cloud.ps1 -InstallDailyTask
#>
param(
  [switch]$DryRun,
  [switch]$SkipPull,
  [switch]$InstallDailyTask,
  [string]$DailyTime = "10:30"
)

$ErrorActionPreference = "Stop"
$env:GIT_TERMINAL_PROMPT = "0"

$RepoRoot = Split-Path -Parent $PSScriptRoot
$RegistryPath = Join-Path $RepoRoot "registry.json"
$SkillsSrcRoot = Join-Path $RepoRoot "skills"

if (-not (Test-Path $RegistryPath)) {
  throw "registry.json not found under $RepoRoot"
}

if ($InstallDailyTask) {
  $taskName = "HolzAgentSkillsCloudSync"
  $scriptPath = $PSCommandPath
  $argStr = "-NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File `"$scriptPath`""
  $action = New-ScheduledTaskAction -Execute "powershell.exe" -Argument $argStr
  $trigger = New-ScheduledTaskTrigger -Daily -At $DailyTime
  $settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
  Register-ScheduledTask -TaskName $taskName -Action $action -Trigger $trigger -Settings $settings -Force | Out-Null
  Write-Output "SCHEDULED_TASK_INSTALLED name=$taskName dailyAt=$DailyTime script=$scriptPath"
  return
}

if (-not $SkipPull) {
  Write-Output "[1/3] Pulling latest cloud skills & algorithm logs from origin/main..."
  if (-not $DryRun) {
    git -C $RepoRoot pull --ff-only origin main
    if ($LASTEXITCODE -ne 0) {
      throw "git pull --ff-only failed (resolve local uncommitted edits in $RepoRoot first)"
    }
  } else {
    Write-Output "  [dry-run] git -C $RepoRoot pull --ff-only origin main"
  }
}

$reg = Get-Content $RegistryPath -Raw -Encoding UTF8 | ConvertFrom-Json
$cloudSkillNames = @($reg.skills | ForEach-Object { $_.name })
Write-Output ("[2/3] Loaded {0} cloud-managed skills from registry.json (cloud-first override enabled)." -f $cloudSkillNames.Count)

$homeDir = $env:USERPROFILE
$appDataDir = $env:APPDATA

$targets = @(
  @{ Platform = "Codex";              Path = (Join-Path $homeDir ".codex\skills") },
  @{ Platform = "AntigravityConfig";  Path = (Join-Path $homeDir ".gemini\config\skills") },
  @{ Platform = "AgentsShared";       Path = (Join-Path $homeDir ".agents\skills") },
  @{ Platform = "KimiDesktop";        Path = (Join-Path $appDataDir "kimi-desktop\daimon-share\daimon\skills") },
  @{ Platform = "WorkBuddy";          Path = (Join-Path $homeDir ".workbuddy\skills") },
  @{ Platform = "Hermes";             Path = (Join-Path $homeDir ".hermes\skills") }
)

$activeTargets = @($targets | Where-Object { Test-Path $_.Path })
Write-Output ("[3/3] Syncing to {0} detected local platform directories (preserving local-only private skills):" -f $activeTargets.Count)

$syncedTotal = 0
foreach ($t in $activeTargets) {
  $platCount = 0
  foreach ($skillName in $cloudSkillNames) {
    $src = Join-Path $SkillsSrcRoot $skillName
    if (-not (Test-Path $src)) { continue }
    $dst = Join-Path $t.Path $skillName
    if ($DryRun) {
      $platCount += 1
      continue
    }
    # Robocopy exit codes 0..7 indicate success; >=8 indicates error
    $null = & robocopy $src $dst /MIR /NFL /NDL /NJH /NJS /NP /R:2 /W:1
    if ($LASTEXITCODE -ge 8) {
      throw "robocopy failed ($LASTEXITCODE) for $skillName -> $dst"
    }
    $platCount += 1
  }
  $syncedTotal += $platCount
  Write-Output ("  OK {0,-18} -> {1} skills mirrored ({2})" -f $t.Platform, $platCount, $t.Path)
}

Write-Output ("CLOUD_SYNC_COMPLETE mode={0} platforms={1} totalMirrored={2}" -f ($(if ($DryRun) { "dry-run" } else { "live" }), $activeTargets.Count, $syncedTotal))
