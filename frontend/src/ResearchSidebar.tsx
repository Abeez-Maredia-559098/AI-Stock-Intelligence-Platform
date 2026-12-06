import DataStatus from "./DataStatus";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import InvestmentRiskWatch from "./InvestmentRiskWatch";
import { Bell, Bookmark, FolderOpen, House, Moon, Sun } from "lucide-react";
import { UserButton } from "@clerk/react";

export default function ResearchSidebar({
  open,
  onOpenChange,
  onDashboard,
  onPortfolio,
  onSavedPredictions,
  onNotifications,
  onSearchStock,
  theme,
  onToggleTheme,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDashboard: () => void;
  onPortfolio: () => void;
  onSavedPredictions: () => void;
  onNotifications: () => void;
  onSearchStock: (name: string) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}) {
  const workspace = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    // Clerk mounts its menus under document.body. A native modal would make
    // those portals inert; use a regular overlay and inert the dashboard only.
    if (open && !workspace.current?.open) workspace.current?.show();
    if (!open && workspace.current?.open) workspace.current.close();
  }, [open]);
  return createPortal(
    <dialog
      ref={workspace}
      className="my-predictions risk-workspace"
      aria-labelledby="risk-workspace-title"
      onClose={() => onOpenChange(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape" && !event.defaultPrevented) {
          event.preventDefault();
          workspace.current?.close();
        }
      }}
    >
      <div className="risk-workspace-content">
        <div className="risk-workspace-toolbar">
          <UserButton />
          <nav
            className="risk-workspace-nav"
            aria-label="Risk Indicators navigation"
          >
            <DataStatus />
            <button
              className="theme-toggle"
              type="button"
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              onClick={onToggleTheme}
            >
              {theme === "dark" ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </button>
            <button
              className="theme-toggle"
              type="button"
              aria-label="Go to dashboard"
              title="Dashboard"
              onClick={() => {
                workspace.current?.close();
                onDashboard();
              }}
            >
              <House size={18} aria-hidden="true" />
            </button>
            <button
              className="theme-toggle"
              type="button"
              aria-label="Open Portfolio"
              title="Portfolio"
              onClick={() => {
                workspace.current?.close();
                onPortfolio();
              }}
            >
              <FolderOpen size={18} aria-hidden="true" />
            </button>
            <button
              className="theme-toggle"
              type="button"
              aria-label="Open Saved Predictions"
              title="Saved Predictions"
              onClick={() => {
                workspace.current?.close();
                onSavedPredictions();
              }}
            >
              <Bookmark size={18} aria-hidden="true" />
            </button>
            <button
              className="theme-toggle"
              type="button"
              aria-label="Open Notifications"
              title="Notifications"
              onClick={() => {
                workspace.current?.close();
                onNotifications();
              }}
            >
              <Bell size={18} aria-hidden="true" />
            </button>
          </nav>
        </div>
        <div className="risk-workspace-heading">
          <h2 id="risk-workspace-title">Investment Risk Indicators</h2>
        </div>
        <p className="workspace-intro">
          Compare investment risk through historical losses, volatility, trading
          liquidity, and SEC financial health.
        </p>
        {open && (
          <InvestmentRiskWatch
            onSearchStock={(name) => {
              workspace.current?.close();
              onSearchStock(name);
            }}
          />
        )}
      </div>
    </dialog>,
    document.body,
  );
}
