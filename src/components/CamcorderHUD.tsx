import React from 'react';
import {
  BookOpen,
  Eye,
  Film,
  Flashlight,
  Maximize2,
  Minimize2,
  Pause,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import { DirectorSurgeonMode, HudSnapshot } from '../game/types';

interface CamcorderHUDProps {
  hud: HudSnapshot;
  showTouchControls: boolean;
  isFullscreen: boolean;
  canFullscreen: boolean;
  directorPanelOpen: boolean;
  onToggleDirectorPanel: () => void;
  onSummonSurgeon: () => void;
  onSetSurgeonMode: (mode: DirectorSurgeonMode) => void;
  onSetSurgeonChase: (chase: boolean) => void;
  onJumpDownSurgeon: () => void;
  onBanishSurgeon: () => void;
  onReplayLoadingScreens: () => void;
  onToggleFullscreen: () => void;
  onOpenDiary: () => void;
  onPause: () => void;
  onLockPointer: () => void;
  onSkipPrologue: () => void;
  onNextOnboardingTip: () => void;
  onDismissOnboardingTip: () => void;
}

function formatTapeCounter(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

function getZoneShortLabel(zone: HudSnapshot['zone']): string {
  switch (zone) {
    case 'forensic_wing':
      return 'FORENSICS';
    case 'inpatient_wing':
      return 'INPATIENT';
    case 'ward_01':
      return 'WARD 01';
    case 'ward_02':
      return 'WARD 02';
    case 'prison':
      return 'DETENTION';
    case 'autopsy':
      return '2F SURGERY';
    case 'mortuary':
      return 'MORTUARY';
    case 'basement':
      return 'BASEMENT B1-W';
    case 'basement_service':
      return 'B1-EAST';
    case 'second_floor':
      return 'FLOOR 2F';
    case 'mental_ward':
      return 'PSYCH 2A/2B';
    case 'third_floor':
      return 'FLOOR 3F';
    case 'third_floor_quarters':
      return '3F STAFF';
    case 'third_floor_solarium':
      return '3F EAST';
    default:
      return 'FLOOR 1F';
  }
}

const CamcorderHUDComponent: React.FC<CamcorderHUDProps> = ({
  hud,
  showTouchControls,
  isFullscreen,
  canFullscreen,
  directorPanelOpen,
  onToggleDirectorPanel,
  onSummonSurgeon,
  onSetSurgeonMode,
  onSetSurgeonChase,
  onJumpDownSurgeon,
  onBanishSurgeon,
  onReplayLoadingScreens,
  onToggleFullscreen,
  onOpenDiary,
  onPause,
  onLockPointer,
  onSkipPrologue,
  onNextOnboardingTip,
  onDismissOnboardingTip,
}) => {
  const rawVisuals = hud.directorsPass && hud.rawVisuals;
  const isSurgeonActive = hud.hauntPhase === 'active' || hud.hauntPhase === 'appearing';
  const canJumpDown = isSurgeonActive && hud.surgeonOnCeiling;
  const canBanish = isSurgeonActive || hud.hauntPhase === 'warning';
  const statusLabel =
    hud.hauntPhase === 'active' || hud.hauntPhase === 'appearing'
      ? 'Active'
      : hud.hauntPhase === 'vanishing'
        ? 'Vanishing'
        : hud.hauntPhase === 'warning'
          ? 'Approaching'
          : 'Dormant';
  const surfaceLabel = isSurgeonActive ? (hud.surgeonOnCeiling ? 'Ceiling' : 'Floor') : null;

  const vignetteOpacityClass =
    hud.bloodVignette >= 0.85
      ? 'opacity-100'
      : hud.bloodVignette >= 0.65
        ? 'opacity-80'
        : hud.bloodVignette >= 0.45
          ? 'opacity-60'
          : hud.bloodVignette >= 0.28
            ? 'opacity-45'
            : hud.bloodVignette > 0.04
              ? 'opacity-25'
              : 'opacity-0';

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex h-[100dvh] w-[100dvw] flex-col justify-between overflow-hidden px-3 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 sm:p-4 md:p-6 text-[#E8E6E1]">
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 transition-opacity duration-200 ${vignetteOpacityClass} bg-[radial-gradient(circle_at_center,transparent_36%,rgba(128,8,8,0.48)_72%,rgba(175,12,12,0.92)_100%)]`}
      />
      {hud.bloodVignette >= 0.65 && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 border-[10px] sm:border-[16px] border-[#991B1B]/65 bg-[#7F1D1D]/20 transition-opacity duration-150"
        />
      )}
      {(hud.hauntPhase === 'warning' || hud.surgeonProximity > 0.2) && !hud.prologueActive && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 transition-opacity duration-200 ${
            hud.surgeonProximity >= 0.6
              ? 'border-[6px] border-[#DC2626]/45 opacity-90'
              : 'border-[3px] border-[#F59E0B]/25 opacity-60'
          }`}
        />
      )}

      {!rawVisuals && (
        <div className="pointer-events-none fixed inset-2 sm:inset-4 md:inset-6">
          <div className="absolute left-0 top-0 h-4 w-4 sm:h-6 sm:w-6 border-l-2 border-t-2 border-[#E8E6E1]/40" />
          <div className="absolute right-0 top-0 h-4 w-4 sm:h-6 sm:w-6 border-r-2 border-t-2 border-[#E8E6E1]/40" />
          <div className="absolute bottom-0 left-0 h-4 w-4 sm:h-6 sm:w-6 border-b-2 border-l-2 border-[#E8E6E1]/40" />
          <div className="absolute bottom-0 right-0 h-4 w-4 sm:h-6 sm:w-6 border-b-2 border-r-2 border-[#E8E6E1]/40" />
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        {!rawVisuals ? (
          <header className="flex items-center justify-between gap-2">
            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="flex items-center gap-2 font-mono-osd text-xs sm:text-sm tracking-wider text-[#E8E6E1]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-white whitespace-nowrap shrink-0">
                  <span
                    className="inline-block h-2 w-2 bg-[#E53935] shadow-[0_0_8px_rgba(229,57,53,0.85)]"
                    aria-hidden="true"
                  />
                  REC
                </span>
                <span className="text-[#4B5563]" aria-hidden="true">·</span>
                <span className="tabular-nums text-[#E8E6E1]">
                  {formatTapeCounter(hud.elapsedTapeSeconds)}
                </span>
                <span className="text-[#4B5563]" aria-hidden="true">·</span>
                <span className="text-[11px] sm:text-xs text-[#F59E0B] tabular-nums whitespace-nowrap">
                  {hud.zoomLevel > 1.05 ? `${hud.zoomLevel.toFixed(1)}X` : '1.0X'}
                </span>
                {hud.playerHits > 0 && (
                  <>
                    <span className="text-[#4B5563]" aria-hidden="true">·</span>
                    <span className="text-[11px] sm:text-xs font-semibold text-[#EF4444] whitespace-nowrap">
                      WOUNDED {hud.playerHits}/{hud.maxPlayerHits}
                    </span>
                  </>
                )}
                {hud.isHiddenInLocker && (
                  <>
                    <span className="text-[#4B5563]" aria-hidden="true">·</span>
                    <span className="text-[11px] sm:text-xs font-semibold text-[#10B981] whitespace-nowrap">
                      HIDDEN
                    </span>
                  </>
                )}
                {!hud.isHiddenInLocker && hud.isCrouching && (
                  <>
                    <span className="text-[#4B5563]" aria-hidden="true">·</span>
                    <span className="text-[11px] sm:text-xs font-semibold text-[#F59E0B] whitespace-nowrap">
                      CROUCH
                    </span>
                  </>
                )}
                {hud.crucifixBanishedTimer > 0 && (
                  <>
                    <span className="text-[#4B5563]" aria-hidden="true">·</span>
                    <span className="text-[11px] sm:text-xs font-semibold text-[#10B981] tabular-nums whitespace-nowrap">
                      WARDED {hud.crucifixBanishedTimer}s
                    </span>
                  </>
                )}
                {hud.directorsPass && (
                  <>
                    <span className="hidden sm:inline text-[#4B5563]" aria-hidden="true">·</span>
                    <span className="hidden sm:inline text-[11px] text-[#F59E0B]">PASS</span>
                  </>
                )}
              </div>

              <div className="truncate font-mono-osd text-[11px] text-[#D1D5DB]">
                <span className="text-[#F59E0B]">{getZoneShortLabel(hud.zone)}</span>
                <span className="mx-1 text-[#4B5563]" aria-hidden="true">·</span>
                <span>{hud.areaLabel}</span>
              </div>
            </div>

            <div
              className="pointer-events-auto flex items-center gap-1.5 shrink-0"
              onTouchStart={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
            >
              <div className="hidden md:flex items-center gap-2.5 pr-2 font-mono-osd text-[11px] text-[#9CA3AF]">
                <span className={hud.flashlightOn ? 'text-[#F59E0B]' : ''}>
                  <Flashlight className="mr-1 inline h-3.5 w-3.5" />
                  {hud.flashlightOn ? 'LAMP' : 'OFF'}
                </span>
                {hud.hasHeavyTorch && (
                  <span className={hud.heavyTorchOn ? 'text-[#F59E0B]' : ''}>
                    <Sun className="mr-1 inline h-3.5 w-3.5" />
                    TORCH
                  </span>
                )}
                {hud.hasCrucifix && (
                  <span
                    className={
                      hud.crucifixHeld
                        ? hud.crucifixCooldown > 0
                          ? 'text-[#D97706]'
                          : 'text-[#F59E0B]'
                        : 'text-[#9CA3AF]'
                    }
                  >
                    <svg
                      viewBox="0 0 16 16"
                      className="mr-1 inline h-3.5 w-3.5 fill-current"
                      aria-hidden="true"
                    >
                      <path d="M7 1.5h2V5h3.5v2H9v7.5H7V7H3.5V5H7V1.5z" />
                    </svg>
                    {hud.crucifixCooldown > 0
                      ? `CROSS ${hud.crucifixCooldown}s`
                      : hud.crucifixHeld
                        ? '[X] CROSS · CLICK WARD'
                        : '[X] CROSS'}
                  </span>
                )}
                <span className={hud.nightVisionOn ? 'text-[#10B981]' : ''}>
                  <Eye className="mr-1 inline h-3.5 w-3.5" />
                  {hud.nightVisionOn ? 'IR' : 'VIS'}
                </span>
              </div>

              {hud.directorsPass && !hud.prologueActive && (
                <button
                  type="button"
                  onClick={onToggleDirectorPanel}
                  aria-expanded={directorPanelOpen}
                  aria-label="Toggle Surgeon Controls"
                  className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border px-3 py-2 font-mono-osd text-xs transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    directorPanelOpen
                      ? 'border-[#F59E0B] bg-[#161B22] text-white'
                      : isSurgeonActive
                        ? 'border-[#F59E0B]/65 bg-[#090B0E]/85 text-[#F59E0B] hover:border-[#F59E0B] hover:text-white'
                        : 'border-[#2C3540] bg-[#090B0E]/85 text-[#E8E6E1] hover:border-[#F59E0B] hover:text-white'
                  }`}
                >
                  <SlidersHorizontal className="h-4 w-4 text-[#F59E0B]" />
                  <span>Surgeon</span>
                </button>
              )}

              {!hud.prologueActive && (
                <button
                  type="button"
                  onClick={onOpenDiary}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border border-[#2C3540] bg-[#090B0E]/85 px-3 py-2 font-mono-osd text-xs text-[#E8E6E1] hover:border-[#F59E0B] hover:text-white whitespace-nowrap shrink-0"
                  aria-label="Open Notebook"
                >
                  <BookOpen className="h-4 w-4 text-[#F59E0B]" />
                  <span className="hidden sm:inline">Notebook</span>
                  <span className="tabular-nums text-[#F59E0B]">{hud.collectedDiaryCount}</span>
                </button>
              )}

              {canFullscreen && (
                <button
                  type="button"
                  onClick={onToggleFullscreen}
                  className="hidden sm:inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#2C3540] bg-[#090B0E]/85 px-2.5 py-2 text-[#E8E6E1] hover:border-[#F59E0B] hover:text-white shrink-0"
                  aria-label={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
                >
                  {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                </button>
              )}

              {!hud.prologueActive && (
                <button
                  type="button"
                  onClick={onPause}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border border-[#2C3540] bg-[#090B0E]/85 px-3 py-2 font-mono-osd text-xs text-[#E8E6E1] hover:border-[#F59E0B] hover:text-white whitespace-nowrap shrink-0"
                  aria-label="Pause and Menu"
                >
                  <Pause className="h-4 w-4" />
                  <span className="hidden sm:inline">Menu</span>
                </button>
              )}
            </div>
          </header>
        ) : (
          !hud.prologueActive && (
            <div
              className="pointer-events-auto flex justify-end gap-1.5"
              onTouchStart={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
            >
              {hud.directorsPass && (
                <button
                  type="button"
                  onClick={onToggleDirectorPanel}
                  aria-expanded={directorPanelOpen}
                  aria-label="Toggle Surgeon Controls"
                  className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border px-3 py-2 font-mono-osd text-xs transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    directorPanelOpen
                      ? 'border-[#F59E0B] bg-[#161B22] text-white'
                      : 'border-[#2C3540] bg-[#090B0E]/85 text-[#E8E6E1] hover:border-[#F59E0B] hover:text-white'
                  }`}
                >
                  <SlidersHorizontal className="h-4 w-4 text-[#F59E0B]" />
                  <span>Surgeon</span>
                </button>
              )}
              <button
                type="button"
                onClick={onOpenDiary}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border border-[#2C3540] bg-[#090B0E]/85 px-3 py-2 font-mono-osd text-xs text-[#E8E6E1] hover:border-[#F59E0B]"
                aria-label="Open Notebook"
              >
                <BookOpen className="h-4 w-4 text-[#F59E0B]" />
                <span className="tabular-nums">{hud.collectedDiaryCount}</span>
              </button>
              <button
                type="button"
                onClick={onPause}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 border border-[#2C3540] bg-[#090B0E]/85 px-3 py-2 font-mono-osd text-xs text-[#E8E6E1] hover:border-[#F59E0B]"
              >
                <Pause className="h-4 w-4" />
                <span>Menu</span>
              </button>
            </div>
          )
        )}

        {!rawVisuals && hud.cutBanner && !hud.prologueActive && (
          <div className="pointer-events-none flex justify-center px-1">
            <div className="border border-[#232A33] bg-[#090B0E]/85 px-3 py-1 font-mono-osd text-[11px] sm:text-xs tracking-widest text-[#E8E6E1]">
              {hud.cutBanner}
            </div>
          </div>
        )}

        {hud.hauntWarningText && !hud.prologueActive && (
          <div className="pointer-events-none flex justify-center px-1">
            <div className="border border-[#DC2626] bg-[#160606]/90 px-3.5 py-1.5 font-mono-osd text-[11px] sm:text-xs font-semibold tracking-wider text-[#FCA5A5] uppercase">
              {hud.hauntWarningText}
            </div>
          </div>
        )}
      </div>

      {hud.directorsPass && directorPanelOpen && !hud.prologueActive && !hud.isPaused && (
        <aside
          aria-label="Director Surgeon Controls"
          onTouchStart={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          className="pointer-events-auto fixed right-3 top-[max(3.6rem,calc(env(safe-area-inset-top)+3.35rem))] sm:right-4 sm:top-[4.25rem] md:right-6 md:top-[4.75rem] z-30 w-[min(calc(100vw-1.5rem),292px)] max-h-[calc(100dvh-6rem)] overflow-y-auto border border-[#2C3540] bg-[#090B0E]/95 p-4 text-[#E8E6E1] shadow-2xl space-y-3"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[#232A33] pb-2.5">
            <span className="text-xs font-semibold tracking-wide text-white whitespace-nowrap shrink-0">
              Surgeon Controls
            </span>
            <div className="flex items-center gap-1.5 font-mono-osd text-[11px] text-[#9CA3AF] whitespace-nowrap shrink-0">
              <span className={isSurgeonActive ? 'text-white' : ''}>{statusLabel}</span>
              {surfaceLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#F59E0B]">{surfaceLabel}</span>
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onSummonSurgeon}
            className="flex min-h-[42px] w-full items-center justify-center border border-[#F59E0B]/75 bg-[#14181F] px-4 py-2 font-mono-osd text-xs font-medium text-white transition-colors duration-150 hover:border-[#F59E0B] hover:bg-[#1C222C] whitespace-nowrap shrink-0"
          >
            Summon Nearby
          </button>

          <div className="space-y-1.5">
            <div className="text-[11px] font-medium text-[#9CA3AF]">Movement</div>
            <div className="grid grid-cols-2 gap-1 border border-[#232A33] bg-[#0D1015] p-1">
              <button
                type="button"
                onClick={() => onSetSurgeonMode('floor')}
                className={`min-h-[40px] px-2 py-1.5 font-mono-osd text-[11px] transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  hud.directorSurgeonMode === 'floor'
                    ? 'bg-[#F59E0B] font-semibold text-[#090B0E]'
                    : 'text-[#D1D5DB] hover:bg-[#161B22] hover:text-white'
                }`}
              >
                Floor Walk
              </button>
              <button
                type="button"
                onClick={() => onSetSurgeonMode('ceiling')}
                className={`min-h-[40px] px-2 py-1.5 font-mono-osd text-[11px] transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  hud.directorSurgeonMode === 'ceiling'
                    ? 'bg-[#F59E0B] font-semibold text-[#090B0E]'
                    : 'text-[#D1D5DB] hover:bg-[#161B22] hover:text-white'
                }`}
              >
                Ceiling Crawl
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[11px] font-medium text-[#9CA3AF]">Behavior</div>
            <div className="grid grid-cols-2 gap-1 border border-[#232A33] bg-[#0D1015] p-1">
              <button
                type="button"
                onClick={() => onSetSurgeonChase(false)}
                className={`min-h-[40px] px-2 py-1.5 font-mono-osd text-[11px] transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  !hud.directorSurgeonChase
                    ? 'bg-[#E8E6E1] font-semibold text-[#090B0E]'
                    : 'text-[#D1D5DB] hover:bg-[#161B22] hover:text-white'
                }`}
              >
                Observe
              </button>
              <button
                type="button"
                onClick={() => onSetSurgeonChase(true)}
                className={`min-h-[40px] px-2 py-1.5 font-mono-osd text-[11px] transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  hud.directorSurgeonChase
                    ? 'bg-[#DC2626] font-semibold text-white'
                    : 'text-[#D1D5DB] hover:bg-[#161B22] hover:text-white'
                }`}
              >
                Chase You
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <button
              type="button"
              disabled={!canJumpDown}
              onClick={onJumpDownSurgeon}
              className={`min-h-[40px] border px-3 py-1.5 font-mono-osd text-[11px] transition-colors duration-150 whitespace-nowrap shrink-0 ${
                canJumpDown
                  ? 'border-[#2C3540] bg-[#14181F] text-[#E8E6E1] hover:border-[#F59E0B] hover:text-white'
                  : 'cursor-not-allowed border-[#1F252E] bg-[#0D1015] text-[#6B7280]'
              }`}
            >
              Jump-Down
            </button>
            <button
              type="button"
              disabled={!canBanish}
              onClick={onBanishSurgeon}
              className={`min-h-[40px] border px-3 py-1.5 font-mono-osd text-[11px] transition-colors duration-150 whitespace-nowrap shrink-0 ${
                canBanish
                  ? 'border-[#7F1D1D] bg-[#1A0D0E] text-[#FCA5A5] hover:border-[#DC2626] hover:text-white'
                  : 'cursor-not-allowed border-[#1F252E] bg-[#0D1015] text-[#6B7280]'
              }`}
            >
              Banish
            </button>
          </div>

          <div className="border-t border-[#232A33] pt-2.5">
            <button
              type="button"
              onClick={onReplayLoadingScreens}
              className="flex min-h-[40px] w-full items-center justify-center gap-2 border border-[#52c844]/65 bg-[#0D1510] px-3 py-1.5 font-mono-osd text-[11px] text-[#D8F9D4] transition-colors duration-150 hover:border-[#52c844] hover:bg-[#52c844] hover:text-black whitespace-nowrap shrink-0"
            >
              <Film className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Play Loading Screens</span>
            </button>
          </div>

          {!showTouchControls && (
            <div className="border-t border-[#232A33] pt-2 font-mono-osd text-[11px] text-[#9CA3AF]">
              Press G to close and lock mouse
            </div>
          )}
        </aside>
      )}

      <div className="pointer-events-none fixed inset-0 flex flex-col items-center justify-center px-5">
        {hud.prologueActive ? (
          <div className="max-w-lg border border-[#2C3540] bg-[#090B0E]/92 px-5 py-5 text-center space-y-3">
            <p className="font-mono-osd text-xs sm:text-sm tracking-wide text-[#E8E6E1]">
              {hud.prologueCaption}
            </p>
            <button
              type="button"
              onClick={onSkipPrologue}
              onTouchStart={(e) => e.stopPropagation()}
              className="pointer-events-auto min-h-[44px] border border-[#2C3540] bg-[#14181F] px-4 py-2 font-mono-osd text-xs text-[#E8E6E1] hover:border-[#F59E0B] hover:text-white"
            >
              {showTouchControls ? 'Tap to Skip Intro' : 'Click or Space to Skip Intro'}
            </button>
          </div>
        ) : hud.chapterCard ? (
          <div className="max-w-md border-y border-[#F59E0B]/55 bg-[#090B0E]/90 px-8 py-5 text-center space-y-1.5">
            <div className="font-mono-osd text-xs tracking-[0.25em] text-[#F59E0B] uppercase">
              {hud.chapterCard.number}
            </div>
            <div className="font-display text-2xl sm:text-3xl font-semibold text-white">
              {hud.chapterCard.title}
            </div>
            <div className="font-mono-osd text-xs text-[#D1D5DB]">
              {hud.chapterCard.subtitle}
            </div>
          </div>
        ) : (
          <>
            <div
              className={`h-1.5 w-1.5 transition-transform duration-150 ${
                hud.targetPrompt ? 'scale-150 bg-[#F59E0B]' : 'bg-[#E8E6E1]/65'
              }`}
            />
            {hud.targetPrompt && (
              <div className="mt-5 border border-[#2C3540] bg-[#090B0E]/90 px-3.5 py-2 text-center">
                <div className="font-mono-osd text-xs font-medium text-white">
                  {showTouchControls ? '' : 'Click / E · '}
                  {hud.targetPrompt}
                </div>
                {hud.targetSubPrompt && (
                  <div className="mt-0.5 text-[11px] text-[#D1D5DB]">{hud.targetSubPrompt}</div>
                )}
              </div>
            )}
            {!directorPanelOpen && !showTouchControls && !hud.pointerLocked && !hud.isPaused && (
              <div className="pointer-events-auto mt-14 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={onLockPointer}
                  className="min-h-[40px] border border-[#2C3540] bg-[#090B0E]/88 px-3.5 py-1.5 font-mono-osd text-[11px] text-[#E8E6E1] hover:border-[#F59E0B] hover:text-white"
                >
                  Click Viewport to Lock Mouse (or Drag to Look)
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <div
        className={`flex flex-col items-center gap-2 px-1 sm:px-2 ${
          showTouchControls ? 'pb-44 sm:pb-40' : 'pb-1'
        }`}
      >
        {hud.onboardingTip && !hud.prologueActive && !hud.chapterCard && (
          <div className="pointer-events-auto flex w-full max-w-xl flex-wrap items-center justify-between gap-2.5 border border-[#2C3540] bg-[#090B0E]/92 px-3.5 py-2 text-xs">
            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="flex items-center gap-2 font-mono-osd text-[11px] text-[#D1D5DB]">
                <span className="font-semibold text-[#F59E0B]">{hud.onboardingTip.stepLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="text-white">{hud.onboardingTip.title}</span>
              </div>
              <p className="text-xs leading-snug text-[#D1D5DB]">{hud.onboardingTip.detail}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onNextOnboardingTip}
                className="min-h-[40px] border border-[#F59E0B]/70 bg-[#14181F] px-3 py-1.5 font-mono-osd text-[11px] text-white hover:border-[#F59E0B] whitespace-nowrap shrink-0"
              >
                {hud.onboardingTip.stepLabel.startsWith('GUIDE 3') ? 'Done' : 'Next'}
              </button>
              <button
                type="button"
                onClick={onDismissOnboardingTip}
                className="min-h-[40px] border border-[#232A33] px-3 py-1.5 font-mono-osd text-[11px] text-[#9CA3AF] hover:text-white whitespace-nowrap shrink-0"
              >
                Skip
              </button>
            </div>
          </div>
        )}

        {hud.whisperText && (
          <div className="max-w-md border border-[#2C3540] bg-[#090B0E]/90 px-4 py-2 text-center text-xs text-[#E8E6E1]">
            {hud.whisperText}
          </div>
        )}
      </div>

      {!rawVisuals && !hud.prologueActive && !hud.chapterCard && hud.objectiveWhisper && (
        <div
          className={`pointer-events-none fixed left-3 sm:left-4 md:left-6 z-20 max-w-[min(calc(100vw-1.5rem),24rem)] border-l-2 border-[#F59E0B]/75 bg-[#090B0E]/80 px-2.5 py-1.5 font-mono-osd text-[11px] leading-snug text-[#D1D5DB] ${
            showTouchControls ? 'bottom-44 sm:bottom-40' : 'bottom-3 sm:bottom-4 md:bottom-6'
          }`}
        >
          <div className="text-[10px] tracking-[0.16em] text-[#F59E0B] uppercase">Task [J]</div>
          <div className="text-[#E8E6E1]">{hud.objectiveWhisper}</div>
        </div>
      )}
    </div>
  );
};

export const CamcorderHUD = React.memo(CamcorderHUDComponent);
