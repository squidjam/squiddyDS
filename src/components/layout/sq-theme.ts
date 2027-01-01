import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * Squiddy Theme Provider — applies named theme overrides to all descendant components.
 *
 * Place this component anywhere in the DOM to override the default look and feel.
 * The `sq-theme` attribute accepts a theme name (e.g. "blue", "red", "cyan", "rainbow") that applies a set
 * of CSS custom property overrides to all children.
 *
 * Can be combined with `sq-mode="dark"` or `sq-mode="light"` for explicit color modes.
 * Nested themes inherit their nearest ancestor's mode unless they set their own `sq-mode`.
 *
 * Available themes: blue, red, lime, cyan, green, gold, pink, fuchsia, magenta, rainbow, sq-theme
 *
 * Modifiers (composable with any theme):
 *
 * - `sq-shape`: Controls corner roundedness. Values: `round` (default), `soft`, `square`.
 * - `sq-shadow`: Controls shadow depth. Values: `flat`, `normal` (default), `deep`.
 *
 * Presets (bundled modifier packs — one shortcut for a complete look):
 *
 * - `sq-preset="vaporwave"`: Pink→purple→cyan gradient backgrounds, square corners, deep shadows.
 * - `sq-preset="sunset"`: Orange→pink gradient backgrounds, soft corners, deep shadows.
 * - `sq-preset="ocean"`: Blue→teal gradient backgrounds, soft corners, deep shadows.
 *
 * Presets override any `sq-theme` value. Explicit modifiers always override both themes and presets.
 *
 * @example
 *   <sq-theme sq-theme="blue">
 *     <!-- All components inside will use the blue theme overrides -->
 *   </sq-theme>
 *
 * @example
 *   <sq-theme sq-theme="red" sq-mode="dark">
 *     <!-- Red theme with dark mode -->
 *   </sq-theme>
 *
 * @example
 *   <sq-theme sq-theme="cyan" sq-shape="square" sq-shadow="deep">
 *     <!-- Cyan theme with square corners and deep shadows -->
 *   </sq-theme>
 *
 * @example
 *   <sq-theme sq-preset="vaporwave">
 *     <!-- Vaporwave preset: gradient + square + deep -->
 *   </sq-theme>
 *
 * @example
 *   <sq-theme sq-preset="vaporwave" sq-mode="dark">
 *     <!-- Vaporwave preset in dark mode -->
 *   </sq-theme>
 */
