import "../../test/setup";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

vi.mock("../../lib/ipc/bridge", () => import("../../test/fakeIpc"));

import { ManagerPane } from "./ManagerPane";
import { resetStores, useManagersStore, usePackagesStore, useUiStore } from "../../store";
import * as fakeIpc from "../../test/fakeIpc";
import {
  brewSnapshot,
  defaultSettings,
  detectionReport,
  miseSnapshot,
  npmSnapshot,
  uvSnapshot,
} from "../../test/fixtures";

beforeEach(() => {
  fakeIpc.reset();
  resetStores();
  useManagersStore.getState().setDetection(detectionReport);
  useUiStore.getState().setSettings(defaultSettings);
});

describe("selection_shift_range_tri_state_and_toolbar_count", () => {
  it("shift-click selects the inclusive range and drives the toolbar + tri-state", () => {
    usePackagesStore.getState().setSnapshot("npm", npmSnapshot);
    render(<ManagerPane managerId="npm" />);

    fireEvent.click(screen.getByLabelText("Select @google/gemini-cli"));
    fireEvent.click(screen.getByLabelText("Select dmux"), { shiftKey: true });

    // gemini-cli (anchor) .. dmux inclusive → 3 rows.
    expect(screen.getByText("3 selected")).toBeInTheDocument();
    expect(usePackagesStore.getState().selection["npm"]?.size).toBe(3);

    const header = screen.getByLabelText("Select all visible packages") as HTMLInputElement;
    expect(header.indeterminate).toBe(true);
    expect(header.checked).toBe(false);
  });
});

describe("select_all_respects_filter_and_never_greedy_or_pinned", () => {
  it("select-all picks only visible, outdated, non-pinned, non-greedy rows", () => {
    usePackagesStore.getState().setSnapshot("brew", brewSnapshot);
    render(<ManagerPane managerId="brew" />);

    // Pinned rows are not selectable.
    expect((screen.getByLabelText("Select deno") as HTMLInputElement).disabled).toBe(true);

    fireEvent.click(screen.getByLabelText("Select all visible packages"));

    const selected = usePackagesStore.getState().selection["brew"] ?? new Set<string>();
    expect([...selected]).toEqual(["formula:dolt"]);
    expect(selected.has("formula:deno")).toBe(false); // pinned
    expect(selected.has("caskGreedy:openusage")).toBe(false); // greedy
  });
});

describe("uv version restrictions", () => {
  const restricted = {
    ...uvSnapshot.packages[0],
    id: "tool:mlx-audio",
    name: "mlx-audio",
    installed: "0.5.9",
    latest: "0.6.13",
    pinned: true,
    meta: { pinnedVersion: ">=0.5.7, <0.6", executables: ["mlx_audio.server"] },
  };

  it("explains the limit and drops a selection that became restricted on refresh", () => {
    const store = usePackagesStore.getState();
    store.setSnapshot("uv", { ...uvSnapshot, packages: [{ ...restricted, pinned: false }] });
    store.toggleSelect("uv", restricted.id);
    store.setSnapshot("uv", { ...uvSnapshot, packages: [restricted] });
    render(<ManagerPane managerId="uv" />);

    expect(screen.getByText("Version restricted")).toBeInTheDocument();
    expect(screen.getByText(">=0.5.7, <0.6")).toBeInTheDocument();
    expect(screen.getByText("0.6.13")).toBeInTheDocument();
    expect(screen.getByText(/0 outdated · 1 restricted/)).toBeInTheDocument();
    expect(screen.queryByText(/brew unpin|update available/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^Upgrade/ })).not.toBeInTheDocument();
    const box = screen.getByLabelText("Select mlx-audio");
    expect(box).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(box);
    expect(box).not.toBeChecked();
    expect(usePackagesStore.getState().selection.uv?.size).toBe(0);
  });

  it("only counts and selects the eligible tool in a mixed list", () => {
    usePackagesStore.getState().setSnapshot("uv", {
      ...uvSnapshot,
      packages: [...uvSnapshot.packages, restricted],
    });
    render(<ManagerPane managerId="uv" />);
    expect(screen.getByText("Upgrade all (1)")).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Select all visible packages"));
    expect([...usePackagesStore.getState().selection.uv!]).toEqual(["tool:ruff"]);
  });
});

describe("outdated_only_toggle_default_behavior", () => {
  it("defaults to outdated-only and reveals up-to-date rows when toggled off", () => {
    usePackagesStore.getState().setSnapshot("mise", miseSnapshot);
    render(<ManagerPane managerId="mise" />);

    // `rust stable stable stable` is up-to-date → hidden by default.
    expect(screen.queryByTestId("row-tool:rust")).not.toBeInTheDocument();
    expect(screen.getByTestId("row-tool:deno")).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText("Outdated only"));
    expect(screen.getByTestId("row-tool:rust")).toBeInTheDocument();
  });
});

describe("search_filters_names_and_executables", () => {
  it("matches both package names and their executables", async () => {
    usePackagesStore.getState().setSnapshot("uv", uvSnapshot);
    usePackagesStore.getState().setOutdatedOnly("uv", false);
    render(<ManagerPane managerId="uv" />);

    // Both visible with outdated-only off.
    expect(screen.getByTestId("row-tool:ruff")).toBeInTheDocument();
    expect(screen.getByTestId("row-tool:serena-agent")).toBeInTheDocument();

    // "hooks" appears only in serena-agent's executables, not its name.
    fireEvent.change(screen.getByLabelText("Search packages"), { target: { value: "hooks" } });
    await vi.waitFor(() => {
      expect(screen.getByTestId("row-tool:serena-agent")).toBeInTheDocument();
      expect(screen.queryByTestId("row-tool:ruff")).not.toBeInTheDocument();
    });

    // Name match.
    fireEvent.change(screen.getByLabelText("Search packages"), { target: { value: "ruff" } });
    await vi.waitFor(() => {
      expect(screen.getByTestId("row-tool:ruff")).toBeInTheDocument();
      expect(screen.queryByTestId("row-tool:serena-agent")).not.toBeInTheDocument();
    });
  });
});

describe("navigation_highlight_stays_accent_not_focus_ring", () => {
  it("keeps the cross-manager highlight on the accent ring so it cannot read as focus", () => {
    usePackagesStore.getState().setSnapshot("npm", npmSnapshot);
    useUiStore.getState().setHighlight({
      managerId: "npm",
      packageId: "globalPackage:@google/gemini-cli",
    });
    render(<ManagerPane managerId="npm" />);

    const highlighted = screen.getByTestId("row-globalPackage:@google/gemini-cli");
    // D35: focus owns --color-focus-ring and is drawn as an outline; the
    // join-navigation highlight keeps the accent ring so a navigated-to row is
    // never mistaken for a focused one.
    expect(highlighted.className).toContain("ring-accent");
    expect(highlighted.className).not.toContain("outline-focus-ring");

    const other = screen.getByTestId("row-globalPackage:@just-every/code");
    expect(other.className).not.toContain("ring-accent");
  });
});
