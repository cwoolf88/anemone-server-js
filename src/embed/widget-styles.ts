/** Bundled styles for {@link createAnemoneWidget}. Tokens set on `.an-widget-host`. */
export const WIDGET_CSS = `
.an-widget-host {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--an-gap);
  --an-font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --an-font-family-title: var(--an-font-family);
  --an-font-family-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  --an-font-size: 0.875rem;
  --an-font-size-sm: 0.75rem;
  --an-font-size-title: 0.9375rem;
  --an-line-height: 1.45;
  --an-font-weight-body: 400;
  --an-font-weight-emphasis: 600;
  --an-letter-spacing: normal;
  --an-space-xs: 0.25rem;
  --an-space-sm: 0.5rem;
  --an-space-md: 0.75rem;
  --an-space-lg: 1rem;
  --an-space-xl: 1.25rem;
  --an-gap: 1rem;
  --an-padding: 1rem;
  --an-widget-bg: rgb(255 255 255 / 0.9);
  --an-widget-border: #e8e4df;
  --an-widget-shadow: 0 1px 2px rgb(28 25 23 / 0.06);
  --an-widget-radius: 1rem;
  --an-widget-backdrop-blur: 0;
  --an-ink: #1c1917;
  --an-muted: #78716c;
  --an-error: #dc2626;
  --an-badge-muted-bg: #faf8f5;
  --an-badge-muted-text: #78716c;
  --an-badge-muted-ring: #e8e4df;
  --an-badge-info-bg: #e0f2fe;
  --an-badge-info-text: #075985;
  --an-badge-success-bg: #d1fae5;
  --an-badge-success-text: #065f46;
  --an-btn-primary-bg: #0d9488;
  --an-btn-primary-hover: #0f766e;
  --an-btn-primary-text: #ffffff;
  --an-btn-secondary-bg: #faf8f5;
  --an-btn-secondary-border: #e8e4df;
  --an-btn-secondary-hover: #f5f0e8;
  --an-btn-secondary-text: #1c1917;
  --an-btn-shadow: 0 1px 2px rgb(28 25 23 / 0.08);
  --an-transition-fast: 150ms ease;
  --an-transition-normal: 200ms ease;
  --an-hint: #78716c;
  --an-sync-syncing-border: #bfdbfe;
  --an-sync-syncing-bg: #eff6ff;
  --an-sync-syncing-text: #1e3a8a;
  --an-sync-synced-border: #bbf7d0;
  --an-sync-synced-bg: #f0fdf4;
  --an-sync-synced-text: #14532d;
  --an-sync-queued-border: #fde68a;
  --an-sync-queued-bg: #fffbeb;
  --an-sync-queued-text: #78350f;
  --an-sync-failed-border: #fecaca;
  --an-sync-failed-bg: #fef2f2;
  --an-sync-failed-text: #7f1d1d;
  --an-retry-border: #b91c1c;
  --an-retry-text: #b91c1c;
  --an-retry-hover-bg: #fee2e2;
  --an-error-message-bg: rgb(127 29 29 / 0.06);
  --an-ghost-base: var(--an-badge-muted-bg);
  --an-ghost-shine: var(--an-badge-muted-ring);
}
.an-widget {
  position: relative;
  border: 1px solid var(--an-widget-border);
  border-radius: var(--an-widget-radius);
  background: var(--an-widget-bg);
  padding: var(--an-padding);
  font-family: var(--an-font-family);
  font-size: var(--an-font-size);
  font-weight: var(--an-font-weight-body);
  line-height: var(--an-line-height);
  letter-spacing: var(--an-letter-spacing);
  color: var(--an-ink);
  box-shadow: var(--an-widget-shadow);
  -webkit-backdrop-filter: blur(var(--an-widget-backdrop-blur));
  backdrop-filter: blur(var(--an-widget-backdrop-blur));
}
.an-widget__connection-unavailable {
  border: 1px solid var(--an-widget-border);
  border-radius: calc(var(--an-widget-radius) * 0.75);
  background: var(--an-widget-bg);
  padding: 0.75rem 0.875rem;
  box-shadow: var(--an-widget-shadow);
  color: var(--an-error);
  font-weight: var(--an-font-weight-emphasis);
}
.an-widget__connection-unavailable p { margin: 0; }
.an-widget__connection {
  display: flex;
  flex-direction: column;
  gap: var(--an-space-md);
}
.an-widget__header {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--an-space-sm);
}
.an-widget__header-top {
  display: flex;
  align-items: flex-start;
  gap: var(--an-space-md);
}
.an-widget__copy {
  flex: 1;
  min-width: 0;
}
.an-widget__header-actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 0.375rem;
}
.an-widget__connection-status-slot {
  flex-shrink: 0;
  width: 1.75rem;
  height: 1.75rem;
}
.an-widget__session-refresh-btn {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border: none;
  border-radius: 9999px;
  padding: 0;
  color: var(--an-badge-muted-text);
  background: var(--an-badge-muted-bg);
  cursor: pointer;
  outline: none;
}
.an-widget__session-refresh-btn:hover {
  color: var(--an-ink);
  background: var(--an-btn-secondary-hover);
}
.an-widget__session-refresh-btn:focus-visible {
  box-shadow: 0 0 0 2px var(--an-widget-bg), 0 0 0 4px var(--an-btn-primary-bg);
}
.an-widget__session-refresh-icon {
  display: block;
  width: 0.875rem;
  height: 0.875rem;
  flex-shrink: 0;
}
.an-widget__settings-btn {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
  border: none;
  border-radius: 9999px;
  padding: 0;
  color: var(--an-badge-muted-text);
  background: var(--an-badge-muted-bg);
  box-shadow: inset 0 0 0 1px var(--an-badge-muted-ring);
  cursor: pointer;
  outline: none;
}
.an-widget__settings-btn:hover:not(:disabled) {
  color: var(--an-ink);
  background: var(--an-btn-secondary-hover);
}
.an-widget__settings-btn:focus-visible {
  box-shadow:
    inset 0 0 0 1px var(--an-badge-muted-ring),
    0 0 0 2px var(--an-widget-bg),
    0 0 0 4px var(--an-btn-primary-bg);
}
.an-widget__settings-btn:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
.an-widget__settings-icon {
  display: block;
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
}
.an-widget__connection-status-slot .an-widget__connection-status {
  width: 100%;
  height: 100%;
}
.an-widget__title {
  margin: 0;
  font-family: var(--an-font-family-title);
  font-size: var(--an-font-size-title);
  font-weight: var(--an-font-weight-emphasis);
  line-height: var(--an-line-height);
  letter-spacing: var(--an-letter-spacing);
  color: var(--an-ink);
}
.an-widget__subtitle {
  margin: 0.25rem 0 0;
  font-size: var(--an-font-size);
  font-weight: var(--an-font-weight-body);
  color: var(--an-muted);
}
.an-widget__badge {
  align-self: flex-start;
  border-radius: 9999px;
  padding: 0.25rem 0.625rem;
  font-size: var(--an-font-size-sm);
  font-weight: var(--an-font-weight-emphasis);
  letter-spacing: var(--an-letter-spacing);
}
.an-widget__badge--muted {
  background: var(--an-badge-muted-bg);
  color: var(--an-badge-muted-text);
  box-shadow: inset 0 0 0 1px var(--an-badge-muted-ring);
}
.an-widget__badge--signed-in {
  background: var(--an-badge-info-bg);
  color: var(--an-badge-info-text);
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.an-widget__badge--auto {
  background: var(--an-badge-success-bg);
  color: var(--an-badge-success-text);
}
.an-widget__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 0.125rem;
}
.an-widget__connection-status {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 9999px;
  color: var(--an-badge-muted-text);
  background: var(--an-badge-muted-bg);
  cursor: help;
  outline: none;
}
.an-widget__connection-status--connected {
  color: var(--an-badge-success-bg);
  background: var(--an-badge-success-text);
}
.an-widget__connection-status--disconnected {
  color: var(--an-badge-muted-bg);
  background: color-mix(in srgb, var(--an-badge-muted-text) 50%, transparent);
}
.an-widget__connection-status--connected .an-widget__connection-status-icon,
.an-widget__connection-status--disconnected .an-widget__connection-status-icon {
  width: 1rem;
  height: 1rem;
}
.an-widget__connection-status--loading {
  background: var(--an-badge-muted-bg);
  box-shadow: none;
  overflow: hidden;
}
.an-widget__connection-status-icon {
  display: block;
  width: 1.75rem;
  height: 1.75rem;
  flex-shrink: 0;
}
.an-widget__connection-status--loading .an-widget__connection-status-icon {
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
.an-widget__connection-status--loading .an-widget__connection-status-ripples {
  color: var(--an-btn-primary-bg);
}
.an-widget__connection-status--loading .an-widget__connection-status-ripple-hub {
  fill: var(--an-btn-primary-bg);
  opacity: 0.55;
}
.an-widget__connection-status--loading .an-widget__connection-status-ripple {
  fill: none;
  stroke: currentColor;
  stroke-width: 2.75;
}
.an-widget__connection-status[data-na-tooltip]::after {
  content: attr(data-na-tooltip);
  position: absolute;
  z-index: 2;
  top: calc(100% + 0.375rem);
  right: 0;
  width: max-content;
  max-width: 14rem;
  padding: 0.375rem 0.5rem;
  border-radius: 0.375rem;
  background: var(--an-ink);
  color: #fff;
  font-size: var(--an-font-size-sm);
  font-weight: var(--an-font-weight-body);
  line-height: 1.35;
  text-align: left;
  box-shadow: 0 4px 12px rgb(0 0 0 / 0.15);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s ease;
}
.an-widget__connection-status:hover::after,
.an-widget__connection-status:focus-visible::after {
  opacity: 1;
}
.an-widget__error { margin: 0.75rem 0 0; color: var(--an-error); }
.an-widget__actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--an-space-sm);
  flex: 1;
  min-width: 0;
  margin-top: 0;
}
.an-widget__btn {
  appearance: none;
  border-radius: calc(var(--an-widget-radius) * 0.75);
  padding: 0.625rem 1.25rem;
  font-family: var(--an-font-family);
  font-size: var(--an-font-size);
  font-weight: var(--an-font-weight-emphasis);
  letter-spacing: var(--an-letter-spacing);
  line-height: var(--an-line-height);
  cursor: pointer;
  box-shadow: var(--an-btn-shadow);
}
.an-widget__btn:disabled { cursor: not-allowed; opacity: 0.5; }
.an-widget__btn--primary {
  border: none;
  background: var(--an-btn-primary-bg);
  color: var(--an-btn-primary-text);
}
.an-widget__btn--primary:hover:not(:disabled) { background: var(--an-btn-primary-hover); }
.an-widget__btn--secondary {
  border: 1px solid var(--an-btn-secondary-border);
  background: var(--an-btn-secondary-bg);
  color: var(--an-btn-secondary-text);
}
.an-widget__btn--secondary:hover:not(:disabled) { background: var(--an-btn-secondary-hover); }
.an-widget__hint {
  margin: 0.5rem 0 0;
  font-size: var(--an-font-size-sm);
  font-weight: var(--an-font-weight-body);
  color: var(--an-hint);
}
.an-widget__attribution {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.25rem 0.75rem;
  margin-top: 0.875rem;
  font-family: var(--an-font-family);
  font-size: 0.6875rem;
  font-weight: var(--an-font-weight-body);
  line-height: 1.3;
  color: var(--an-hint);
  opacity: 0.85;
}
.an-widget__attribution-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.3125rem;
}
.an-widget__attribution-logo {
  width: 0.875rem;
  height: 0.875rem;
  flex-shrink: 0;
  fill: currentColor;
}
.an-widget__attribution-legal {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
}
.an-widget__attribution a.an-widget__attribution-link[href] {
  color: inherit;
  text-decoration: none;
}
.an-widget__attribution a.an-widget__attribution-link[href]:hover,
.an-widget__attribution a.an-widget__attribution-link[href]:focus-visible {
  color: var(--an-ink);
  text-decoration: underline;
}
.an-widget__sync {
  margin-top: var(--an-gap);
  border-radius: calc(var(--an-widget-radius) * 0.75);
  padding: var(--an-space-md) var(--an-space-md);
}
.an-widget__sync--syncing {
  border: 1px solid var(--an-sync-syncing-border);
  background: var(--an-sync-syncing-bg);
  color: var(--an-sync-syncing-text);
}
.an-widget__sync--synced {
  border: 1px solid var(--an-sync-synced-border);
  background: var(--an-sync-synced-bg);
  color: var(--an-sync-synced-text);
}
.an-widget__sync--queued {
  border: 1px solid var(--an-sync-queued-border);
  background: var(--an-sync-queued-bg);
  color: var(--an-sync-queued-text);
}
.an-widget__sync--failed {
  border: 1px solid var(--an-sync-failed-border);
  background: var(--an-sync-failed-bg);
  color: var(--an-sync-failed-text);
}
.an-widget__sync-title {
  margin: 0 0 0.5rem;
  font-family: var(--an-font-family-title);
  font-size: var(--an-font-size-title);
  font-weight: var(--an-font-weight-emphasis);
}
.an-widget__sync-title:last-child { margin-bottom: 0; }
.an-widget__sync-actions { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.625rem; }
.an-widget__retry {
  appearance: none;
  border: 1px solid var(--an-retry-border);
  border-radius: 0.375rem;
  background: var(--an-widget-bg);
  color: var(--an-retry-text);
  cursor: pointer;
  font-family: var(--an-font-family);
  font-size: var(--an-font-size);
  font-weight: var(--an-font-weight-emphasis);
  padding: 0.375rem 0.75rem;
}
.an-widget__retry:hover:not(:disabled) { background: var(--an-retry-hover-bg); }
.an-widget__retry:disabled { cursor: not-allowed; opacity: 0.6; }
.an-widget__details { margin-top: 0.625rem; }
.an-widget__details-summary {
  cursor: pointer;
  font-size: var(--an-font-size);
  font-weight: var(--an-font-weight-emphasis);
  list-style: none;
}
.an-widget__details-summary::-webkit-details-marker { display: none; }
.an-widget__error-message {
  margin: 0.5rem 0 0;
  padding: 0.5rem 0.625rem;
  border-radius: 0.375rem;
  background: var(--an-error-message-bg);
  font-family: var(--an-font-family-mono);
  font-size: var(--an-font-size-sm);
  font-weight: var(--an-font-weight-body);
  line-height: var(--an-line-height);
  white-space: pre-wrap;
  word-break: break-word;
}
@keyframes an-widget-shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
.an-widget__ghost-header {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
}
.an-widget__ghost-copy {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.an-widget__ghost-header .an-widget__ghost-pill {
  width: 8rem;
  height: 1.375rem;
  border-radius: 9999px;
}
.an-widget__ghost-line,
.an-widget__ghost-pill,
.an-widget__ghost-btn {
  border-radius: 0.375rem;
  background: linear-gradient(
    90deg,
    var(--an-ghost-base) 0%,
    var(--an-ghost-shine) 50%,
    var(--an-ghost-base) 100%
  );
  background-size: 200% 100%;
  animation: an-widget-shimmer 1.4s ease-in-out infinite;
}
.an-widget__ghost-line { height: 0.75rem; }
.an-widget__ghost-line--title { width: 9rem; max-width: 55%; }
.an-widget__ghost-line--subtitle { width: 14rem; max-width: 85%; height: 0.625rem; }
.an-widget__ghost-pill {
  width: 5.5rem;
  height: 1.375rem;
  border-radius: 9999px;
}
.an-widget__ghost-icon {
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 9999px;
}
.an-widget__ghost-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 0.875rem;
}
.an-widget__ghost-btn {
  width: 7.5rem;
  height: 2.375rem;
  border-radius: calc(var(--an-widget-radius) * 0.75);
}
.an-widget__ghost-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.an-simulation-host, .an-network-activity-host { display: block; }
.an-dev-widget.an-widget { gap: 0; background: rgb(255 255 255 / 0.9); }
.an-dev-widget__toggle {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  border: none;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.an-dev-widget__toggle:focus-visible {
  outline: 2px solid var(--an-btn-primary-bg);
  outline-offset: 2px;
  border-radius: 0.375rem;
}
.an-dev-widget__toggle-copy { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; min-width: 0; }
.an-dev-widget__title {
  margin: 0;
  font-family: var(--an-font-family-title);
  font-size: var(--an-font-size-title);
  font-weight: var(--an-font-weight-emphasis);
  line-height: 1.3;
}
.an-dev-widget__badge {
  display: inline-flex;
  align-items: center;
  border-radius: 9999px;
  padding: 0.125rem 0.5rem;
  font-size: var(--an-font-size-sm);
  font-weight: var(--an-font-weight-emphasis);
  letter-spacing: 0.02em;
  text-transform: uppercase;
}
.an-dev-widget__badge--amber { background: var(--an-sync-queued-bg); color: var(--an-sync-queued-text); }
.an-dev-widget__badge--sky { background: var(--an-sync-syncing-bg); color: var(--an-sync-syncing-text); }
.an-dev-widget__count {
  border-radius: 9999px;
  background: var(--an-badge-muted-bg);
  color: var(--an-ink);
  padding: 0.125rem 0.5rem;
  font-size: var(--an-font-size-sm);
  font-weight: var(--an-font-weight-emphasis);
}
.an-dev-widget__chevron {
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
  fill: var(--an-btn-primary-bg);
  transition: fill 0.16s ease;
  transform: rotate(0deg);
  transform-origin: center;
}
.an-dev-widget--collapsed > .an-dev-widget__header .an-dev-widget__chevron {
  animation: an-dev-widget-chevron-collapse 0.16s ease both;
}
.an-dev-widget:not(.an-dev-widget--collapsed) > .an-dev-widget__header .an-dev-widget__chevron {
  animation: an-dev-widget-chevron-expand 0.16s ease both;
}
@keyframes an-dev-widget-chevron-collapse {
  from { transform: rotate(180deg); }
  to { transform: rotate(0deg); }
}
@keyframes an-dev-widget-chevron-expand {
  from { transform: rotate(0deg); }
  to { transform: rotate(180deg); }
}
.an-dev-widget__body { display: flex; flex-direction: column; gap: 0.75rem; margin-top: 0.75rem; }
.an-dev-widget__subtitle { margin: 0; color: var(--an-muted); font-size: var(--an-font-size-sm); line-height: var(--an-line-height); }
.an-simulation__actions { display: flex; flex-direction: column; gap: 0.75rem; }
.an-simulation__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2rem;
  padding: 0.375rem 0.75rem;
  border: 1px solid var(--an-btn-secondary-border);
  border-radius: 0.5rem;
  background: var(--an-btn-secondary-bg);
  color: var(--an-btn-secondary-text);
  font: inherit;
  font-size: var(--an-font-size-sm);
  font-weight: var(--an-font-weight-emphasis);
  line-height: 1.2;
  cursor: pointer;
  box-shadow: var(--an-btn-shadow);
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}
.an-simulation__btn:hover:not(:disabled) { background: var(--an-btn-secondary-hover); }
.an-simulation__btn:focus-visible {
  outline: 2px solid var(--an-btn-primary-bg);
  outline-offset: 2px;
}
.an-simulation__btn:disabled { opacity: 0.45; cursor: not-allowed; }
.an-simulation__group {
  padding: 0.75rem;
  border: 1px solid var(--an-widget-border);
  border-radius: calc(var(--an-widget-radius) * 0.75);
  background: var(--an-badge-muted-bg);
}
.an-simulation__grid { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem; }
.an-simulation__btn--scenario { min-height: 2rem; padding: 0.375rem 0.75rem; }
.an-simulation__hint { margin: 0.75rem 0 0; color: var(--an-muted); font-size: var(--an-font-size-sm); }
.an-simulation__legend {
  margin: 0;
  font-size: var(--an-font-size-sm);
  font-weight: var(--an-font-weight-emphasis);
  color: var(--an-ink);
}
.an-simulation__status {
  margin: 0.75rem 0 0;
  padding: 0.625rem 0.75rem;
  border-radius: calc(var(--an-widget-radius) * 0.75);
  font-size: var(--an-font-size-sm);
  line-height: var(--an-line-height);
}
.an-simulation__status--loading {
  background: var(--an-sync-syncing-bg);
  color: var(--an-sync-syncing-text);
  border: 1px solid var(--an-sync-syncing-border);
}
.an-simulation__status--ok {
  background: var(--an-sync-queued-bg);
  color: var(--an-sync-queued-text);
  border: 1px solid var(--an-sync-queued-border);
}
.an-simulation__status--error {
  background: var(--an-sync-failed-bg);
  color: var(--an-sync-failed-text);
  border: 1px solid var(--an-sync-failed-border);
}
.an-simulation-events__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
.an-simulation-events__title {
  margin: 0;
  font-size: var(--an-font-size-sm);
  font-weight: var(--an-font-weight-emphasis);
  color: var(--an-text);
}
.an-simulation-events__clear {
  padding: 0.25rem 0.625rem;
  border: 1px solid var(--an-btn-secondary-border);
  border-radius: 0.375rem;
  background: var(--an-btn-secondary-bg);
  color: var(--an-btn-secondary-text);
  font: inherit;
  font-size: var(--an-font-size-sm);
  font-weight: var(--an-font-weight-emphasis);
  cursor: pointer;
}
.an-simulation-events__clear:hover { background: var(--an-btn-secondary-hover); }
.an-simulation-events {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 14rem;
  overflow: auto;
  padding: 0.75rem;
  border: 1px solid var(--an-border);
  border-radius: calc(var(--an-widget-radius) * 0.75);
  background: rgb(15 23 42 / 0.03);
}
.an-simulation-events__empty {
  margin: 0;
  color: var(--an-muted);
  font-size: var(--an-font-size-sm);
}
.an-simulation-events__item {
  padding-bottom: 0.5rem;
  border-bottom: 1px solid rgb(148 163 184 / 0.25);
}
.an-simulation-events__item:last-child {
  padding-bottom: 0;
  border-bottom: none;
}
.an-simulation-events__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.35rem 0.6rem;
}
.an-simulation-events__phase {
  display: inline-flex;
  padding: 0.1rem 0.45rem;
  border-radius: 999px;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.an-simulation-events__phase--armed { background: #dbeafe; color: #1d4ed8; }
.an-simulation-events__phase--applied { background: #dcfce7; color: #15803d; }
.an-simulation-events__phase--consumed { background: #fef3c7; color: #b45309; }
.an-simulation-events__phase--triggered { background: #fee2e2; color: #b91c1c; }
.an-simulation-events__phase--failed { background: #fecaca; color: #991b1b; }
.an-simulation-events__scenario { font-weight: var(--an-font-weight-emphasis); color: var(--an-text); }
.an-simulation-events__context,
.an-simulation-events__status,
.an-simulation-events__time {
  color: var(--an-muted);
  font-size: 0.75rem;
}
.an-simulation-events__message,
.an-simulation-events__hint {
  margin: 0.35rem 0 0;
  color: var(--an-muted);
  font-size: var(--an-font-size-sm);
  line-height: var(--an-line-height);
}
.an-network-activity__toolbar { display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: flex-start; }
.an-network-activity .an-dev-widget__body {
  max-height: min(42rem, 70vh);
  overflow-y: auto;
  padding-right: 0.25rem;
}
.an-network-activity__clear,
.an-network-activity__sort {
  padding: 0.25rem 0.625rem;
  border: 1px solid var(--an-btn-secondary-border);
  border-radius: 0.375rem;
  background: var(--an-btn-secondary-bg);
  color: var(--an-btn-secondary-text);
  font: inherit;
  font-size: var(--an-font-size-sm);
  font-weight: var(--an-font-weight-emphasis);
  cursor: pointer;
}
.an-network-activity__clear:hover,
.an-network-activity__sort:hover { background: var(--an-btn-secondary-hover); }
.an-network-console {
  margin: 0;
  padding: 0.5rem 0.625rem;
  border-radius: calc(var(--an-widget-radius) * 0.75);
  background: #0f172a;
  color: #e2e8f0;
  font-family: var(--an-font-family-mono);
  font-size: 0.75rem;
  line-height: 1.5;
  max-height: 28rem;
  overflow: auto;
  box-shadow: inset 0 0 0 1px rgb(148 163 184 / 0.15);
}
.an-network-console__empty { margin: 0; color: #94a3b8; }
.an-network-console__exchange { padding: 0.45rem 0; border-bottom: 1px solid rgb(148 163 184 / 0.2); }
.an-network-console__exchange:last-child { border-bottom: none; }
.an-network-console__exchange--summary {
  margin-bottom: 0.5rem;
  padding: 0.75rem;
  border: 1px solid rgb(148 163 184 / 0.18);
  border-radius: 0.5rem;
  background: rgb(15 23 42 / 0.52);
}
.an-network-console__exchange--summary:last-child {
  margin-bottom: 0;
  border-bottom: 1px solid rgb(148 163 184 / 0.18);
}
.an-network-console__exchange--summary .an-network-console__exchange-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0;
  padding: 0.125rem 0.125rem 0;
  cursor: pointer;
  list-style: none;
}
.an-network-console__summary-details > summary::-webkit-details-marker {
  display: none;
}
.an-network-console__summary-details[open] > .an-network-console__exchange-head {
  margin-bottom: 0.75rem;
}
.an-network-console__summary-chevron {
  flex: 0 0 auto;
  width: 0.75rem;
  height: 0.75rem;
  margin-top: 0.35rem;
  color: #94a3b8;
  transform: rotate(0deg);
  transform-origin: center;
  transition: transform 0.16s ease, color 0.16s ease;
}
.an-network-console__summary-details[open] > .an-network-console__exchange-head .an-network-console__summary-chevron {
  transform: rotate(180deg);
}
.an-network-console__exchange--summary .an-network-console__exchange-head:hover .an-network-console__summary-chevron {
  color: #e2e8f0;
}
.an-network-console__exchange--nested {
  margin-left: calc(var(--an-network-depth, 1) * 0.75rem);
  padding-left: 0.75rem;
  border-left: 2px solid rgb(56 189 248 / 0.35);
}
.an-network-console__exchange-head { margin-bottom: 0.35rem; }
.an-network-console__meta { display: flex; flex: 1 1 auto; flex-wrap: wrap; align-items: baseline; gap: 0.25rem 0.5rem; }
.an-network-console__label { color: #38bdf8; font-weight: 700; }
.an-network-console__method {
  border-radius: 999px;
  padding: 0 0.35rem;
  font-weight: 700;
}
.an-network-console__method--get { color: #dbeafe; background: rgb(37 99 235 / 0.32); }
.an-network-console__method--post { color: #dcfce7; background: rgb(22 163 74 / 0.32); }
.an-network-console__method--put { color: #fef3c7; background: rgb(217 119 6 / 0.34); }
.an-network-console__method--patch { color: #f3e8ff; background: rgb(147 51 234 / 0.34); }
.an-network-console__method--delete { color: #fee2e2; background: rgb(220 38 38 / 0.34); }
.an-network-console__method--head,
.an-network-console__method--options { color: #ccfbf1; background: rgb(13 148 136 / 0.32); }
.an-network-console__method--other { color: #e2e8f0; background: rgb(100 116 139 / 0.34); }
.an-network-console__endpoint { color: #f8fafc; word-break: break-all; }
.an-network-console__verb { color: #f8fafc; word-break: break-all; }
.an-network-console__status { font-weight: 700; }
.an-network-console__status--ok { color: #4ade80; }
.an-network-console__status--warn { color: #fbbf24; }
.an-network-console__status--error { color: #f87171; }
.an-network-console__timestamp { color: #94a3b8; }
.an-network-console__timing { color: #94a3b8; }
.an-network-console__details,
.an-network-console-modal__close {
  flex: 0 0 auto;
  padding: 0.125rem 0.5rem;
  border: 1px solid rgb(148 163 184 / 0.45);
  border-radius: 0.375rem;
  background: rgb(30 41 59 / 0.85);
  color: #f8fafc;
  font: inherit;
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
}
.an-network-console__exchange--summary .an-network-console__details {
  display: none;
}
.an-network-console__summary-details[open] > .an-network-console__exchange-head .an-network-console__details {
  display: inline-flex;
}
.an-network-console__details:hover,
.an-network-console-modal__close:hover {
  background: rgb(51 65 85 / 0.95);
}
.an-network-console__summary-body {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
}
.an-network-console__exchange--summary .an-network-console__block {
  padding: 0.5rem;
  border: 1px solid rgb(148 163 184 / 0.12);
  border-radius: 0.4375rem;
  background: rgb(2 6 23 / 0.28);
}
.an-network-console__exchange-body { display: flex; flex-direction: column; gap: 0.5rem; }
.an-network-console__children { margin-top: 0.5rem; display: flex; flex-direction: column; gap: 0.25rem; }
.an-network-console__block-title {
  margin: 0 0 0.15rem;
  color: #94a3b8;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.an-network-console__pre {
  margin: 0;
  padding: 0.375rem 0.5rem;
  border-radius: 0.375rem;
  background: rgb(15 23 42 / 0.65);
  white-space: pre;
  word-break: normal;
  overflow-x: auto;
}
.an-network-console__pre--request { color: #cbd5e1; }
.an-network-console__pre--response { color: #bbf7d0; }
.an-network-console__pre--error { color: #fecaca; }
.an-network-console__tree {
  overflow-x: auto;
  color: #bbf7d0;
}
.an-network-console__tree-table {
  width: max-content;
  min-width: 100%;
  border-collapse: collapse;
  table-layout: auto;
}
.an-network-console__tree-key,
.an-network-console__tree-value,
.an-network-console__tree-empty {
  padding: 0.125rem 0.25rem;
  border-top: 1px solid rgb(148 163 184 / 0.12);
  vertical-align: top;
}
.an-network-console__tree-key {
  color: #93c5fd;
  font-weight: 700;
  text-align: left;
  white-space: nowrap;
}
.an-network-console__tree-value {
  color: #bbf7d0;
  white-space: nowrap;
}
.an-network-console__tree-empty,
.an-network-console__tree-primitive {
  color: #cbd5e1;
}
.an-network-console__tree-details {
  margin: 0;
}
.an-network-console__tree-summary {
  color: #fef08a;
  cursor: pointer;
  user-select: none;
}
.an-network-console__tree-details .an-network-console__tree-table {
  margin-top: 0.125rem;
  margin-left: 0.5rem;
  min-width: calc(100% - 0.5rem);
}
.an-network-console-modal {
  position: fixed;
  inset: 0;
  z-index: 2147483647;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgb(15 23 42 / 0.72);
}
.an-network-console-modal__dialog {
  width: min(56rem, 100%);
  max-height: min(42rem, calc(100vh - 2rem));
  display: flex;
  flex-direction: column;
  border-radius: var(--an-widget-radius);
  background: #020617;
  box-shadow: 0 1.5rem 4rem rgb(15 23 42 / 0.45);
  overflow: hidden;
}
.an-network-console-modal__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid rgb(148 163 184 / 0.2);
}
.an-network-console-modal__title {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-family: var(--an-font-family-mono);
  font-size: 0.75rem;
}
.an-network-console--modal {
  border-radius: 0;
  max-height: none;
  flex: 1 1 auto;
}

.an-dev-tools-launcher-root {
  position: fixed;
  z-index: 99998;
  font-family: var(--an-font-family);
}
.an-dev-tools-launcher__trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 9999px;
  border: 1px solid rgb(255 255 255 / 0.14);
  background: #171717;
  color: #fff;
  box-shadow: 0 4px 14px rgb(0 0 0 / 0.18);
}
.an-dev-tools-launcher__logo {
  width: 1.35rem;
  height: 1.35rem;
  display: block;
  fill: currentColor;
}
.an-dev-tools-launcher__trigger:hover {
  background: #262626;
}
.an-dev-tools-launcher__trigger:focus-visible {
  outline: 2px solid #38bdf8;
  outline-offset: 2px;
}
.an-dev-tools-launcher__menu {
  position: absolute;
  left: 0;
  bottom: calc(100% + 0.5rem);
  min-width: 13.75rem;
  overflow: hidden;
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  background: #fff;
  box-shadow: 0 10px 38px rgb(15 23 42 / 0.14);
}
.an-dev-tools-launcher__menu-item,
.an-dev-tools-launcher__menu-static {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  padding: 0.625rem 0.75rem;
  border: 0;
  background: transparent;
  color: #111827;
  font-size: 0.875rem;
  text-align: left;
}
.an-dev-tools-launcher__menu-item {
  cursor: pointer;
}
.an-dev-tools-launcher__menu-item:hover {
  background: #f3f4f6;
}
.an-dev-tools-launcher__menu-label {
  font-weight: 500;
}
.an-dev-tools-launcher__menu-value {
  color: #6b7280;
  font-size: 0.8125rem;
}
.an-dev-tools-launcher__menu-divider {
  height: 1px;
  background: #e5e7eb;
}
.an-dev-tools-launcher__modal {
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: rgb(15 23 42 / 0.42);
}
.an-dev-tools-launcher__modal[hidden] {
  display: none;
}
.an-dev-tools-launcher__modal-dialog {
  display: flex;
  flex-direction: column;
  width: min(60rem, 100%);
  max-height: min(85vh, 56rem);
  overflow: hidden;
  border: 1px solid #e5e7eb;
  border-radius: 1rem;
  background: #fff;
  box-shadow: 0 24px 64px rgb(15 23 42 / 0.22);
}
.an-dev-tools-launcher__modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid #e5e7eb;
}
.an-dev-tools-launcher__modal-title {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 700;
  color: #111827;
}
.an-dev-tools-launcher__modal-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border: 0;
  border-radius: 0.5rem;
  background: transparent;
  color: #6b7280;
  cursor: pointer;
}
.an-dev-tools-launcher__modal-close:hover {
  background: #f3f4f6;
  color: #111827;
}
.an-dev-tools-launcher__modal-body {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem 1.25rem 1.25rem;
  overflow: auto;
}
.an-dev-tools-launcher__panel-title {
  margin: 0 0 0.75rem;
  font-size: 0.875rem;
  font-weight: 700;
  color: #111827;
}
.an-dev-tools-modal-panel .an-dev-widget__header,
.an-dev-tools-modal-panel .an-dev-widget__toggle {
  display: none;
}
.an-dev-tools-modal-panel .an-dev-widget__body {
  display: flex !important;
  margin-top: 0;
}
.an-dev-tools-modal-panel .an-dev-widget--collapsed .an-dev-widget__body {
  display: flex !important;
}
`.trim();
const STYLE_ID = "anemone-widget-styles";
export function injectWidgetStyles() {
    if (typeof document === "undefined")
        return;
    if (document.getElementById(STYLE_ID))
        return;
    const el = document.createElement("style");
    el.id = STYLE_ID;
    el.textContent = WIDGET_CSS;
    document.head.appendChild(el);
}
//# sourceMappingURL=widget-styles.js.map