@customElement('sq-theme')
export class SqTheme extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }

    .theme-wrapper {
      --sq-bg-gradient: none;
      background: var(--sq-bg-gradient);
    }

    /* ======================================================================
       THEME: blue — border-radius=0
       ====================================================================== */
    :host([sq-theme="blue"]) .theme-wrapper {
      --sq-radius-none: 0px;
      --sq-radius-sm: 0px;
      --sq-radius-md: 0px;
      --sq-radius-lg: 0px;
      --sq-radius-xl: 0px;
      --sq-radius-full: 0px;
    }

    /* ======================================================================
       THEME: red — based on Hair Red #EE2E31
       Accessible variations: darker for text (#B82426), lighter for backgrounds
       ====================================================================== */
    :host([sq-theme="red"]) .theme-wrapper {
      /* ---- Backgrounds ---- */
      --sq-bg-default: #FFF5F5;
      --sq-bg-surface: #FFFFFF;
      --sq-bg-elevated: #FFFFFF;
      --sq-bg-inverse: #B82426;
      --sq-bg-overlay: rgba(184, 36, 38, 0.4);
      --sq-bg-subtle: #FED7D7;
      --sq-bg-header: #FED7D7;

      /* ---- Foreground / Text ---- */
      --sq-fg-default: #1A1A1A;
      --sq-fg-muted: #B82426;
      --sq-fg-inverse: #FFFFFF;
      --sq-fg-link: #B82426;
      --sq-fg-link-hover: #EE2E31;

      /* ---- Borders ---- */
      --sq-border-default: #EE2E31;
      --sq-border-subtle: rgba(238, 46, 49, 0.2);
      --sq-border-focus: #EE2E31;

      /* ---- Accent Colors ---- */
      --sq-accent-primary: #EE2E31;
      --sq-accent-primary-hover: #D42629;
      --sq-accent-primary-active: #B82426;
      --sq-accent-primary-light: rgba(238, 46, 49, 0.1);
      --sq-accent-primary-light-hover: rgba(238, 46, 49, 0.18);
    }

    /* Red — Dark Mode */
    :host([sq-theme="red"][sq-mode="dark"]) .theme-wrapper,
    :host([sq-theme="red"][data-effective-mode="dark"]) .theme-wrapper,
    :host([sq-theme="red"]) .theme-wrapper[sq-mode="dark"] {
      --sq-bg-default: #1A0F0F;
      --sq-bg-surface: #2D1B1B;
      --sq-bg-elevated: #3D2828;
      --sq-bg-inverse: #FFB4B4;
      --sq-bg-overlay: rgba(26, 15, 15, 0.7);
      --sq-bg-subtle: #3D2828;
      --sq-bg-header: #2D1B1B;

      --sq-fg-default: #FFB4B4;
      --sq-fg-muted: #FF8A8A;
      --sq-fg-inverse: #1A0F0F;
      --sq-fg-link: #FFB4B4;
      --sq-fg-link-hover: #EE2E31;

      --sq-border-default: rgba(238, 46, 49, 0.3);
      --sq-border-subtle: rgba(238, 46, 49, 0.12);
      --sq-border-focus: #EE2E31;

      --sq-accent-primary: #EE2E31;
      --sq-accent-primary-hover: #D42629;
      --sq-accent-primary-active: #B82426;
      --sq-accent-primary-light: rgba(238, 46, 49, 0.15);
      --sq-accent-primary-light-hover: rgba(238, 46, 49, 0.25);

      --sq-shadow-sm: 0px 1px 2px 0px rgba(0, 0, 0, 0.4);
      --sq-shadow-md: 0px 8px 20px 0px rgba(0, 0, 0, 0.5);
      --sq-shadow-lg: 0px 16px 40px 0px rgba(0, 0, 0, 0.6);
    }

    /* ======================================================================
       THEME: lime — based on Lime Jacket #A8E400
       Accessible variations: darker for text (#7A9F00), lighter for backgrounds
       ====================================================================== */
    :host([sq-theme="lime"]) .theme-wrapper {
      --sq-bg-default: #F7FFF0;
      --sq-bg-surface: #FFFFFF;
      --sq-bg-elevated: #FFFFFF;
      --sq-bg-inverse: #7A9F00;
      --sq-bg-overlay: rgba(122, 159, 0, 0.4);
      --sq-bg-subtle: #E3F4C4;
      --sq-bg-header: #E3F4C4;

      --sq-fg-default: #1A1A1A;
      --sq-fg-muted: #7A9F00;
      --sq-fg-inverse: #FFFFFF;
      --sq-fg-link: #7A9F00;
      --sq-fg-link-hover: #A8E400;

      --sq-border-default: #A8E400;
      --sq-border-subtle: rgba(168, 228, 0, 0.2);
      --sq-border-focus: #A8E400;

      --sq-accent-primary: #A8E400;
      --sq-accent-primary-hover: #96CC00;
      --sq-accent-primary-active: #7A9F00;
      --sq-accent-primary-light: rgba(168, 228, 0, 0.1);
      --sq-accent-primary-light-hover: rgba(168, 228, 0, 0.18);
    }

    /* Lime — Dark Mode */
    :host([sq-theme="lime"][sq-mode="dark"]) .theme-wrapper,
    :host([sq-theme="lime"][data-effective-mode="dark"]) .theme-wrapper,
    :host([sq-theme="lime"]) .theme-wrapper[sq-mode="dark"] {
      --sq-bg-default: #0F1A0A;
      --sq-bg-surface: #1B2D14;
      --sq-bg-elevated: #283D1E;
      --sq-bg-inverse: #C4F48A;
      --sq-bg-overlay: rgba(15, 26, 10, 0.7);
      --sq-bg-subtle: #283D1E;
      --sq-bg-header: #1B2D14;

      --sq-fg-default: #C4F48A;
      --sq-fg-muted: #7A9F00;
      --sq-fg-inverse: #0F1A0A;
      --sq-fg-link: #C4F48A;
      --sq-fg-link-hover: #A8E400;

      --sq-border-default: rgba(168, 228, 0, 0.3);
      --sq-border-subtle: rgba(168, 228, 0, 0.12);
      --sq-border-focus: #A8E400;

      --sq-accent-primary: #A8E400;
      --sq-accent-primary-hover: #96CC00;
      --sq-accent-primary-active: #7A9F00;
      --sq-accent-primary-light: rgba(168, 228, 0, 0.15);
      --sq-accent-primary-light-hover: rgba(168, 228, 0, 0.25);

      --sq-shadow-sm: 0px 1px 2px 0px rgba(0, 0, 0, 0.4);
      --sq-shadow-md: 0px 8px 20px 0px rgba(0, 0, 0, 0.5);
      --sq-shadow-lg: 0px 16px 40px 0px rgba(0, 0, 0, 0.6);
    }

    /* ======================================================================
       THEME: cyan — based on Cyan #00B4D8
       Darkened for 4.5:1 WCAG AA contrast on white backgrounds.
       Accessible variations: darker for text (#0077B6), lighter for backgrounds
       ====================================================================== */
    :host([sq-theme="cyan"]) .theme-wrapper {
      --sq-bg-default: #F0FAFF;
      --sq-bg-surface: #FFFFFF;
      --sq-bg-elevated: #FFFFFF;
      --sq-bg-inverse: #0077B6;
      --sq-bg-overlay: rgba(0, 119, 182, 0.4);
      --sq-bg-subtle: #C4E6FF;
      --sq-bg-header: #C4E6FF;

      --sq-fg-default: #1A1A1A;
      --sq-fg-muted: #0077B6;
      --sq-fg-inverse: #FFFFFF;
      --sq-fg-link: #0077B6;
      --sq-fg-link-hover: #0096C7;

      --sq-border-default: #00B4D8;
      --sq-border-subtle: rgba(0, 180, 216, 0.2);
      --sq-border-focus: #00B4D8;

      --sq-accent-primary: #0096C7;
      --sq-accent-primary-hover: #0077B6;
      --sq-accent-primary-active: #005F8A;
      --sq-accent-primary-light: rgba(0, 150, 199, 0.1);
      --sq-accent-primary-light-hover: rgba(0, 150, 199, 0.18);
    }

    /* Cyan — Dark Mode */
    :host([sq-theme="cyan"][sq-mode="dark"]) .theme-wrapper,
    :host([sq-theme="cyan"][data-effective-mode="dark"]) .theme-wrapper,
    :host([sq-theme="cyan"]) .theme-wrapper[sq-mode="dark"] {
      --sq-bg-default: #0A1520;
      --sq-bg-surface: #142838;
      --sq-bg-elevated: #1E3A50;
      --sq-bg-inverse: #90E0EF;
      --sq-bg-overlay: rgba(10, 21, 32, 0.7);
      --sq-bg-subtle: #1E3A50;
      --sq-bg-header: #142838;

      --sq-fg-default: #90E0EF;
      --sq-fg-muted: #00B4D8;
      --sq-fg-inverse: #0A1520;
      --sq-fg-link: #90E0EF;
      --sq-fg-link-hover: #00B4D8;

      --sq-border-default: rgba(0, 180, 216, 0.3);
      --sq-border-subtle: rgba(0, 180, 216, 0.12);
      --sq-border-focus: #00B4D8;

      --sq-accent-primary: #00B4D8;
      --sq-accent-primary-hover: #0096C7;
      --sq-accent-primary-active: #0077B6;
      --sq-accent-primary-light: rgba(0, 180, 216, 0.15);
      --sq-accent-primary-light-hover: rgba(0, 180, 216, 0.25);

      --sq-shadow-sm: 0px 1px 2px 0px rgba(0, 0, 0, 0.4);
      --sq-shadow-md: 0px 8px 20px 0px rgba(0, 0, 0, 0.5);
      --sq-shadow-lg: 0px 16px 40px 0px rgba(0, 0, 0, 0.6);
    }

    /* ======================================================================
       THEME: green — based on Star Green #32CD32
       Accessible variations: darker for text (#269F26), lighter for backgrounds
       ====================================================================== */
    :host([sq-theme="green"]) .theme-wrapper {
      --sq-bg-default: #F0FFF0;
      --sq-bg-surface: #FFFFFF;
      --sq-bg-elevated: #FFFFFF;
      --sq-bg-inverse: #269F26;
      --sq-bg-overlay: rgba(38, 159, 38, 0.4);
      --sq-bg-subtle: #C4F4C4;
      --sq-bg-header: #C4F4C4;

      --sq-fg-default: #1A1A1A;
      --sq-fg-muted: #269F26;
      --sq-fg-inverse: #FFFFFF;
      --sq-fg-link: #269F26;
      --sq-fg-link-hover: #32CD32;

      --sq-border-default: #32CD32;
      --sq-border-subtle: rgba(50, 205, 50, 0.2);
      --sq-border-focus: #32CD32;

      --sq-accent-primary: #32CD32;
      --sq-accent-primary-hover: #2DB82D;
      --sq-accent-primary-active: #269F26;
      --sq-accent-primary-light: rgba(50, 205, 50, 0.1);
      --sq-accent-primary-light-hover: rgba(50, 205, 50, 0.18);
    }

    /* Green — Dark Mode */
    :host([sq-theme="green"][sq-mode="dark"]) .theme-wrapper,
    :host([sq-theme="green"][data-effective-mode="dark"]) .theme-wrapper,
    :host([sq-theme="green"]) .theme-wrapper[sq-mode="dark"] {
      --sq-bg-default: #0A1A0A;
      --sq-bg-surface: #142D14;
      --sq-bg-elevated: #1E3D1E;
      --sq-bg-inverse: #8AFF8A;
      --sq-bg-overlay: rgba(10, 26, 10, 0.7);
      --sq-bg-subtle: #1E3D1E;
      --sq-bg-header: #142D14;

      --sq-fg-default: #8AFF8A;
      --sq-fg-muted: #269F26;
      --sq-fg-inverse: #0A1A0A;
      --sq-fg-link: #8AFF8A;
      --sq-fg-link-hover: #32CD32;

      --sq-border-default: rgba(50, 205, 50, 0.3);
      --sq-border-subtle: rgba(50, 205, 50, 0.12);
      --sq-border-focus: #32CD32;

      --sq-accent-primary: #32CD32;
      --sq-accent-primary-hover: #2DB82D;
      --sq-accent-primary-active: #269F26;
      --sq-accent-primary-light: rgba(50, 205, 50, 0.15);
      --sq-accent-primary-light-hover: rgba(50, 205, 50, 0.25);

      --sq-shadow-sm: 0px 1px 2px 0px rgba(0, 0, 0, 0.4);
      --sq-shadow-md: 0px 8px 20px 0px rgba(0, 0, 0, 0.5);
      --sq-shadow-lg: 0px 16px 40px 0px rgba(0, 0, 0, 0.6);
    }

    /* ======================================================================
       THEME: gold — based on Gold Accessory #FFD700
       Accessible variations: darker for text (#B89600), lighter for backgrounds
       ====================================================================== */
    :host([sq-theme="gold"]) .theme-wrapper {
      --sq-bg-default: #FFFEF0;
      --sq-bg-surface: #FFFFFF;
      --sq-bg-elevated: #FFFFFF;
      --sq-bg-inverse: #B89600;
      --sq-bg-overlay: rgba(184, 150, 0, 0.4);
      --sq-bg-subtle: #FFF4C4;
      --sq-bg-header: #FFF4C4;

      --sq-fg-default: #1A1A1A;
      --sq-fg-muted: #B89600;
      --sq-fg-inverse: #FFFFFF;
      --sq-fg-link: #B89600;
      --sq-fg-link-hover: #FFD700;

      --sq-border-default: #FFD700;
      --sq-border-subtle: rgba(255, 215, 0, 0.2);
      --sq-border-focus: #FFD700;

      --sq-accent-primary: #B89600;
      --sq-accent-primary-hover: #9A7800;
      --sq-accent-primary-active: #7D5D00;
      --sq-accent-primary-light: rgba(184, 150, 0, 0.1);
      --sq-accent-primary-light-hover: rgba(184, 150, 0, 0.18);
      --sq-accent-text: #7D5D00;
    }

    /* Gold — Dark Mode */
    :host([sq-theme="gold"][sq-mode="dark"]) .theme-wrapper,
    :host([sq-theme="gold"][data-effective-mode="dark"]) .theme-wrapper,
    :host([sq-theme="gold"]) .theme-wrapper[sq-mode="dark"] {
      --sq-bg-default: #1A1A0A;
      --sq-bg-surface: #2D2D14;
      --sq-bg-elevated: #3D3D1E;
      --sq-bg-inverse: #FFE88A;
      --sq-bg-overlay: rgba(26, 26, 10, 0.7);
      --sq-bg-subtle: #3D3D1E;
      --sq-bg-header: #2D2D14;

      --sq-fg-default: #FFE88A;
      --sq-fg-muted: #B89600;
      --sq-fg-inverse: #1A1A0A;
      --sq-fg-link: #FFE88A;
      --sq-fg-link-hover: #FFD700;

      --sq-border-default: rgba(255, 215, 0, 0.3);
      --sq-border-subtle: rgba(255, 215, 0, 0.12);
      --sq-border-focus: #FFD700;

      --sq-accent-primary: #FFD700;
      --sq-accent-primary-hover: #E6C000;
      --sq-accent-primary-active: #B89600;
      --sq-accent-primary-light: rgba(255, 215, 0, 0.15);
      --sq-accent-primary-light-hover: rgba(255, 215, 0, 0.25);

      --sq-shadow-sm: 0px 1px 2px 0px rgba(0, 0, 0, 0.4);
      --sq-shadow-md: 0px 8px 20px 0px rgba(0, 0, 0, 0.5);
      --sq-shadow-lg: 0px 16px 40px 0px rgba(0, 0, 0, 0.6);
    }

    /* ======================================================================
       THEME: pink — based on Heart Pink #FF69B4
       Accessible variation: darker for text (#A12663), lighter for backgrounds
       ====================================================================== */
    :host([sq-theme="pink"]) .theme-wrapper {
      --sq-bg-default: #FFF0F7;
      --sq-bg-surface: #FFFFFF;
      --sq-bg-elevated: #FFFFFF;
      --sq-bg-inverse: #A12663;
      --sq-bg-overlay: rgba(204, 84, 144, 0.4);
      --sq-bg-subtle: #F4C4E0;
      --sq-bg-header: #F4C4E0;

      --sq-fg-default: #1A1A1A;
      --sq-fg-muted: #A12663;
      --sq-fg-inverse: #FFFFFF;
      --sq-fg-link: #A12663;
      --sq-fg-link-hover: #8E1F58;

      --sq-border-default: #A12663;
      --sq-border-subtle: rgba(255, 105, 180, 0.2);
      --sq-border-focus: #A12663;

      --sq-accent-primary: #A12663;
      --sq-accent-primary-hover: #8E1F58;
      --sq-accent-primary-active: #751445;
      --sq-accent-primary-light: rgba(255, 105, 180, 0.1);
      --sq-accent-primary-light-hover: rgba(255, 105, 180, 0.18);
    }

    /* Pink — Dark Mode */
    :host([sq-theme="pink"][sq-mode="dark"]) .theme-wrapper,
    :host([sq-theme="pink"][data-effective-mode="dark"]) .theme-wrapper,
    :host([sq-theme="pink"]) .theme-wrapper[sq-mode="dark"] {
      --sq-bg-default: #1A0F18;
      --sq-bg-surface: #2D1B26;
      --sq-bg-elevated: #3D2834;
      --sq-bg-inverse: #FFB4DC;
      --sq-bg-overlay: rgba(26, 15, 24, 0.7);
      --sq-bg-subtle: #3D2834;
      --sq-bg-header: #2D1B26;

      --sq-fg-default: #FFB4DC;
      --sq-fg-muted: #CC5490;
      --sq-fg-inverse: #1A0F18;
      --sq-fg-link: #FFB4DC;
      --sq-fg-link-hover: #FF69B4;

      --sq-border-default: rgba(255, 105, 180, 0.3);
      --sq-border-subtle: rgba(255, 105, 180, 0.12);
      --sq-border-focus: #FF69B4;

      --sq-accent-primary: #FF69B4;
      --sq-accent-primary-hover: #E65FA2;
      --sq-accent-primary-active: #CC5490;
      --sq-accent-primary-light: rgba(255, 105, 180, 0.15);
      --sq-accent-primary-light-hover: rgba(255, 105, 180, 0.25);

      --sq-shadow-sm: 0px 1px 2px 0px rgba(0, 0, 0, 0.4);
      --sq-shadow-md: 0px 8px 20px 0px rgba(0, 0, 0, 0.5);
      --sq-shadow-lg: 0px 16px 40px 0px rgba(0, 0, 0, 0.6);
    }

    /* ======================================================================
       THEME: fuchsia — based on Fuchsia Top #E318A9
       Accessible variations: darker for text (#B01286), lighter for backgrounds
       ====================================================================== */
    :host([sq-theme="fuchsia"]) .theme-wrapper {
      --sq-bg-default: #FFF0FA;
      --sq-bg-surface: #FFFFFF;
      --sq-bg-elevated: #FFFFFF;
      --sq-bg-inverse: #B01286;
      --sq-bg-overlay: rgba(176, 18, 134, 0.4);
      --sq-bg-subtle: #F4C4EA;
      --sq-bg-header: #F4C4EA;

      --sq-fg-default: #1A1A1A;
      --sq-fg-muted: #B01286;
      --sq-fg-inverse: #FFFFFF;
      --sq-fg-link: #B01286;
      --sq-fg-link-hover: #E318A9;

      --sq-border-default: #E318A9;
      --sq-border-subtle: rgba(227, 24, 169, 0.2);
      --sq-border-focus: #E318A9;

      --sq-accent-primary: #E318A9;
      --sq-accent-primary-hover: #C91596;
      --sq-accent-primary-active: #B01286;
      --sq-accent-primary-light: rgba(227, 24, 169, 0.1);
      --sq-accent-primary-light-hover: rgba(227, 24, 169, 0.18);
    }

    /* Fuchsia — Dark Mode */
    :host([sq-theme="fuchsia"][sq-mode="dark"]) .theme-wrapper,
    :host([sq-theme="fuchsia"][data-effective-mode="dark"]) .theme-wrapper,
    :host([sq-theme="fuchsia"]) .theme-wrapper[sq-mode="dark"] {
      --sq-bg-default: #1A0A18;
      --sq-bg-surface: #2D1428;
      --sq-bg-elevated: #3D1E34;
      --sq-bg-inverse: #FFB4F0;
      --sq-bg-overlay: rgba(26, 10, 24, 0.7);
      --sq-bg-subtle: #3D1E34;
      --sq-bg-header: #2D1428;

      --sq-fg-default: #FFB4F0;
      --sq-fg-muted: #B01286;
      --sq-fg-inverse: #1A0A18;
      --sq-fg-link: #FFB4F0;
      --sq-fg-link-hover: #E318A9;

      --sq-border-default: rgba(227, 24, 169, 0.3);
      --sq-border-subtle: rgba(227, 24, 169, 0.12);
      --sq-border-focus: #E318A9;

      --sq-accent-primary: #E318A9;
      --sq-accent-primary-hover: #C91596;
      --sq-accent-primary-active: #B01286;
      --sq-accent-primary-light: rgba(227, 24, 169, 0.15);
      --sq-accent-primary-light-hover: rgba(227, 24, 169, 0.25);

      --sq-shadow-sm: 0px 1px 2px 0px rgba(0, 0, 0, 0.4);
      --sq-shadow-md: 0px 8px 20px 0px rgba(0, 0, 0, 0.5);
      --sq-shadow-lg: 0px 16px 40px 0px rgba(0, 0, 0, 0.6);
    }

    /* ======================================================================
       THEME: magenta — based on Eye Magenta #C71585
       Accessible variations: darker for text (#9F106A), lighter for backgrounds
       ====================================================================== */
    :host([sq-theme="magenta"]) .theme-wrapper {
      --sq-bg-default: #FFF0F6;
      --sq-bg-surface: #FFFFFF;
      --sq-bg-elevated: #FFFFFF;
      --sq-bg-inverse: #9F106A;
      --sq-bg-overlay: rgba(159, 16, 106, 0.4);
      --sq-bg-subtle: #F0C4DE;
      --sq-bg-header: #F0C4DE;

      --sq-fg-default: #1A1A1A;
      --sq-fg-muted: #9F106A;
      --sq-fg-inverse: #FFFFFF;
      --sq-fg-link: #9F106A;
      --sq-fg-link-hover: #C71585;

      --sq-border-default: #C71585;
      --sq-border-subtle: rgba(199, 21, 133, 0.2);
      --sq-border-focus: #C71585;

      --sq-accent-primary: #C71585;
      --sq-accent-primary-hover: #B01276;
      --sq-accent-primary-active: #9F106A;
      --sq-accent-primary-light: rgba(199, 21, 133, 0.1);
      --sq-accent-primary-light-hover: rgba(199, 21, 133, 0.18);
    }

    /* Magenta — Dark Mode */
    :host([sq-theme="magenta"][sq-mode="dark"]) .theme-wrapper,
    :host([sq-theme="magenta"][data-effective-mode="dark"]) .theme-wrapper,
    :host([sq-theme="magenta"]) .theme-wrapper[sq-mode="dark"] {
      --sq-bg-default: #1A0A16;
      --sq-bg-surface: #2D1424;
      --sq-bg-elevated: #3D1E30;
      --sq-bg-inverse: #FFB4E0;
      --sq-bg-overlay: rgba(26, 10, 22, 0.7);
      --sq-bg-subtle: #3D1E30;
      --sq-bg-header: #2D1424;

      --sq-fg-default: #FFB4E0;
      --sq-fg-muted: #9F106A;
      --sq-fg-inverse: #1A0A16;
      --sq-fg-link: #FFB4E0;
      --sq-fg-link-hover: #C71585;

      --sq-border-default: rgba(199, 21, 133, 0.3);
      --sq-border-subtle: rgba(199, 21, 133, 0.12);
      --sq-border-focus: #C71585;

      --sq-accent-primary: #C71585;
      --sq-accent-primary-hover: #B01276;
      --sq-accent-primary-active: #9F106A;
      --sq-accent-primary-light: rgba(199, 21, 133, 0.15);
      --sq-accent-primary-light-hover: rgba(199, 21, 133, 0.25);

      --sq-shadow-sm: 0px 1px 2px 0px rgba(0, 0, 0, 0.4);
      --sq-shadow-md: 0px 8px 20px 0px rgba(0, 0, 0, 0.5);
      --sq-shadow-lg: 0px 16px 40px 0px rgba(0, 0, 0, 0.6);
    }

    /* ======================================================================
       THEME: rainbow — global color cycle
       Each child element gets a different accent color via nth-child cycling
       through the palette: red, lime, cyan, green, gold, pink, fuchsia, magenta
       ====================================================================== */
    :host([sq-theme="rainbow"]) .theme-wrapper > * {
      /* Default to red for elements not matched by nth-child */
      --sq-accent-primary: #EE2E31;
      --sq-accent-primary-hover: #D42629;
      --sq-accent-primary-active: #B82426;
      --sq-accent-primary-light: rgba(238, 46, 49, 0.1);
      --sq-accent-primary-light-hover: rgba(238, 46, 49, 0.18);
      --sq-border-default: #EE2E31;
      --sq-border-subtle: rgba(238, 46, 49, 0.2);
      --sq-border-focus: #EE2E31;
      --sq-fg-link: #B82426;
      --sq-fg-link-hover: #EE2E31;
      --sq-fg-muted: #B82426;
      --sq-bg-inverse: #B82426;
      --sq-bg-overlay: rgba(184, 36, 38, 0.4);
    }

    /* Rainbow cycle — 8 colors */
    :host([sq-theme="rainbow"]) .theme-wrapper > *:nth-child(8n+1) {
      --sq-accent-primary: #EE2E31;
      --sq-accent-primary-hover: #D42629;
      --sq-accent-primary-active: #B82426;
      --sq-accent-primary-light: rgba(238, 46, 49, 0.1);
      --sq-accent-primary-light-hover: rgba(238, 46, 49, 0.18);
      --sq-border-default: #EE2E31;
      --sq-border-subtle: rgba(238, 46, 49, 0.2);
      --sq-border-focus: #EE2E31;
      --sq-fg-link: #B82426;
      --sq-fg-link-hover: #EE2E31;
      --sq-fg-muted: #B82426;
      --sq-bg-inverse: #B82426;
      --sq-bg-overlay: rgba(184, 36, 38, 0.4);
    }

    :host([sq-theme="rainbow"]) .theme-wrapper > *:nth-child(8n+2) {
      --sq-accent-primary: #A8E400;
      --sq-accent-primary-hover: #96CC00;
      --sq-accent-primary-active: #7A9F00;
      --sq-accent-primary-light: rgba(168, 228, 0, 0.1);
      --sq-accent-primary-light-hover: rgba(168, 228, 0, 0.18);
      --sq-border-default: #A8E400;
      --sq-border-subtle: rgba(168, 228, 0, 0.2);
      --sq-border-focus: #A8E400;
      --sq-fg-link: #7A9F00;
      --sq-fg-link-hover: #A8E400;
      --sq-fg-muted: #7A9F00;
      --sq-bg-inverse: #7A9F00;
      --sq-bg-overlay: rgba(122, 159, 0, 0.4);
    }

    :host([sq-theme="rainbow"]) .theme-wrapper > *:nth-child(8n+3) {
      --sq-accent-primary: #00FFDB;
      --sq-accent-primary-hover: #00E6C6;
      --sq-accent-primary-active: #00B89A;
      --sq-accent-primary-light: rgba(0, 255, 219, 0.1);
      --sq-accent-primary-light-hover: rgba(0, 255, 219, 0.18);
      --sq-border-default: #00FFDB;
      --sq-border-subtle: rgba(0, 255, 219, 0.2);
      --sq-border-focus: #00FFDB;
      --sq-fg-link: #00B89A;
      --sq-fg-link-hover: #00FFDB;
      --sq-fg-muted: #00B89A;
      --sq-bg-inverse: #00B89A;
      --sq-bg-overlay: rgba(0, 184, 154, 0.4);
    }

    :host([sq-theme="rainbow"]) .theme-wrapper > *:nth-child(8n+4) {
      --sq-accent-primary: #32CD32;
      --sq-accent-primary-hover: #2DB82D;
      --sq-accent-primary-active: #269F26;
      --sq-accent-primary-light: rgba(50, 205, 50, 0.1);
      --sq-accent-primary-light-hover: rgba(50, 205, 50, 0.18);
      --sq-border-default: #32CD32;
      --sq-border-subtle: rgba(50, 205, 50, 0.2);
      --sq-border-focus: #32CD32;
      --sq-fg-link: #269F26;
      --sq-fg-link-hover: #32CD32;
      --sq-fg-muted: #269F26;
      --sq-bg-inverse: #269F26;
      --sq-bg-overlay: rgba(38, 159, 38, 0.4);
    }

    :host([sq-theme="rainbow"]) .theme-wrapper > *:nth-child(8n+5) {
      --sq-accent-primary: #FFD700;
      --sq-accent-primary-hover: #E6C000;
      --sq-accent-primary-active: #B89600;
      --sq-accent-primary-light: rgba(255, 215, 0, 0.1);
      --sq-accent-primary-light-hover: rgba(255, 215, 0, 0.18);
      --sq-border-default: #FFD700;
      --sq-border-subtle: rgba(255, 215, 0, 0.2);
      --sq-border-focus: #FFD700;
      --sq-fg-link: #B89600;
      --sq-fg-link-hover: #FFD700;
      --sq-fg-muted: #B89600;
      --sq-bg-inverse: #B89600;
      --sq-bg-overlay: rgba(184, 150, 0, 0.4);
    }

    :host([sq-theme="rainbow"]) .theme-wrapper > *:nth-child(8n+6) {
      --sq-accent-primary: #FF69B4;
      --sq-accent-primary-hover: #E65FA2;
      --sq-accent-primary-active: #CC5490;
      --sq-accent-primary-light: rgba(255, 105, 180, 0.1);
      --sq-accent-primary-light-hover: rgba(255, 105, 180, 0.18);
      --sq-border-default: #FF69B4;
      --sq-border-subtle: rgba(255, 105, 180, 0.2);
      --sq-border-focus: #FF69B4;
      --sq-fg-link: #CC5490;
      --sq-fg-link-hover: #FF69B4;
      --sq-fg-muted: #CC5490;
      --sq-bg-inverse: #CC5490;
      --sq-bg-overlay: rgba(204, 84, 144, 0.4);
    }

    :host([sq-theme="rainbow"]) .theme-wrapper > *:nth-child(8n+7) {
      --sq-accent-primary: #E318A9;
      --sq-accent-primary-hover: #C91596;
      --sq-accent-primary-active: #B01286;
      --sq-accent-primary-light: rgba(227, 24, 169, 0.1);
      --sq-accent-primary-light-hover: rgba(227, 24, 169, 0.18);
      --sq-border-default: #E318A9;
      --sq-border-subtle: rgba(227, 24, 169, 0.2);
      --sq-border-focus: #E318A9;
      --sq-fg-link: #B01286;
      --sq-fg-link-hover: #E318A9;
      --sq-fg-muted: #B01286;
      --sq-bg-inverse: #B01286;
      --sq-bg-overlay: rgba(176, 18, 134, 0.4);
    }

    :host([sq-theme="rainbow"]) .theme-wrapper > *:nth-child(8n) {
      --sq-accent-primary: #C71585;
      --sq-accent-primary-hover: #B01276;
      --sq-accent-primary-active: #9F106A;
      --sq-accent-primary-light: rgba(199, 21, 133, 0.1);
      --sq-accent-primary-light-hover: rgba(199, 21, 133, 0.18);
      --sq-border-default: #C71585;
      --sq-border-subtle: rgba(199, 21, 133, 0.2);
      --sq-border-focus: #C71585;
      --sq-fg-link: #9F106A;
      --sq-fg-link-hover: #C71585;
      --sq-fg-muted: #9F106A;
      --sq-bg-inverse: #9F106A;
      --sq-bg-overlay: rgba(159, 16, 106, 0.4);
    }

    /* Rainbow — Dark Mode overrides for color cycling */
    :host([sq-theme="rainbow"][sq-mode="dark"]) .theme-wrapper > *,
    :host([sq-theme="rainbow"][data-effective-mode="dark"]) .theme-wrapper > *,
    :host([sq-theme="rainbow"]) .theme-wrapper[sq-mode="dark"] > * {
      --sq-bg-default: #1A1A2E;
      --sq-bg-surface: #16213E;
      --sq-bg-elevated: #0F3460;
      --sq-fg-default: #E8E8E8;
      --sq-fg-inverse: #1A1A2E;
      --sq-shadow-sm: 0px 1px 2px 0px rgba(0, 0, 0, 0.4);
      --sq-shadow-md: 0px 8px 20px 0px rgba(0, 0, 0, 0.5);
      --sq-shadow-lg: 0px 16px 40px 0px rgba(0, 0, 0, 0.6);
    }

    :host([sq-theme="rainbow"][sq-mode="dark"]) .theme-wrapper > *:nth-child(8n+1),
    :host([sq-theme="rainbow"][data-effective-mode="dark"]) .theme-wrapper > *:nth-child(8n+1),
    :host([sq-theme="rainbow"]) .theme-wrapper[sq-mode="dark"] > *:nth-child(8n+1) {
      --sq-bg-default: #1A0F0F;
      --sq-bg-surface: #2D1B1B;
      --sq-bg-elevated: #3D2828;
      --sq-fg-default: #FFB4B4;
      --sq-fg-link: #FFB4B4;
      --sq-fg-link-hover: #EE2E31;
      --sq-fg-inverse: #1A0F0F;
    }

    :host([sq-theme="rainbow"][sq-mode="dark"]) .theme-wrapper > *:nth-child(8n+2),
    :host([sq-theme="rainbow"][data-effective-mode="dark"]) .theme-wrapper > *:nth-child(8n+2),
    :host([sq-theme="rainbow"]) .theme-wrapper[sq-mode="dark"] > *:nth-child(8n+2) {
      --sq-bg-default: #0F1A0A;
      --sq-bg-surface: #1B2D14;
      --sq-bg-elevated: #283D1E;
      --sq-fg-default: #C4F48A;
      --sq-fg-link: #C4F48A;
      --sq-fg-link-hover: #A8E400;
      --sq-fg-inverse: #0F1A0A;
    }

    :host([sq-theme="rainbow"][sq-mode="dark"]) .theme-wrapper > *:nth-child(8n+3),
    :host([sq-theme="rainbow"][data-effective-mode="dark"]) .theme-wrapper > *:nth-child(8n+3),
    :host([sq-theme="rainbow"]) .theme-wrapper[sq-mode="dark"] > *:nth-child(8n+3) {
      --sq-bg-default: #0A1520;
      --sq-bg-surface: #142838;
      --sq-bg-elevated: #1E3A50;
      --sq-fg-default: #90E0EF;
      --sq-fg-link: #90E0EF;
      --sq-fg-link-hover: #00B4D8;
      --sq-fg-inverse: #0A1520;
    }

    :host([sq-theme="rainbow"][sq-mode="dark"]) .theme-wrapper > *:nth-child(8n+4),
    :host([sq-theme="rainbow"][data-effective-mode="dark"]) .theme-wrapper > *:nth-child(8n+4),
    :host([sq-theme="rainbow"]) .theme-wrapper[sq-mode="dark"] > *:nth-child(8n+4) {
      --sq-bg-default: #0A1A0A;
      --sq-bg-surface: #142D14;
      --sq-bg-elevated: #1E3D1E;
      --sq-fg-default: #8AFF8A;
      --sq-fg-link: #8AFF8A;
      --sq-fg-link-hover: #32CD32;
      --sq-fg-inverse: #0A1A0A;
    }

    :host([sq-theme="rainbow"][sq-mode="dark"]) .theme-wrapper > *:nth-child(8n+5),
    :host([sq-theme="rainbow"][data-effective-mode="dark"]) .theme-wrapper > *:nth-child(8n+5),
    :host([sq-theme="rainbow"]) .theme-wrapper[sq-mode="dark"] > *:nth-child(8n+5) {
      --sq-bg-default: #1A1A0A;
      --sq-bg-surface: #2D2D14;
      --sq-bg-elevated: #3D3D1E;
      --sq-fg-default: #FFE88A;
      --sq-fg-link: #FFE88A;
      --sq-fg-link-hover: #FFD700;
      --sq-fg-inverse: #1A1A0A;
    }

    :host([sq-theme="rainbow"][sq-mode="dark"]) .theme-wrapper > *:nth-child(8n+6),
    :host([sq-theme="rainbow"][data-effective-mode="dark"]) .theme-wrapper > *:nth-child(8n+6),
    :host([sq-theme="rainbow"]) .theme-wrapper[sq-mode="dark"] > *:nth-child(8n+6) {
      --sq-bg-default: #1A0F18;
      --sq-bg-surface: #2D1B26;
      --sq-bg-elevated: #3D2834;
      --sq-fg-default: #FFB4DC;
      --sq-fg-link: #FFB4DC;
      --sq-fg-link-hover: #FF69B4;
      --sq-fg-inverse: #1A0F18;
    }

    :host([sq-theme="rainbow"][sq-mode="dark"]) .theme-wrapper > *:nth-child(8n+7),
    :host([sq-theme="rainbow"][data-effective-mode="dark"]) .theme-wrapper > *:nth-child(8n+7),
    :host([sq-theme="rainbow"]) .theme-wrapper[sq-mode="dark"] > *:nth-child(8n+7) {
      --sq-bg-default: #1A0A18;
      --sq-bg-surface: #2D1428;
      --sq-bg-elevated: #3D1E34;
      --sq-fg-default: #FFB4F0;
      --sq-fg-link: #FFB4F0;
      --sq-fg-link-hover: #E318A9;
      --sq-fg-inverse: #1A0A18;
    }

    :host([sq-theme="rainbow"][sq-mode="dark"]) .theme-wrapper > *:nth-child(8n),
    :host([sq-theme="rainbow"][data-effective-mode="dark"]) .theme-wrapper > *:nth-child(8n),
    :host([sq-theme="rainbow"]) .theme-wrapper[sq-mode="dark"] > *:nth-child(8n) {
      --sq-bg-default: #1A0A16;
      --sq-bg-surface: #2D1424;
      --sq-bg-elevated: #3D1E30;
      --sq-fg-default: #FFB4E0;
      --sq-fg-link: #FFB4E0;
      --sq-fg-link-hover: #C71585;
      --sq-fg-inverse: #1A0A16;
    }

    /* ======================================================================
       THEME: sq-theme — the signature SQ rainbow theme
       Same as "rainbow" but accessible via sq-theme="sq-theme" attribute.
       Each child element gets a different accent color via nth-child cycling
       through the palette: red, lime, cyan, green, gold, pink, fuchsia, magenta
       ====================================================================== */
    :host([sq-theme="sq-theme"]) .theme-wrapper > * {
      --sq-accent-primary: #EE2E31;
      --sq-accent-primary-hover: #D42629;
      --sq-accent-primary-active: #B82426;
      --sq-accent-primary-light: rgba(238, 46, 49, 0.1);
      --sq-accent-primary-light-hover: rgba(238, 46, 49, 0.18);
      --sq-border-default: #EE2E31;
      --sq-border-subtle: rgba(238, 46, 49, 0.2);
      --sq-border-focus: #EE2E31;
      --sq-fg-link: #B82426;
      --sq-fg-link-hover: #EE2E31;
      --sq-fg-muted: #B82426;
      --sq-bg-inverse: #B82426;
      --sq-bg-overlay: rgba(184, 36, 38, 0.4);
    }

    :host([sq-theme="sq-theme"]) .theme-wrapper > *:nth-child(8n+1) {
      --sq-accent-primary: #EE2E31;
      --sq-accent-primary-hover: #D42629;
      --sq-accent-primary-active: #B82426;
      --sq-accent-primary-light: rgba(238, 46, 49, 0.1);
      --sq-accent-primary-light-hover: rgba(238, 46, 49, 0.18);
      --sq-border-default: #EE2E31;
      --sq-border-subtle: rgba(238, 46, 49, 0.2);
      --sq-border-focus: #EE2E31;
      --sq-fg-link: #B82426;
      --sq-fg-link-hover: #EE2E31;
      --sq-fg-muted: #B82426;
      --sq-bg-inverse: #B82426;
      --sq-bg-overlay: rgba(184, 36, 38, 0.4);
    }

    :host([sq-theme="sq-theme"]) .theme-wrapper > *:nth-child(8n+2) {
      --sq-accent-primary: #A8E400;
      --sq-accent-primary-hover: #96CC00;
      --sq-accent-primary-active: #7A9F00;
      --sq-accent-primary-light: rgba(168, 228, 0, 0.1);
      --sq-accent-primary-light-hover: rgba(168, 228, 0, 0.18);
      --sq-border-default: #A8E400;
      --sq-border-subtle: rgba(168, 228, 0, 0.2);
      --sq-border-focus: #A8E400;
      --sq-fg-link: #7A9F00;
      --sq-fg-link-hover: #A8E400;
      --sq-fg-muted: #7A9F00;
      --sq-bg-inverse: #7A9F00;
      --sq-bg-overlay: rgba(122, 159, 0, 0.4);
    }

    :host([sq-theme="sq-theme"]) .theme-wrapper > *:nth-child(8n+3) {
      --sq-accent-primary: #00FFDB;
      --sq-accent-primary-hover: #00E6C6;
      --sq-accent-primary-active: #00B89A;
      --sq-accent-primary-light: rgba(0, 255, 219, 0.1);
      --sq-accent-primary-light-hover: rgba(0, 255, 219, 0.18);
      --sq-border-default: #00FFDB;
      --sq-border-subtle: rgba(0, 255, 219, 0.2);
      --sq-border-focus: #00FFDB;
      --sq-fg-link: #00B89A;
      --sq-fg-link-hover: #00FFDB;
      --sq-fg-muted: #00B89A;
      --sq-bg-inverse: #00B89A;
      --sq-bg-overlay: rgba(0, 184, 154, 0.4);
    }

    :host([sq-theme="sq-theme"]) .theme-wrapper > *:nth-child(8n+4) {
      --sq-accent-primary: #32CD32;
      --sq-accent-primary-hover: #2DB82D;
      --sq-accent-primary-active: #269F26;
      --sq-accent-primary-light: rgba(50, 205, 50, 0.1);
      --sq-accent-primary-light-hover: rgba(50, 205, 50, 0.18);
      --sq-border-default: #32CD32;
      --sq-border-subtle: rgba(50, 205, 50, 0.2);
      --sq-border-focus: #32CD32;
      --sq-fg-link: #269F26;
      --sq-fg-link-hover: #32CD32;
      --sq-fg-muted: #269F26;
      --sq-bg-inverse: #269F26;
      --sq-bg-overlay: rgba(38, 159, 38, 0.4);
    }

    :host([sq-theme="sq-theme"]) .theme-wrapper > *:nth-child(8n+5) {
      --sq-accent-primary: #FFD700;
      --sq-accent-primary-hover: #E6C000;
      --sq-accent-primary-active: #B89600;
      --sq-accent-primary-light: rgba(255, 215, 0, 0.1);
      --sq-accent-primary-light-hover: rgba(255, 215, 0, 0.18);
      --sq-border-default: #FFD700;
      --sq-border-subtle: rgba(255, 215, 0, 0.2);
      --sq-border-focus: #FFD700;
      --sq-fg-link: #B89600;
      --sq-fg-link-hover: #FFD700;
      --sq-fg-muted: #B89600;
      --sq-bg-inverse: #B89600;
      --sq-bg-overlay: rgba(184, 150, 0, 0.4);
    }

    :host([sq-theme="sq-theme"]) .theme-wrapper > *:nth-child(8n+6) {
      --sq-accent-primary: #FF69B4;
      --sq-accent-primary-hover: #E65FA2;
      --sq-accent-primary-active: #CC5490;
      --sq-accent-primary-light: rgba(255, 105, 180, 0.1);
      --sq-accent-primary-light-hover: rgba(255, 105, 180, 0.18);
      --sq-border-default: #FF69B4;
      --sq-border-subtle: rgba(255, 105, 180, 0.2);
      --sq-border-focus: #FF69B4;
      --sq-fg-link: #CC5490;
      --sq-fg-link-hover: #FF69B4;
      --sq-fg-muted: #CC5490;
      --sq-bg-inverse: #CC5490;
      --sq-bg-overlay: rgba(204, 84, 144, 0.4);
    }

    :host([sq-theme="sq-theme"]) .theme-wrapper > *:nth-child(8n+7) {
      --sq-accent-primary: #E318A9;
      --sq-accent-primary-hover: #C91596;
      --sq-accent-primary-active: #B01286;
      --sq-accent-primary-light: rgba(227, 24, 169, 0.1);
      --sq-accent-primary-light-hover: rgba(227, 24, 169, 0.18);
      --sq-border-default: #E318A9;
      --sq-border-subtle: rgba(227, 24, 169, 0.2);
      --sq-border-focus: #E318A9;
      --sq-fg-link: #B01286;
      --sq-fg-link-hover: #E318A9;
      --sq-fg-muted: #B01286;
      --sq-bg-inverse: #B01286;
      --sq-bg-overlay: rgba(176, 18, 134, 0.4);
    }

    :host([sq-theme="sq-theme"]) .theme-wrapper > *:nth-child(8n) {
      --sq-accent-primary: #C71585;
      --sq-accent-primary-hover: #B01276;
      --sq-accent-primary-active: #9F106A;
      --sq-accent-primary-light: rgba(199, 21, 133, 0.1);
      --sq-accent-primary-light-hover: rgba(199, 21, 133, 0.18);
      --sq-border-default: #C71585;
      --sq-border-subtle: rgba(199, 21, 133, 0.2);
      --sq-border-focus: #C71585;
      --sq-fg-link: #9F106A;
      --sq-fg-link-hover: #C71585;
      --sq-fg-muted: #9F106A;
      --sq-bg-inverse: #9F106A;
      --sq-bg-overlay: rgba(159, 16, 106, 0.4);
    }

    /* sq-theme — Dark Mode overrides for rainbow cycling */
    :host([sq-theme="sq-theme"][data-effective-mode="dark"]) .theme-wrapper > *,
    :host([sq-theme="sq-theme"]) .theme-wrapper[sq-mode="dark"] > * {
      --sq-bg-default: #1A1A2E;
      --sq-bg-surface: #16213E;
      --sq-bg-elevated: #0F3460;
      --sq-fg-default: #E8E8E8;
      --sq-fg-inverse: #1A1A2E;
      --sq-shadow-sm: 0px 1px 2px 0px rgba(0, 0, 0, 0.4);
      --sq-shadow-md: 0px 8px 20px 0px rgba(0, 0, 0, 0.5);
      --sq-shadow-lg: 0px 16px 40px 0px rgba(0, 0, 0, 0.6);
    }

    :host([sq-theme="sq-theme"][data-effective-mode="dark"]) .theme-wrapper > *:nth-child(8n+1),
    :host([sq-theme="sq-theme"]) .theme-wrapper[sq-mode="dark"] > *:nth-child(8n+1) {
      --sq-bg-default: #1A0F0F;
      --sq-bg-surface: #2D1B1B;
      --sq-bg-elevated: #3D2828;
      --sq-fg-default: #FFB4B4;
      --sq-fg-link: #FFB4B4;
      --sq-fg-link-hover: #EE2E31;
      --sq-fg-inverse: #1A0F0F;
    }

    :host([sq-theme="sq-theme"][data-effective-mode="dark"]) .theme-wrapper > *:nth-child(8n+2),
    :host([sq-theme="sq-theme"]) .theme-wrapper[sq-mode="dark"] > *:nth-child(8n+2) {
      --sq-bg-default: #0F1A0A;
      --sq-bg-surface: #1B2D14;
      --sq-bg-elevated: #283D1E;
      --sq-fg-default: #C4F48A;
      --sq-fg-link: #C4F48A;
      --sq-fg-link-hover: #A8E400;
      --sq-fg-inverse: #0F1A0A;
    }

    :host([sq-theme="sq-theme"][data-effective-mode="dark"]) .theme-wrapper > *:nth-child(8n+3),
    :host([sq-theme="sq-theme"]) .theme-wrapper[sq-mode="dark"] > *:nth-child(8n+3) {
      --sq-bg-default: #0A1A18;
      --sq-bg-surface: #142D2A;
      --sq-bg-elevated: #1E3D39;
      --sq-fg-default: #8AFFE8;
      --sq-fg-link: #8AFFE8;
      --sq-fg-link-hover: #00FFDB;
      --sq-fg-inverse: #0A1A18;
    }

    :host([sq-theme="sq-theme"][data-effective-mode="dark"]) .theme-wrapper > *:nth-child(8n+4),
    :host([sq-theme="sq-theme"]) .theme-wrapper[sq-mode="dark"] > *:nth-child(8n+4) {
      --sq-bg-default: #0A1A0A;
      --sq-bg-surface: #142D14;
      --sq-bg-elevated: #1E3D1E;
      --sq-fg-default: #8AFF8A;
      --sq-fg-link: #8AFF8A;
      --sq-fg-link-hover: #32CD32;
      --sq-fg-inverse: #0A1A0A;
    }

    :host([sq-theme="sq-theme"][data-effective-mode="dark"]) .theme-wrapper > *:nth-child(8n+5),
    :host([sq-theme="sq-theme"]) .theme-wrapper[sq-mode="dark"] > *:nth-child(8n+5) {
      --sq-bg-default: #1A1A0A;
      --sq-bg-surface: #2D2D14;
      --sq-bg-elevated: #3D3D1E;
      --sq-fg-default: #FFE88A;
      --sq-fg-link: #FFE88A;
      --sq-fg-link-hover: #FFD700;
      --sq-fg-inverse: #1A1A0A;
    }

    :host([sq-theme="sq-theme"][data-effective-mode="dark"]) .theme-wrapper > *:nth-child(8n+6),
    :host([sq-theme="sq-theme"]) .theme-wrapper[sq-mode="dark"] > *:nth-child(8n+6) {
      --sq-bg-default: #1A0F18;
      --sq-bg-surface: #2D1B26;
      --sq-bg-elevated: #3D2834;
      --sq-fg-default: #FFB4DC;
      --sq-fg-link: #FFB4DC;
      --sq-fg-link-hover: #FF69B4;
      --sq-fg-inverse: #1A0F18;
    }

    :host([sq-theme="sq-theme"][data-effective-mode="dark"]) .theme-wrapper > *:nth-child(8n+7),
    :host([sq-theme="sq-theme"]) .theme-wrapper[sq-mode="dark"] > *:nth-child(8n+7) {
      --sq-bg-default: #1A0A18;
      --sq-bg-surface: #2D1428;
      --sq-bg-elevated: #3D1E34;
      --sq-fg-default: #FFB4F0;
      --sq-fg-link: #FFB4F0;
      --sq-fg-link-hover: #E318A9;
      --sq-fg-inverse: #1A0A18;
    }

    :host([sq-theme="sq-theme"][data-effective-mode="dark"]) .theme-wrapper > *:nth-child(8n),
    :host([sq-theme="sq-theme"]) .theme-wrapper[sq-mode="dark"] > *:nth-child(8n) {
      --sq-bg-default: #1A0A16;
      --sq-bg-surface: #2D1424;
      --sq-bg-elevated: #3D1E30;
      --sq-fg-default: #FFB4E0;
      --sq-fg-link: #FFB4E0;
      --sq-fg-link-hover: #C71585;
      --sq-fg-inverse: #1A0A16;
    }

    /* Nested mode fallbacks keep the nearest light/dark boundary local while
       allowing the active theme's accent tokens to continue inheriting. */
    :host([sq-mode="dark"]:not([sq-theme]):not([sq-preset])) .theme-wrapper,
    :host([data-effective-mode="dark"]:not([sq-mode="dark"]):not([sq-theme]):not([sq-preset])) .theme-wrapper,
    :host([sq-theme="blue"][data-effective-mode="dark"]:not([sq-mode="dark"]):not([sq-preset])) .theme-wrapper {
      --sq-bg-gradient: none;
      --sq-bg-default: #1A0F23;
      --sq-bg-surface: #2D1B26;
      --sq-bg-elevated: #3D2834;
      --sq-bg-inverse: #FFFDF8;
      --sq-bg-overlay: rgba(10, 10, 30, 0.8);
      --sq-bg-subtle: #3D2834;
      --sq-bg-header: #2D1B26;
      --sq-fg-default: #F8F4FF;
      --sq-fg-muted: #D3B4D8;
      --sq-fg-inverse: #FFFFFF;
      --sq-fg-link: var(--sq-accent-primary);
      --sq-fg-link-hover: var(--sq-accent-primary-hover);
      --sq-border-default: #82628B;
      --sq-border-subtle: rgba(211, 180, 216, 0.25);
      --sq-border-focus: var(--sq-accent-primary);
      --sq-color-success: #15803D;
      --sq-color-warning: #B45309;
      --sq-color-danger: #B42318;
      --sq-color-info: #2563EB;
      --sq-fg-on-semantic: #FFFFFF;
      background: var(--sq-bg-default);
    }

    :host([sq-mode="light"]:not([sq-theme]):not([sq-preset])) .theme-wrapper {
      --sq-bg-gradient: none;
      --sq-bg-default: #FCF7ED;
      --sq-bg-surface: #FFFDF8;
      --sq-bg-elevated: #FFFFFF;
      --sq-bg-inverse: #370130;
      --sq-bg-overlay: rgba(55, 1, 48, 0.4);
      --sq-bg-subtle: #E5E7EB;
      --sq-bg-header: #F3F4F6;
      --sq-fg-default: #370130;
      --sq-fg-muted: #8A3D8F;
      --sq-fg-inverse: #FFFDF8;
      --sq-fg-link: var(--sq-accent-primary);
      --sq-fg-link-hover: var(--sq-accent-primary-hover);
      --sq-border-default: #AF019A;
      --sq-border-subtle: rgba(175, 1, 154, 0.2);
      --sq-border-focus: #AF019A;
      background: var(--sq-bg-default);
    }

    /* ======================================================================
       MODIFIER: sq-shape — corner roundedness
       Values: round (default) / soft / square
       These override the radius tokens for all descendant components.
       ====================================================================== */

    /* sq-shape="soft" — slightly rounded corners */
    :host([sq-shape="soft"]) .theme-wrapper {
      --sq-radius-none: 0px;
      --sq-radius-sm: 2px;
      --sq-radius-md: 4px;
      --sq-radius-lg: 6px;
      --sq-radius-xl: 8px;
      --sq-radius-full: 9999px;
    }

    /* sq-shape="square" — completely flat corners */
    :host([sq-shape="square"]) .theme-wrapper {
      --sq-radius-none: 0px;
      --sq-radius-sm: 0px;
      --sq-radius-md: 0px;
      --sq-radius-lg: 0px;
      --sq-radius-xl: 0px;
      --sq-radius-full: 0px;
    }

    /* ======================================================================
       MODIFIER: sq-shadow — shadow depth
       Values: flat / normal (default) / deep
       These override the shadow tokens for all descendant components.
       ====================================================================== */

    /* sq-shadow="flat" — no shadows */
    :host([sq-shadow="flat"]) .theme-wrapper {
      --sq-shadow-sm: none;
      --sq-shadow-md: none;
      --sq-shadow-lg: none;
    }

    /* sq-shadow="deep" — dramatic shadows */
    :host([sq-shadow="deep"]) .theme-wrapper {
      --sq-shadow-sm: 0px 2px 8px 0px rgba(0, 0, 0, 0.15);
      --sq-shadow-md: 0px 12px 32px 0px rgba(0, 0, 0, 0.2);
      --sq-shadow-lg: 0px 24px 64px 0px rgba(0, 0, 0, 0.25);
    }

    /* Deep shadows in dark mode — more pronounced */
    :host([sq-shadow="deep"][sq-mode="dark"]) .theme-wrapper,
    :host([sq-shadow="deep"]) .theme-wrapper[sq-mode="dark"] {
      --sq-shadow-sm: 0px 2px 8px 0px rgba(0, 0, 0, 0.5);
      --sq-shadow-md: 0px 12px 32px 0px rgba(0, 0, 0, 0.6);
      --sq-shadow-lg: 0px 24px 64px 0px rgba(0, 0, 0, 0.7);
    }

    /* ======================================================================
       PRESET: vaporwave — pink→purple→cyan gradient, square, deep
       A nostalgic 80s aesthetic with neon gradients.
       ====================================================================== */
    :host([sq-preset="vaporwave"]) .theme-wrapper {
      /* Gradient backgrounds */
      --sq-bg-gradient: linear-gradient(135deg, #FF6B9D 0%, #C44DFF 50%, #00D4FF 100%);
      --sq-bg-default: #FFF8FC;
      --sq-bg-surface: #FFFFFF;
      --sq-bg-elevated: #FFFFFF;
      --sq-bg-inverse: #1A0A2E;
      --sq-bg-overlay: rgba(26, 10, 46, 0.6);
      --sq-bg-subtle: #FBE8F2;
      --sq-bg-header: #F8DFEA;

      /* Foreground */
      --sq-fg-default: #1A0A2E;
      --sq-fg-muted: #613B57;
      --sq-fg-inverse: #FFFFFF;
      --sq-fg-link: #6A0080;
      --sq-fg-link-hover: #8B174A;

      /* Borders */
      --sq-border-default: #9A557A;
      --sq-border-subtle: #E9C9D8;
      --sq-border-focus: #6A0080;

      /* Accent */
      --sq-accent-primary: #6B0085;
      --sq-accent-primary-hover: #7A174A;
      --sq-accent-primary-active: #4B0063;
      --sq-accent-primary-light: rgba(107, 0, 133, 0.1);
      --sq-accent-primary-light-hover: rgba(107, 0, 133, 0.18);
      --sq-color-success: #15803D;
      --sq-color-warning: #B45309;
      --sq-color-danger: #B42318;
      --sq-color-info: #2563EB;
      --sq-fg-on-semantic: #FFFFFF;

      /* Square corners */
      --sq-radius-none: 0px;
      --sq-radius-sm: 0px;
      --sq-radius-md: 0px;
      --sq-radius-lg: 0px;
      --sq-radius-xl: 0px;
      --sq-radius-full: 0px;

      /* Deep shadows */
      --sq-shadow-sm: 0px 2px 8px 0px rgba(196, 77, 255, 0.3);
      --sq-shadow-md: 0px 12px 32px 0px rgba(196, 77, 255, 0.4);
      --sq-shadow-lg: 0px 24px 64px 0px rgba(196, 77, 255, 0.5);
    }

    /* Vaporwave — Dark Mode */
    :host([sq-preset="vaporwave"][sq-mode="dark"]) .theme-wrapper,
    :host([sq-preset="vaporwave"][data-effective-mode="dark"]) .theme-wrapper {
      --sq-bg-gradient: linear-gradient(135deg, #2D0A3E 0%, #1A0A2E 50%, #0A1A2E 100%);
      --sq-bg-default: #1A0A2E;
      --sq-bg-surface: #2D1640;
      --sq-bg-elevated: #3B1C52;
      --sq-bg-inverse: #FF6B9D;
      --sq-bg-overlay: rgba(10, 10, 30, 0.8);
      --sq-bg-subtle: #351A46;
      --sq-bg-header: #2D1640;

      --sq-fg-default: #F6E8FB;
      --sq-fg-muted: #D9B6E9;
      --sq-fg-inverse: #FFFFFF;
      --sq-fg-link: #E9A8FF;
      --sq-fg-link-hover: #FFB4D0;

      --sq-border-default: #9C70AC;
      --sq-border-subtle: rgba(217, 182, 233, 0.25);
      --sq-border-focus: #E9A8FF;

      --sq-accent-primary: #6B0085;
      --sq-accent-primary-hover: #7A174A;
      --sq-accent-primary-active: #4B0063;
      --sq-accent-primary-light: rgba(233, 168, 255, 0.15);
      --sq-accent-primary-light-hover: rgba(233, 168, 255, 0.25);

      --sq-shadow-sm: 0px 2px 8px 0px rgba(0, 0, 0, 0.5);
      --sq-shadow-md: 0px 12px 32px 0px rgba(0, 0, 0, 0.6);
      --sq-shadow-lg: 0px 24px 64px 0px rgba(0, 0, 0, 0.7);
    }

    /* ======================================================================
       PRESET: sunset — orange→pink gradient, soft corners, deep
       A warm, inviting aesthetic with golden-hour tones.
       ====================================================================== */
    :host([sq-preset="sunset"]) .theme-wrapper {
      /* Gradient backgrounds */
      --sq-bg-gradient: linear-gradient(135deg, #FF9A56 0%, #FF6B9D 50%, #C44DFF 100%);
      --sq-bg-default: #FFF8F4;
      --sq-bg-surface: #FFFFFF;
      --sq-bg-elevated: #FFFFFF;
      --sq-bg-inverse: #2D0A1A;
      --sq-bg-overlay: rgba(45, 10, 26, 0.6);
      --sq-bg-subtle: #FCE8DE;
      --sq-bg-header: #F9E0D4;

      /* Foreground */
      --sq-fg-default: #2D0A1A;
      --sq-fg-muted: #704331;
      --sq-fg-inverse: #FFFFFF;
      --sq-fg-link: #9A3D00;
      --sq-fg-link-hover: #8F174E;

      /* Borders */
      --sq-border-default: #A95A36;
      --sq-border-subtle: #EBD0C2;
      --sq-border-focus: #9A3D00;

      /* Accent */
      --sq-accent-primary: #9A3D00;
      --sq-accent-primary-hover: #8F174E;
      --sq-accent-primary-active: #6E2F00;
      --sq-accent-primary-light: rgba(154, 61, 0, 0.1);
      --sq-accent-primary-light-hover: rgba(154, 61, 0, 0.18);
      --sq-color-success: #15803D;
      --sq-color-warning: #B45309;
      --sq-color-danger: #B42318;
      --sq-color-info: #2563EB;
      --sq-fg-on-semantic: #FFFFFF;

      /* Soft corners */
      --sq-radius-none: 0px;
      --sq-radius-sm: 2px;
      --sq-radius-md: 4px;
      --sq-radius-lg: 6px;
      --sq-radius-xl: 8px;
      --sq-radius-full: 9999px;

      /* Deep shadows */
      --sq-shadow-sm: 0px 2px 8px 0px rgba(255, 107, 157, 0.25);
      --sq-shadow-md: 0px 12px 32px 0px rgba(255, 107, 157, 0.35);
      --sq-shadow-lg: 0px 24px 64px 0px rgba(255, 107, 157, 0.45);
    }

    /* Sunset — Dark Mode */
    :host([sq-preset="sunset"][sq-mode="dark"]) .theme-wrapper,
    :host([sq-preset="sunset"][data-effective-mode="dark"]) .theme-wrapper {
      --sq-bg-gradient: linear-gradient(135deg, #2D0A1A 0%, #1A0A2E 50%, #0A0A2E 100%);
      --sq-bg-default: #2D0A1A;
      --sq-bg-surface: #45142B;
      --sq-bg-elevated: #5A1D37;
      --sq-bg-inverse: #FF9A56;
      --sq-bg-overlay: rgba(10, 10, 30, 0.8);
      --sq-bg-subtle: #521A34;
      --sq-bg-header: #45142B;

      --sq-fg-default: #FFE8D6;
      --sq-fg-muted: #F5B58D;
      --sq-fg-inverse: #FFFFFF;
      --sq-fg-link: #FFB578;
      --sq-fg-link-hover: #FF9FC3;

      --sq-border-default: #B97058;
      --sq-border-subtle: rgba(245, 181, 141, 0.25);
      --sq-border-focus: #FFB578;

      --sq-accent-primary: #9A3D00;
      --sq-accent-primary-hover: #8F174E;
      --sq-accent-primary-active: #6E2F00;
      --sq-accent-primary-light: rgba(255, 181, 120, 0.15);
      --sq-accent-primary-light-hover: rgba(255, 181, 120, 0.25);

      --sq-shadow-sm: 0px 2px 8px 0px rgba(0, 0, 0, 0.5);
      --sq-shadow-md: 0px 12px 32px 0px rgba(0, 0, 0, 0.6);
      --sq-shadow-lg: 0px 24px 64px 0px rgba(0, 0, 0, 0.7);
    }

    /* ======================================================================
       PRESET: ocean — blue→teal gradient, soft corners, deep
       A cool, calming aesthetic with deep-sea tones.
       ====================================================================== */
    :host([sq-preset="ocean"]) .theme-wrapper {
      /* Gradient backgrounds */
      --sq-bg-gradient: linear-gradient(135deg, #0077B6 0%, #00B4D8 50%, #00D4A0 100%);
      --sq-bg-default: #F3FBFF;
      --sq-bg-surface: #FFFFFF;
      --sq-bg-elevated: #FFFFFF;
      --sq-bg-inverse: #0A1A2E;
      --sq-bg-overlay: rgba(10, 26, 46, 0.6);
      --sq-bg-subtle: #E3F4F8;
      --sq-bg-header: #DDF2F8;

      /* Foreground */
      --sq-fg-default: #0A1A2E;
      --sq-fg-muted: #31556A;
      --sq-fg-inverse: #FFFFFF;
      --sq-fg-link: #006D8F;
      --sq-fg-link-hover: #005B76;

      /* Borders */
      --sq-border-default: #4B8292;
      --sq-border-subtle: #C4E0E7;
      --sq-border-focus: #006D8F;

      /* Accent */
      --sq-accent-primary: #00745C;
      --sq-accent-primary-hover: #006D8F;
      --sq-accent-primary-active: #00503D;
      --sq-accent-primary-light: rgba(0, 116, 92, 0.1);
      --sq-accent-primary-light-hover: rgba(0, 116, 92, 0.18);
      --sq-color-success: #15803D;
      --sq-color-warning: #B45309;
      --sq-color-danger: #B42318;
      --sq-color-info: #2563EB;
      --sq-fg-on-semantic: #FFFFFF;

      /* Soft corners */
      --sq-radius-none: 0px;
      --sq-radius-sm: 2px;
      --sq-radius-md: 4px;
      --sq-radius-lg: 6px;
      --sq-radius-xl: 8px;
      --sq-radius-full: 9999px;

      /* Deep shadows */
      --sq-shadow-sm: 0px 2px 8px 0px rgba(0, 119, 182, 0.25);
      --sq-shadow-md: 0px 12px 32px 0px rgba(0, 119, 182, 0.35);
      --sq-shadow-lg: 0px 24px 64px 0px rgba(0, 119, 182, 0.45);
    }

    /* Ocean — Dark Mode */
    :host([sq-preset="ocean"][sq-mode="dark"]) .theme-wrapper,
    :host([sq-preset="ocean"][data-effective-mode="dark"]) .theme-wrapper {
      --sq-bg-gradient: linear-gradient(135deg, #0A1A2E 0%, #0A2A3E 50%, #0A1A2E 100%);
      --sq-bg-default: #0A1A2E;
      --sq-bg-surface: #102E43;
      --sq-bg-elevated: #173C51;
      --sq-bg-inverse: #00D4A0;
      --sq-bg-overlay: rgba(10, 10, 30, 0.8);
      --sq-bg-subtle: #16384B;
      --sq-bg-header: #102E43;

      --sq-fg-default: #DDF7FF;
      --sq-fg-muted: #94D9EA;
      --sq-fg-inverse: #FFFFFF;
      --sq-fg-link: #90E0EF;
      --sq-fg-link-hover: #B8EEFA;

      --sq-border-default: #4A9BB0;
      --sq-border-subtle: rgba(148, 217, 234, 0.25);
      --sq-border-focus: #90E0EF;

      --sq-accent-primary: #00745C;
      --sq-accent-primary-hover: #006D8F;
      --sq-accent-primary-active: #00503D;
      --sq-accent-primary-light: rgba(144, 224, 239, 0.15);
      --sq-accent-primary-light-hover: rgba(144, 224, 239, 0.25);

      --sq-shadow-sm: 0px 2px 8px 0px rgba(0, 0, 0, 0.5);
      --sq-shadow-md: 0px 12px 32px 0px rgba(0, 0, 0, 0.6);
      --sq-shadow-lg: 0px 24px 64px 0px rgba(0, 0, 0, 0.7);
    }

    /* Explicit modifiers win over every named theme and preset, including dark variants. */
    :host([sq-shape="round"]) .theme-wrapper.theme-wrapper {
      --sq-radius-none: 0px;
      --sq-radius-sm: 4px;
      --sq-radius-md: 8px;
      --sq-radius-lg: 12px;
      --sq-radius-xl: 16px;
      --sq-radius-full: 9999px;
    }

    :host([sq-shape="soft"]) .theme-wrapper.theme-wrapper {
      --sq-radius-none: 0px;
      --sq-radius-sm: 2px;
      --sq-radius-md: 4px;
      --sq-radius-lg: 6px;
      --sq-radius-xl: 8px;
      --sq-radius-full: 9999px;
    }

    :host([sq-shape="square"]) .theme-wrapper.theme-wrapper {
      --sq-radius-none: 0px;
      --sq-radius-sm: 0px;
      --sq-radius-md: 0px;
      --sq-radius-lg: 0px;
      --sq-radius-xl: 0px;
      --sq-radius-full: 0px;
    }

    :host([sq-shadow="flat"]) .theme-wrapper.theme-wrapper {
      --sq-shadow-sm: none;
      --sq-shadow-md: none;
      --sq-shadow-lg: none;
    }

    :host([sq-shadow="normal"]) .theme-wrapper.theme-wrapper {
      --sq-shadow-sm: 0px 1px 2px 0px rgba(0, 0, 0, 0.08);
      --sq-shadow-md: 0px 8px 20px 0px rgba(0, 0, 0, 0.1);
      --sq-shadow-lg: 0px 16px 40px 0px rgba(0, 0, 0, 0.12);
    }

    :host([sq-shadow="normal"][data-effective-mode="dark"]) .theme-wrapper.theme-wrapper {
      --sq-shadow-sm: 0px 1px 2px 0px rgba(0, 0, 0, 0.4);
      --sq-shadow-md: 0px 8px 20px 0px rgba(0, 0, 0, 0.5);
      --sq-shadow-lg: 0px 16px 40px 0px rgba(0, 0, 0, 0.6);
    }

    :host([sq-shadow="deep"]) .theme-wrapper.theme-wrapper {
      --sq-shadow-sm: 0px 2px 8px 0px rgba(0, 0, 0, 0.15);
      --sq-shadow-md: 0px 12px 32px 0px rgba(0, 0, 0, 0.2);
      --sq-shadow-lg: 0px 24px 64px 0px rgba(0, 0, 0, 0.25);
    }

    :host([sq-shadow="deep"][data-effective-mode="dark"]) .theme-wrapper.theme-wrapper {
      --sq-shadow-sm: 0px 2px 8px 0px rgba(0, 0, 0, 0.5);
      --sq-shadow-md: 0px 12px 32px 0px rgba(0, 0, 0, 0.6);
      --sq-shadow-lg: 0px 24px 64px 0px rgba(0, 0, 0, 0.7);
    }
  `;

  #modeObserver: MutationObserver | undefined;

  /** The name of the theme to apply (e.g. "blue", "red", "rainbow", "sq-theme"). */
  @property({ type: String, attribute: 'sq-theme' }) sqTheme = '';

  /** Corner roundedness modifier. Values: "round" (default), "soft", "square". */
  @property({ type: String, attribute: 'sq-shape' }) sqShape = '';

  /** Shadow depth modifier. Values: "flat", "normal" (default), "deep". */
  @property({ type: String, attribute: 'sq-shadow' }) sqShadow = '';

  /** Named preset that bundles colors, shape, and shadow. Values: "vaporwave", "sunset", "ocean". */
  @property({ type: String, attribute: 'sq-preset' }) sqPreset = '';

  override connectedCallback() {
    super.connectedCallback();
    this.#syncEffectiveMode();

    this.#modeObserver = new MutationObserver(() => this.#syncEffectiveMode());
    this.#modeObserver.observe(this, { attributes: true, attributeFilter: ['sq-mode'] });
    const ancestor = this.parentElement?.closest('sq-theme');
    if (ancestor) {
      this.#modeObserver.observe(ancestor, { attributes: true, attributeFilter: ['data-effective-mode'] });
    }
  }

  override disconnectedCallback() {
    this.#modeObserver?.disconnect();
    this.#modeObserver = undefined;
    super.disconnectedCallback();
  }

  #syncEffectiveMode() {
    const explicitMode = this.getAttribute('sq-mode');
    const ancestorMode = this.parentElement?.closest('sq-theme')?.getAttribute('data-effective-mode');
    const mode = explicitMode === 'dark' || explicitMode === 'light'
      ? explicitMode
      : ancestorMode === 'dark' ? 'dark' : 'light';

    if (this.getAttribute('data-effective-mode') !== mode) {
      this.setAttribute('data-effective-mode', mode);
    }
  }

  override render() {
    return html`<div class="theme-wrapper"><slot></slot></div>`;
  }
}
