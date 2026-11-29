import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

export interface FormField {
  name: string;
  value: any;
  valid?: boolean;
  touched?: boolean;
}

/**
 * Squiddy Form — form wrapper with validation state management
 *
 * Wraps form fields and provides validation state management.
 * Tracks field validity and provides overall form state.
 * Named native controls and sq-input, sq-textarea, sq-select, sq-checkbox,
 * sq-radio, their groups, and sq-range are included in submit detail.formData.
 * Submission is event-driven; this component does not navigate or send a request.
 *
 * @slot - Form content
 * @slot header - Form header
 * @slot footer - Form footer actions
 *
 * @fires submit - Fired when form is submitted
 * @fires validate - Fired when validation state changes
 */
@customElement('sq-form')
export class SqForm extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }

    .form-wrapper {
      display: flex;
      flex-direction: column;
      gap: var(--sq-space-5);
    }

    .form-header {
      padding-bottom: var(--sq-space-3);
      border-bottom: 1px solid var(--sq-border-subtle);
    }

    .form-body {
      display: flex;
      flex-direction: column;
      gap: var(--sq-space-4);
    }

    .form-footer {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: var(--sq-space-3);
      padding-top: var(--sq-space-3);
      border-top: 1px solid var(--sq-border-subtle);
    }

    .form-error-summary {
      padding: var(--sq-space-3) var(--sq-space-4);
      background: var(--sq-color-danger-light);
      border: 1px solid var(--sq-color-danger);
      border-radius: var(--sq-radius-md);
      color: var(--sq-color-danger);
      font-size: var(--sq-text-sm);
    }

    .form-error-summary strong {
      display: block;
      margin-bottom: var(--sq-space-1);
    }

    .form-error-summary ul {
      margin: 0;
      padding-left: var(--sq-space-4);
    }

    :host([invalid]) .form-body {
      /* Visual indicator that form has errors */
    }
  `;

  @property({ type: String }) action = '';
  @property({ type: String }) method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'POST';
  @property({ type: Boolean }) noValidate = false;
  @property({ type: Boolean }) disabled = false;
  @property({ type: Boolean }) invalid = false;
  @property({ type: Array }) fields: FormField[] = [];

  @state() private _submitted = false;
  @state() private _errors: { name: string; message: string }[] = [];
  private _submitter: Element | null = null;

  override connectedCallback() {
    super.connectedCallback();
    this.addEventListener('click', this._onClick);
    this.addEventListener('keydown', this._onKeyDown);
  }

  override disconnectedCallback() {
    this.removeEventListener('click', this._onClick);
    this.removeEventListener('keydown', this._onKeyDown);
    super.disconnectedCallback();
  }

  private _onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || this.disabled) return;
    const target = event.target as Element;
    const button = target.closest('sq-button, button, input');
    if (!button || button.closest('sq-form') !== this || this._disabledByFieldset(button)) return;
    if (button instanceof HTMLButtonElement || button instanceof HTMLInputElement) {
      if (button.type !== 'submit' || button.matches(':disabled') || button.form) return;
    } else {
      const custom = button as HTMLElement & { type: string; disabled: boolean; loading: boolean };
      if (custom.type !== 'submit' || custom.disabled || custom.loading) return;
    }
    event.preventDefault();
    this._requestSubmit(button);
  };

  private _requestSubmit(submitter: Element | null = null) {
    this._submitter = submitter;
    try {
      this.renderRoot.querySelector('form')?.requestSubmit();
    } finally {
      this._submitter = null;
    }
  }

  private _onKeyDown = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.key !== 'Enter' || event.isComposing || this.disabled) return;
    const target = event.target as Element;
    if (target.closest('sq-form') !== this) return;
    const input = target instanceof HTMLInputElement ? target : target.localName === 'sq-input' ? target.shadowRoot?.querySelector('input') : null;
    if (!input || input.disabled || input.form || this._disabledByFieldset(target) || !['text', 'search', 'url', 'tel', 'email', 'password', 'number'].includes(input.type)) return;
    event.preventDefault();
    this._requestSubmit();
  };

  private _controls() {
    return Array.from(this.querySelectorAll('input, select, textarea, sq-input, sq-textarea, sq-select, sq-checkbox, sq-radio, sq-checkbox-group, sq-radio-group, sq-range'))
      .filter(el => el.closest('sq-form') === this && !el.closest('form'));
  }

  private _disabledByFieldset(element: Element) {
    for (let parent = element.parentElement; parent && parent !== this; parent = parent.parentElement) {
      if (parent instanceof HTMLFieldSetElement && parent.disabled) {
        const legend = Array.from(parent.children).find(child => child instanceof HTMLLegendElement);
        if (!legend?.contains(element)) return true;
      }
    }
    return false;
  }

  private _nativeControls(element: Element): (HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement)[] {
    if (element instanceof HTMLInputElement || element instanceof HTMLSelectElement || element instanceof HTMLTextAreaElement) return [element];
    return Array.from(element.shadowRoot?.querySelectorAll('input, select, textarea') ?? []);
  }

  private _collectControls(formData: FormData) {
    for (const element of this._controls()) {
      const name = element.getAttribute('name');
      if (!name || element.matches(':disabled') || this._disabledByFieldset(element) || (element as HTMLElement & { disabled?: boolean }).disabled) continue;
      for (const control of this._nativeControls(element)) {
        if (control.matches(':disabled')) continue;
        if (control instanceof HTMLInputElement) {
          if (['button', 'submit', 'reset', 'image'].includes(control.type)) continue;
          if ((control.type === 'checkbox' || control.type === 'radio') && !control.checked) continue;
          if (control.type === 'file') {
            for (const file of Array.from(control.files ?? [])) formData.append(name, file);
            continue;
          }
        }
        if (control instanceof HTMLSelectElement && control.multiple) {
          for (const option of Array.from(control.selectedOptions)) if (!option.disabled && !option.closest('optgroup:disabled')) formData.append(name, option.value);
        } else {
          formData.append(name, control.value);
        }
      }
    }
  }


  /**
   * Mark a field as touched and validate it
   */
  markTouched(fieldName: string) {
    const field = this.fields.find(f => f.name === fieldName);
    if (field) {
      field.touched = true;
    }
    this._updateValidity();
  }

  /**
   * Set a field's value
   */
  setFieldValue(fieldName: string, value: any) {
    const field = this.fields.find(f => f.name === fieldName);
    if (field) {
      field.value = value;
    }
    this._updateValidity();
  }

  /**
   * Set a field's validation state
   */
  setFieldValid(fieldName: string, valid: boolean, message?: string) {
    const field = this.fields.find(f => f.name === fieldName);
    if (field) {
      field.valid = valid;
    }
    if (!valid && message) {
      this._errors = this._errors.filter(e => e.name !== fieldName);
      this._errors.push({ name: fieldName, message });
    } else {
      this._errors = this._errors.filter(e => e.name !== fieldName);
    }
    this._updateValidity();
  }

  private _updateValidity() {
    this.invalid = this.fields.some(f => f.touched && f.valid === false);
    this.dispatchEvent(new CustomEvent('validate', {
      detail: { valid: !this.invalid, errors: this._errors },
      bubbles: true,
      composed: true,
    }));
  }

  private _onSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    if (this.disabled) return;
    this._submitted = true;

    // Mark all fields as touched
    this.fields.forEach(f => f.touched = true);
    this._updateValidity();

    if (this.invalid) {
      return;
    }

    if (!this.noValidate && !(this._submitter instanceof HTMLButtonElement && this._submitter.formNoValidate) && !(this._submitter instanceof HTMLInputElement && this._submitter.formNoValidate)) {
      for (const element of this._controls()) {
        if (this._disabledByFieldset(element) || (element as HTMLElement & { disabled?: boolean }).disabled) continue;
        for (const control of this._nativeControls(element)) {
          if (!control.reportValidity()) return;
        }
      }
    }

    const formData = new FormData();
    this._collectControls(formData);
    const controlNames = new Set(formData.keys());
    this.fields.forEach(f => {
      if (!controlNames.has(f.name)) formData.append(f.name, String(f.value));
    });
    const submitterName = this._submitter?.getAttribute('name');
    if (submitterName) formData.append(submitterName, this._submitter?.getAttribute('value') ?? '');

    this.dispatchEvent(new CustomEvent('submit', {
      detail: {
        fields: this.fields,
        formData,
        valid: true,
      },
      bubbles: true,
      composed: true,
    }));
  };

  override render() {
    const hasHeader = this.querySelector('[slot="header"]');
    const hasFooter = this.querySelector('[slot="footer"]');

    return html`
      <div class="form-wrapper">
        ${hasHeader ? html`
          <div class="form-header"><slot name="header"></slot></div>
        ` : ''}
        ${this._submitted && this.invalid ? html`
          <div class="form-error-summary" role="alert">
            <strong>Please fix the following errors:</strong>
            <ul>
              ${this._errors.map(err => html`<li>${err.message}</li>`)}
            </ul>
          </div>
        ` : ''}
        <form
          class="form-body"
          action=${this.action || undefined}
          method=${this.method}
          ?novalidate=${this.noValidate}
          @submit=${this._onSubmit}
        >
          <slot></slot>
        </form>
        ${hasFooter ? html`
          <div class="form-footer"><slot name="footer"></slot></div>
        ` : ''}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sq-form': SqForm;
  }
}
