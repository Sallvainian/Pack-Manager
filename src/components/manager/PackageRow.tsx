/**
 * PackageRow — one row of the PackageTable (SPEC §4.8).
 *
 * Columns: checkbox · name (+ kind sub-label; uv tools expand to executable
 * chips) · installed (mono) · latest (VersionDelta) · status · row Upgrade.
 * Selection interaction lives on the checkbox and reads modifier keys off the
 * click event (shift = range, plain/cmd = toggle) — the Checkbox primitive can't
 * surface the event, so a styled native input is used here.
 */
import type { MouseEvent } from "react";
import type { ManagerId, Package } from "../../lib/ipc/types";
import { isVersionRestricted } from "../../store/packages";
import { Spinner } from "../primitives/Spinner";
import { Tooltip } from "../primitives/Tooltip";
import { StatusBadge, type RowOpState } from "./StatusBadge";
import { VersionDelta } from "./VersionDelta";

/** Kind sub-labels shown under the package name (SPEC §4.8). */
const KIND_LABEL: Partial<Record<Package["kind"], string>> = {
  formula: "formula",
  cask: "cask",
  caskGreedy: "self-updating cask",
  toolchain: "toolchain",
};

export interface PackageRowProps {
  pkg: Package;
  managerId: ManagerId;
  selected: boolean;
  /** Outdated, not pinned, not a greedy cask (SPEC §F3/§F5). */
  selectable: boolean;
  opState?: RowOpState;
  expanded?: boolean;
  /** Cross-manager join target ring (SPEC §4.7). */
  highlighted?: boolean;
  onToggleExpand?: () => void;
  onToggleSelect: (packageId: string) => void;
  onRangeSelect: (packageId: string) => void;
  onUpgrade: (pkg: Package) => void;
}

export function PackageRow({
  pkg,
  selected,
  selectable,
  opState,
  expanded = false,
  highlighted = false,
  onToggleExpand,
  onToggleSelect,
  onRangeSelect,
  onUpgrade,
}: PackageRowProps) {
  const executables = pkg.meta?.executables ?? [];
  const canExpand = executables.length > 0;
  const upgrading = opState === "upgrading";
  const restricted = isVersionRestricted(pkg);
  const restrictionReason = restricted
    ? `This installation requires ${pkg.meta?.pinnedVersion}. Version ${pkg.latest} is outside that range.`
    : undefined;
  const showUpgradeButton =
    pkg.outdated && !pkg.pinned && pkg.kind !== "caskGreedy";

  function onCheckboxClick(e: MouseEvent<HTMLInputElement>) {
    if (restricted || !selectable || upgrading) return;
    // `checked` remains controlled by the store. Do not prevent the native
    // checkbox action: browsers roll it back after the React commit when a
    // click is cancelled, leaving the DOM out of sync with the store.
    if (e.shiftKey) onRangeSelect(pkg.id);
    else onToggleSelect(pkg.id);
  }

  const checkboxDisabled = !selectable || upgrading;
  const checkboxTitle = pkg.pinned
    ? restrictionReason ?? `Pinned in Homebrew — run \`brew unpin ${pkg.name}\` to upgrade`
    : !pkg.outdated
      ? "Already up to date"
      : upgrading
        ? "Upgrade in progress"
        : undefined;

  return (
    <div
      role="row"
      data-testid={`row-${pkg.id}`}
      aria-selected={selected}
      className={[
        "flex items-start gap-2 border-b border-border px-3 py-2 text-[13px]",
        selected ? "bg-accent-subtle" : "hover:bg-bg-raised",
        highlighted ? "ring-2 ring-inset ring-accent" : "",
      ].join(" ")}
    >
      <div role="cell" className="flex w-9 shrink-0 justify-center pt-0.5">
        <input
          type="checkbox"
          checked={selected}
          disabled={checkboxDisabled && !restricted}
          aria-disabled={restricted || undefined}
          onChange={() => {}}
          onClick={onCheckboxClick}
          title={checkboxTitle}
          aria-label={`Select ${pkg.name}`}
          className={[
            "h-4 w-4 shrink-0 rounded-[4px] border border-border-strong bg-bg-raised accent-accent",
            "focus-visible:outline-2 focus-visible:outline-focus-ring focus-visible:outline-offset-1",
            "disabled:cursor-not-allowed disabled:opacity-40",
            restricted ? "cursor-not-allowed opacity-40" : "cursor-pointer",
          ].join(" ")}
        />
      </div>

      <div role="cell" className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          {canExpand && (
            <button
              type="button"
              onClick={onToggleExpand}
              aria-label={
                expanded ? `Collapse ${pkg.name}` : `Expand ${pkg.name}`
              }
              aria-expanded={expanded}
              className="text-text-muted hover:text-text-secondary focus-visible:outline-2 focus-visible:outline-focus-ring focus-visible:outline-offset-1"
            >
              <span aria-hidden="true" className="inline-block w-3 text-[10px]">
                {expanded ? "▼" : "▶"}
              </span>
            </button>
          )}
          <span
            className="truncate font-medium text-text-primary"
            title={pkg.name}
          >
            {pkg.name}
          </span>
        </div>
        {KIND_LABEL[pkg.kind] && (
          <div className="text-[11px] text-text-muted">
            {KIND_LABEL[pkg.kind]}
          </div>
        )}
        {expanded && canExpand && (
          <div className="mt-1 flex flex-wrap gap-1">
            {executables.map((exe) => (
              <span
                key={exe}
                className="rounded-control bg-bg-raised px-1.5 py-0.5 font-mono text-[11px] text-text-secondary"
              >
                {exe}
              </span>
            ))}
          </div>
        )}
      </div>

      <div
        role="cell"
        title={pkg.installed ?? undefined}
        className="w-[100px] shrink-0 truncate pt-0.5 font-mono text-[12px] tabular-nums text-text-secondary"
      >
        {pkg.installed ?? "—"}
      </div>

      <div role="cell" className="w-[216px] shrink-0 pt-0.5" title={restrictionReason}>
        <VersionDelta
          installed={pkg.installed}
          latest={pkg.latest}
          outdated={pkg.outdated && !restricted}
        />
        {restricted && (
          <div className="truncate text-[11px] text-text-secondary">
            Requires <span className="font-mono">{pkg.meta?.pinnedVersion}</span>
          </div>
        )}
      </div>

      <div role="cell" className="w-[150px] shrink-0 pt-0.5" title={restrictionReason}>
        <StatusBadge pkg={pkg} opState={opState} />
      </div>

      <div role="cell" className="flex w-[90px] shrink-0 justify-end pt-0.5">
        {upgrading ? (
          <Spinner size={14} label={`Upgrading ${pkg.name}`} />
        ) : pkg.pinned && !restricted ? (
          <Tooltip content={`Run \`brew unpin ${pkg.name}\` to upgrade`}>
            <span className="text-[11px] uppercase tracking-wide text-text-muted">
              pinned
            </span>
          </Tooltip>
        ) : showUpgradeButton ? (
          <button
            type="button"
            onClick={() => onUpgrade(pkg)}
            className={[
              "inline-flex h-7 items-center rounded-control px-2.5 text-[12px] font-medium",
              "text-text-secondary hover:bg-bg-raised hover:text-text-primary",
              "focus-visible:outline-2 focus-visible:outline-focus-ring focus-visible:outline-offset-1",
            ].join(" ")}
          >
            Upgrade
          </button>
        ) : null}
      </div>
    </div>
  );
}
