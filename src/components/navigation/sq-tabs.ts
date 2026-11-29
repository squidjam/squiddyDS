import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';

let tabsInstanceCount = 0;

/**
 * Squiddy Tabs — covers: `<nav>` (tab list) + tab panels
 *
 * A horizontal tab bar with associated content panels.
 *
 * @slot - Tab items (`<sq-tab>`)
 *
 * @fires sq-change - Emitted when the active tab changes
 */
@customElement('sq-tabs')
export class SqTabs extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }

    .tabs {
      display: flex;
      gap: var(--sq-space-1);
      border-bottom: 2px solid var(--sq-border-subtle);
      padding-bottom: 0;
    }

    .tabs.pill {
      background: var(--sq-bg-subtle);
      border-bottom: none;
      border-radius: var(--sq-radius-full);
      padding: var(--sq-space-1);
    }

    .panel {
      padding: var(--sq-space-4) 0;
    }
  `;

  @property({ type: String, reflect: true }) variant: 'line' | 'pill' = 'line';
  @property({ type: String }) label = '';

  @query('.tabs') tabsContainer!: HTMLElement | null;
  @state() tabs: SqTab[] = [];
  @state() panels: SqTabPanel[] = [];

  @property({ type: Number }) activeIndex = 0;
  private readonly instanceId = `sq-tabs-${++tabsInstanceCount}`;

  updateActive() {
    const requested = Number.isFinite(this.activeIndex) ? Math.trunc(this.activeIndex) : 0;
    let index = Math.max(0, Math.min(requested, this.tabs.length - 1));
    if (!this.tabs[index] || this.tabs[index].disabled) {
      index = this.tabs.findIndex(tab => !tab.disabled);
    }
    if (this.activeIndex !== index) this.activeIndex = index;
    this.tabs.forEach((tab, i) => {
      const panel = this.panels[i];
      const tabId = tab.id || `${this.instanceId}-tab-${i}`;
      tab.tabId = tabId;
      tab.panelId = panel ? panel.id || `${this.instanceId}-panel-${i}` : '';
      if (panel) {
        panel.tabId = tabId;
        panel.panelId = tab.panelId;
        panel.syncAccessibility();
      }
      tab.active = i === index;
      tab.syncAccessibility();
    });
    this.panels.forEach((panel, i) => {
      panel.active = i === index;
    });
  }

  registerTab(tab: SqTab) {
    this.tabs = [...this.tabs, tab];
  }

  registerPanel(panel: SqTabPanel) {
    this.panels = [...this.panels, panel];
  }

  selectTab(index: number) {
    if (!this.tabs[index] || this.tabs[index].disabled || index === this.activeIndex) return;
    this.activeIndex = index;
    this.updateActive();
    this.dispatchEvent(new CustomEvent('sq-change', { detail: { index } }));
  }

  navigateTab(tab: SqTab, event: KeyboardEvent) {
    const enabled = this.tabs.filter(item => !item.disabled);
    const current = enabled.indexOf(tab);
    if (current < 0) return;
    let next: number;
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        next = (current + 1) % enabled.length;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        next = (current - 1 + enabled.length) % enabled.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = enabled.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const target = enabled[next];
    this.selectTab(this.tabs.indexOf(target));
    target.focus();
  }

  override updated(changedProperties: Map<string, unknown>) {
    super.updated(changedProperties);
    if (changedProperties.has('activeIndex') || changedProperties.has('tabs') || changedProperties.has('panels')) {
      this.updateActive();
    }
  }

  override render() {
    return html`
      <div class="tabs ${this.variant}" role="tablist" aria-label=${this.label || nothing}>
        <slot @slotchange=${this._onSlotChange}></slot>
      </div>
      <div class="panel">
        <slot name="panel" @slotchange=${this._onPanelSlotChange}></slot>
      </div>
    `;
  }

  private _onSlotChange() {
    // Re-collect tabs from the default slot (panels register themselves via connectedCallback)
    const defaultSlot = this.renderRoot.querySelector('slot:not([name])') as HTMLSlotElement | undefined;
    if (defaultSlot) {
      const assigned = defaultSlot.assignedElements() || [];
      this.tabs = assigned.filter((el): el is SqTab => el instanceof SqTab);
    }
    this.updateActive();
  }

  private _onPanelSlotChange() {
    const panelSlot = this.renderRoot.querySelector('slot[name="panel"]') as HTMLSlotElement | undefined;
    if (panelSlot) {
      this.panels = panelSlot.assignedElements().filter((el): el is SqTabPanel => el instanceof SqTabPanel);
    }
    this.updateActive();
  }
}

/**
 * Squiddy Tab — individual tab button
 *
 * @slot - Tab label
 */
@customElement('sq-tab')
export class SqTab extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }

    .tab {
      display: inline-flex;
      align-items: center;
      gap: var(--sq-space-2);
      padding: var(--sq-space-2) var(--sq-space-4);
      border: none;
      border-bottom: 2px solid transparent;
      margin-bottom: -2px;
      background: transparent;
      color: var(--sq-fg-muted);
      font-family: var(--sq-font-family);
      font-size: var(--sq-text-sm);
      font-weight: var(--sq-font-weight-medium);
      cursor: pointer;
      transition: var(--sq-transition-color);
      white-space: nowrap;
      user-select: none;
    }

    .tab:hover {
      color: var(--sq-fg-default);
    }

    :host([disabled]) .tab {
      opacity: 0.4;
      cursor: not-allowed;
      pointer-events: none;
    }

    :host([active]) .tab {
      color: var(--sq-accent-primary);
      border-bottom-color: var(--sq-accent-primary);
    }

    :host(:focus-visible) .tab {
      outline: 2px solid var(--sq-border-focus);
      outline-offset: 2px;
    }

    /* ---- Pill variant ---- */
    :host(:is(.pill-tab)) .tab {
      border-bottom: none;
      border-radius: var(--sq-radius-full);
      margin-bottom: 0;
    }

    :host(:is(.pill-tab)[active]) .tab {
      background: var(--sq-bg-surface);
      color: var(--sq-accent-primary);
      box-shadow: var(--sq-shadow-sm);
    }

    /* ---- Badge ---- */
    .badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 18px;
      height: 18px;
      padding: 0 5px;
      border-radius: var(--sq-radius-full);
      background: var(--sq-color-danger);
      color: var(--sq-fg-inverse);
      font-size: 10px;
      font-weight: var(--sq-font-weight-semibold);
      line-height: 1;
    }
  `;

  @property({ type: Boolean, reflect: true }) active = false;
  @property({ type: Boolean, reflect: true }) disabled = false;
  @property({ type: String }) label = '';
  @property({ type: Number }) badge = 0;
  @property({ type: String }) tabId = '';
  @property({ type: String }) panelId = '';

  private parent?: SqTabs;

  private handleClick() {
    const index = this.parent?.tabs.indexOf(this) ?? -1;
    if (index >= 0 && this.parent) {
      this.parent.selectTab(index);
    }
  }

  private handleKeydown = (event: KeyboardEvent) => {
    if (event.target !== this || this.disabled) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.handleClick();
    }
    this.parent?.navigateTab(this, event);
  };

  syncAccessibility() {
    this.setAttribute('role', 'tab');
    if (this.tabId && this.id !== this.tabId) this.id = this.tabId;
    this.setAttribute('aria-selected', String(this.active));
    this.setAttribute('tabindex', this.active && !this.disabled ? '0' : '-1');
    this.setAttribute('aria-disabled', String(this.disabled));
    if (this.panelId) this.setAttribute('aria-controls', this.panelId);
    else this.removeAttribute('aria-controls');
    const accessibleName = this.label || this.textContent?.trim();
    if (accessibleName) this.setAttribute('aria-label', accessibleName);
    else this.removeAttribute('aria-label');
  }

  override updated(changedProperties: Map<string, unknown>) {
    super.updated(changedProperties);
    this.syncAccessibility();
    if (changedProperties.has('disabled')) this.parent?.updateActive();
  }

  override focus(options?: FocusOptions) {
    if (!this.disabled) super.focus(options);
  }

  override connectedCallback() {
    super.connectedCallback();
    this.addEventListener('keydown', this.handleKeydown);
    this.parent = this.closest('sq-tabs') || undefined;
    this.parent?.registerTab(this);
    if (this.parent?.variant === 'pill') this.classList.add('pill-tab');
  }

  override disconnectedCallback() {
    this.removeEventListener('keydown', this.handleKeydown);
    super.disconnectedCallback();
  }

  override render() {
    return html`
      <div class="tab" role="presentation" @click=${this.handleClick}>
        <slot name="icon"></slot>
        <slot>${this.label}</slot>
        ${this.badge > 0 ? html`<span class="badge">${this.badge}</span>` : ''}
      </div>
    `;
  }
}

/**
 * Squiddy Tab Panel — content panel for a tab
 */
@customElement('sq-tab-panel')
export class SqTabPanel extends LitElement {
  static override styles = css`
    :host {
      display: none;
    }
    :host([active]) {
      display: block;
    }
  `;

  @property({ type: Boolean, reflect: true }) active = false;
  @property({ type: String }) panelId = '';
  @property({ type: String }) tabId = '';

  private parent?: SqTabs;

  override connectedCallback() {
    super.connectedCallback();
    this.parent = this.closest('sq-tabs') || undefined;
    this.parent?.registerPanel(this);
  }

  syncAccessibility() {
    this.setAttribute('role', 'tabpanel');
    if (this.panelId && this.id !== this.panelId) this.id = this.panelId;
    if (this.tabId) this.setAttribute('aria-labelledby', this.tabId);
    else this.removeAttribute('aria-labelledby');
    this.setAttribute('tabindex', '0');
  }

  override updated(changedProperties: Map<string, unknown>) {
    super.updated(changedProperties);
    this.syncAccessibility();
  }

  override render() {
    return html`<slot></slot>`;
  }
}
