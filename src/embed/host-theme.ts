import type { WidgetPalette, WidgetSpacingPalette } from "./themes.js";

type Rgba = { r: number; g: number; b: number; a: number };

const TRANSPARENT: Rgba = { r: 0, g: 0, b: 0, a: 0 };

function clampByte(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function clamp01(n: number): number {
  return Math.max(0, Math.min(1, n));
}

function parseColor(input: string | null | undefined): Rgba | null {
  if (!input) return null;
  const value = input.trim().toLowerCase();
  if (!value || value === "transparent" || value === "none") return { ...TRANSPARENT };

  const hex = value.match(/^#([0-9a-f]{3,8})$/i);
  if (hex) {
    const raw = hex[1];
    if (raw.length === 3 || raw.length === 4) {
      const r = parseInt(raw[0] + raw[0], 16);
      const g = parseInt(raw[1] + raw[1], 16);
      const b = parseInt(raw[2] + raw[2], 16);
      const a = raw.length === 4 ? parseInt(raw[3] + raw[3], 16) / 255 : 1;
      return { r, g, b, a };
    }
    if (raw.length === 6 || raw.length === 8) {
      const r = parseInt(raw.slice(0, 2), 16);
      const g = parseInt(raw.slice(2, 4), 16);
      const b = parseInt(raw.slice(4, 6), 16);
      const a = raw.length === 8 ? parseInt(raw.slice(6, 8), 16) / 255 : 1;
      return { r, g, b, a };
    }
  }

  const rgb = value.match(
    /^rgba?\(\s*([0-9.]+)\s*[,\s]\s*([0-9.]+)\s*[,\s]\s*([0-9.]+)(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/,
  );
  if (rgb) {
    const aRaw = rgb[4];
    let a = 1;
    if (aRaw != null) {
      a = aRaw.endsWith("%") ? parseFloat(aRaw) / 100 : parseFloat(aRaw);
    }
    return {
      r: clampByte(parseFloat(rgb[1])),
      g: clampByte(parseFloat(rgb[2])),
      b: clampByte(parseFloat(rgb[3])),
      a: clamp01(a),
    };
  }

  return null;
}

function formatRgb(c: Rgba, alpha = c.a): string {
  const a = clamp01(alpha);
  if (a >= 0.999) return `rgb(${clampByte(c.r)} ${clampByte(c.g)} ${clampByte(c.b)})`;
  const rounded = Math.round(a * 1000) / 1000;
  return `rgb(${clampByte(c.r)} ${clampByte(c.g)} ${clampByte(c.b)} / ${rounded})`;
}

function luminance({ r, g, b }: Rgba): number {
  const toLinear = (channel: number) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function isLight(c: Rgba): boolean {
  return luminance(c) > 0.45;
}

function mix(a: Rgba, b: Rgba, t: number): Rgba {
  const w = clamp01(t);
  return {
    r: a.r + (b.r - a.r) * w,
    g: a.g + (b.g - a.g) * w,
    b: a.b + (b.b - a.b) * w,
    a: a.a + (b.a - a.a) * w,
  };
}

function withAlpha(c: Rgba, a: number): Rgba {
  return { ...c, a: clamp01(a) };
}

function contrastText(bg: Rgba): Rgba {
  return isLight(bg)
    ? { r: 28, g: 25, b: 23, a: 1 }
    : { r: 250, g: 250, b: 250, a: 1 };
}

function readableOn(bg: Rgba, preferred: Rgba): Rgba {
  const preferredContrast = Math.abs(luminance(preferred) - luminance(bg));
  if (preferredContrast >= 0.28 && preferred.a > 0.4) return preferred;
  return contrastText(bg);
}

function tint(base: Rgba, accent: Rgba, amount: number): Rgba {
  return mix(base, accent, amount);
}

function darken(c: Rgba, amount: number): Rgba {
  return mix(c, { r: 0, g: 0, b: 0, a: c.a }, amount);
}

function lighten(c: Rgba, amount: number): Rgba {
  return mix(c, { r: 255, g: 255, b: 255, a: c.a }, amount);
}

function parsePx(value: string | null | undefined): number | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed === "normal" || trimmed === "none") return null;
  const rem = trimmed.match(/^([0-9.]+)rem$/i);
  if (rem) return parseFloat(rem[1]) * 16;
  const px = trimmed.match(/^([0-9.]+)px$/i);
  if (px) return parseFloat(px[1]);
  const em = trimmed.match(/^([0-9.]+)em$/i);
  if (em) return parseFloat(em[1]) * 16;
  return null;
}

function formatRemFromPx(px: number, fallback: string): string {
  if (!Number.isFinite(px) || px <= 0) return fallback;
  const rem = Math.round((px / 16) * 1000) / 1000;
  return `${rem}rem`;
}

function firstOpaqueBackground(start: Element | null): Rgba {
  let node: Element | null = start;
  while (node && node instanceof Element) {
    if (node instanceof HTMLElement) {
      const bg = parseColor(getComputedStyle(node).backgroundColor);
      if (bg && bg.a >= 0.08) {
        if (bg.a >= 0.96) return { ...bg, a: 1 };
        // Composite translucent layers over white as a practical host estimate.
        return mix({ r: 255, g: 255, b: 255, a: 1 }, { ...bg, a: 1 }, bg.a);
      }
    }
    node = node.parentElement;
  }
  const bodyBg =
    typeof document !== "undefined"
      ? parseColor(getComputedStyle(document.body).backgroundColor)
      : null;
  if (bodyBg && bodyBg.a >= 0.08) {
    return bodyBg.a >= 0.96
      ? { ...bodyBg, a: 1 }
      : mix({ r: 255, g: 255, b: 255, a: 1 }, { ...bodyBg, a: 1 }, bodyBg.a);
  }
  return { r: 255, g: 255, b: 255, a: 1 };
}

const ACCENT_VAR_CANDIDATES = [
  "--color-primary",
  "--primary",
  "--primary-color",
  "--brand",
  "--brand-color",
  "--accent",
  "--accent-color",
  "--anemone-accent",
  "--theme-primary",
  "--button-primary-bg",
];

function readCssVarColor(el: Element, name: string): Rgba | null {
  const raw = getComputedStyle(el).getPropertyValue(name).trim();
  return parseColor(raw);
}

function findAccent(host: HTMLElement, ink: Rgba, bg: Rgba): Rgba {
  let node: Element | null = host;
  while (node) {
    for (const name of ACCENT_VAR_CANDIDATES) {
      const color = readCssVarColor(node, name);
      if (color && color.a >= 0.5) return { ...color, a: 1 };
    }
    node = node.parentElement;
  }

  const scope = host.parentElement ?? host;
  const probe =
    scope.querySelector<HTMLElement>("button, [type='button'], .btn, a[href]") ??
    null;
  if (probe) {
    const styles = getComputedStyle(probe);
    const tag = probe.tagName.toLowerCase();
    if (tag === "a") {
      const link = parseColor(styles.color);
      if (link && link.a >= 0.5) return { ...link, a: 1 };
    } else {
      const buttonBg = parseColor(styles.backgroundColor);
      if (buttonBg && buttonBg.a >= 0.5 && Math.abs(luminance(buttonBg) - luminance(bg)) > 0.04) {
        return { ...buttonBg, a: 1 };
      }
      const buttonColor = parseColor(styles.color);
      if (buttonColor && buttonColor.a >= 0.5) return { ...buttonColor, a: 1 };
    }
  }

  // Fall back to a readable accent derived from ink on the host background.
  if (isLight(bg)) {
    return mix(ink, { r: 13, g: 148, b: 136, a: 1 }, 0.55);
  }
  return mix(ink, { r: 56, g: 189, b: 248, a: 1 }, 0.45);
}

function sampleTypography(
  host: HTMLElement,
  fallback: WidgetPalette,
): {
  fontFamily: string;
  fontFamilyMono: string;
  fontSize: string;
  fontSizeSmall: string;
  fontSizeTitle: string;
  lineHeight: string;
  fontWeightBody: string;
  fontWeightEmphasis: string;
  letterSpacing: string;
} {
  const styles = getComputedStyle(host.parentElement ?? host);
  const fontFamily = styles.fontFamily?.trim() || fallback.fontFamily;
  const fontSizePx = parsePx(styles.fontSize) ?? 14;
  const fontSize = formatRemFromPx(fontSizePx, fallback.fontSize);
  const fontSizeSmall = formatRemFromPx(fontSizePx * 0.857, fallback.fontSizeSmall);
  const fontSizeTitle = formatRemFromPx(fontSizePx * 1.07, fallback.fontSizeTitle);

  let lineHeight = fallback.lineHeight;
  const lh = styles.lineHeight;
  if (lh && lh !== "normal") {
    const lhPx = parsePx(lh);
    if (lhPx != null && fontSizePx > 0) {
      lineHeight = String(Math.round((lhPx / fontSizePx) * 100) / 100);
    } else if (/^[0-9.]+$/.test(lh.trim())) {
      lineHeight = lh.trim();
    }
  }

  const weight = parseInt(styles.fontWeight, 10);
  const fontWeightBody = Number.isFinite(weight)
    ? String(weight)
    : fallback.fontWeightBody;
  const emphasis = Number.isFinite(weight)
    ? String(Math.min(800, Math.max(weight + 200, 600)))
    : fallback.fontWeightEmphasis;

  const letterSpacing =
    styles.letterSpacing && styles.letterSpacing !== "normal"
      ? styles.letterSpacing
      : fallback.letterSpacing;

  return {
    fontFamily,
    fontFamilyMono: fallback.fontFamilyMono,
    fontSize,
    fontSizeSmall,
    fontSizeTitle,
    lineHeight,
    fontWeightBody,
    fontWeightEmphasis: emphasis,
    letterSpacing,
  };
}

function sampleSpacing(
  host: HTMLElement,
  fallback: WidgetSpacingPalette,
): WidgetSpacingPalette {
  let node: Element | null = host.parentElement ?? host;
  let gapPx: number | null = null;
  let paddingPx: number | null = null;

  while (node && node instanceof HTMLElement && (gapPx == null || paddingPx == null)) {
    const styles = getComputedStyle(node);
    if (gapPx == null) {
      gapPx = parsePx(styles.rowGap) ?? parsePx(styles.columnGap) ?? parsePx(styles.gap);
    }
    if (paddingPx == null) {
      const pad =
        parsePx(styles.paddingTop) ??
        parsePx(styles.paddingBlockStart) ??
        parsePx(styles.padding);
      if (pad != null && pad >= 4) paddingPx = pad;
    }
    node = node.parentElement;
  }

  const baseGap = gapPx ?? paddingPx ?? 16;
  const basePadding = paddingPx ?? gapPx ?? 16;
  const unit = Math.max(4, Math.round(baseGap / 4));

  return {
    spaceXs: formatRemFromPx(unit, fallback.spaceXs),
    spaceSm: formatRemFromPx(unit * 2, fallback.spaceSm),
    spaceMd: formatRemFromPx(unit * 3, fallback.spaceMd),
    spaceLg: formatRemFromPx(Math.max(baseGap, unit * 4), fallback.spaceLg),
    spaceXl: formatRemFromPx(Math.max(baseGap * 1.25, unit * 5), fallback.spaceXl),
    gap: formatRemFromPx(baseGap, fallback.gap),
    padding: formatRemFromPx(basePadding, fallback.padding),
  };
}

function sampleRadius(host: HTMLElement, fallback: string): string {
  let node: Element | null = host.parentElement ?? host;
  while (node && node instanceof HTMLElement) {
    const radius = getComputedStyle(node).borderRadius;
    const px = parsePx(radius?.split(/\s+/)[0] ?? null);
    if (px != null && px > 0 && px < 64) {
      return formatRemFromPx(px, fallback);
    }
    node = node.parentElement;
  }
  return fallback;
}

function sampleBorder(host: HTMLElement, ink: Rgba, bg: Rgba, fallback: string): string {
  let node: Element | null = host.parentElement ?? host;
  while (node && node instanceof HTMLElement) {
    const styles = getComputedStyle(node);
    const width = parsePx(styles.borderTopWidth);
    const color = parseColor(styles.borderTopColor);
    if (width != null && width > 0 && color && color.a >= 0.2) {
      return formatRgb({ ...color, a: 1 });
    }
    node = node.parentElement;
  }
  return formatRgb(mix(bg, ink, isLight(bg) ? 0.12 : 0.28)) || fallback;
}

function sampleShadow(host: HTMLElement, fallback: string): string {
  let node: Element | null = host.parentElement ?? host;
  while (node && node instanceof HTMLElement) {
    const shadow = getComputedStyle(node).boxShadow;
    if (shadow && shadow !== "none") return shadow;
    node = node.parentElement;
  }
  return fallback;
}

/**
 * Infer a widget palette from computed styles around `host` so the embed
 * blends with the surrounding page (colors, type, spacing, radius).
 */
export function inferWidgetPaletteFromHost(
  host: HTMLElement,
  fallback: WidgetPalette,
): WidgetPalette {
  const sampleRoot = host.parentElement ?? host;
  const sampleStyles = getComputedStyle(sampleRoot);

  const bg = firstOpaqueBackground(sampleRoot);
  const inkRaw = parseColor(sampleStyles.color) ?? contrastText(bg);
  const ink = readableOn(bg, { ...inkRaw, a: 1 });
  const muted = mix(ink, bg, 0.42);
  const accent = findAccent(host, ink, bg);
  const accentText = contrastText(accent);
  const border = sampleBorder(host, ink, bg, fallback.widgetBorder);
  const borderColor = parseColor(border) ?? mix(bg, ink, 0.14);
  const radius = sampleRadius(host, fallback.widgetRadius);
  const shadow = sampleShadow(host, fallback.widgetShadow);
  const type = sampleTypography(host, fallback);
  const spacing = sampleSpacing(host, fallback);

  const surface = isLight(bg) ? lighten(bg, 0.02) : darken(bg, 0.04);
  const secondaryBg = mix(bg, ink, isLight(bg) ? 0.04 : 0.12);
  const secondaryHover = mix(bg, ink, isLight(bg) ? 0.08 : 0.18);
  const badgeMutedBg = mix(bg, ink, isLight(bg) ? 0.05 : 0.14);
  const info = isLight(bg)
    ? { r: 7, g: 89, b: 133, a: 1 }
    : { r: 147, g: 197, b: 253, a: 1 };
  const success = isLight(bg)
    ? { r: 6, g: 95, b: 70, a: 1 }
    : { r: 134, g: 239, b: 172, a: 1 };
  const danger = isLight(bg)
    ? { r: 185, g: 28, b: 28, a: 1 }
    : { r: 248, g: 113, b: 113, a: 1 };

  const syncingBg = tint(bg, { r: 59, g: 130, b: 246, a: 1 }, isLight(bg) ? 0.12 : 0.28);
  const syncedBg = tint(bg, { r: 34, g: 197, b: 94, a: 1 }, isLight(bg) ? 0.12 : 0.28);
  const queuedBg = tint(bg, { r: 245, g: 158, b: 11, a: 1 }, isLight(bg) ? 0.14 : 0.3);
  const failedBg = tint(bg, danger, isLight(bg) ? 0.1 : 0.28);

  return {
    ...type,
    fontFamilyTitle: type.fontFamily,
    ...spacing,
    widgetBg: formatRgb(withAlpha(surface, isLight(bg) ? 0.94 : 0.92)),
    widgetBorder: formatRgb(borderColor),
    widgetShadow: shadow,
    widgetRadius: radius,
    widgetBackdropBlur: "0",
    ink: formatRgb(ink),
    muted: formatRgb(muted),
    error: formatRgb(danger),
    badgeMutedBg: formatRgb(badgeMutedBg),
    badgeMutedText: formatRgb(muted),
    badgeMutedRing: formatRgb(borderColor),
    badgeInfoBg: formatRgb(tint(bg, info, isLight(bg) ? 0.14 : 0.32)),
    badgeInfoText: formatRgb(info),
    badgeSuccessBg: formatRgb(tint(bg, success, isLight(bg) ? 0.14 : 0.32)),
    badgeSuccessText: formatRgb(success),
    btnPrimaryBg: formatRgb(accent),
    btnPrimaryHover: formatRgb(isLight(accent) ? darken(accent, 0.12) : lighten(accent, 0.1)),
    btnPrimaryText: formatRgb(accentText),
    btnSecondaryBg: formatRgb(secondaryBg),
    btnSecondaryBorder: formatRgb(borderColor),
    btnSecondaryHover: formatRgb(secondaryHover),
    btnSecondaryText: formatRgb(ink),
    btnShadow: isLight(bg)
      ? `0 1px 2px ${formatRgb(withAlpha(ink, 0.08))}`
      : `0 1px 3px ${formatRgb(withAlpha({ r: 0, g: 0, b: 0, a: 1 }, 0.4))}`,
    hint: formatRgb(muted),
    syncSyncingBorder: formatRgb(tint(syncingBg, info, 0.35)),
    syncSyncingBg: formatRgb(syncingBg),
    syncSyncingText: formatRgb(info),
    syncSyncedBorder: formatRgb(tint(syncedBg, success, 0.35)),
    syncSyncedBg: formatRgb(syncedBg),
    syncSyncedText: formatRgb(success),
    syncQueuedBorder: formatRgb(tint(queuedBg, { r: 180, g: 83, b: 9, a: 1 }, 0.35)),
    syncQueuedBg: formatRgb(queuedBg),
    syncQueuedText: formatRgb(
      isLight(bg) ? { r: 120, g: 53, b: 15, a: 1 } : { r: 253, g: 230, b: 138, a: 1 },
    ),
    syncFailedBorder: formatRgb(tint(failedBg, danger, 0.35)),
    syncFailedBg: formatRgb(failedBg),
    syncFailedText: formatRgb(
      isLight(bg) ? { r: 127, g: 29, b: 29, a: 1 } : { r: 254, g: 202, b: 202, a: 1 },
    ),
    retryBorder: formatRgb(danger),
    retryText: formatRgb(danger),
    retryHoverBg: formatRgb(tint(bg, danger, isLight(bg) ? 0.1 : 0.24)),
    errorMessageBg: formatRgb(withAlpha(danger, isLight(bg) ? 0.06 : 0.14)),
    ghostBase: formatRgb(badgeMutedBg),
    ghostShine: formatRgb(borderColor),
  };
}
