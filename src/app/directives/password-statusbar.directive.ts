import {
  Directive,
  ElementRef,
  inject,
  OnInit,
  Renderer2,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';
import { InputStatus } from '../enums/input-status';
import { PasswordStrength } from '../enums/password-strength';
import { getPasswordStrength } from '../utils/password-strength';

/** Text shown under the bar and announced by screen readers. */
export const STATUS_LABELS: Record<InputStatus | PasswordStrength, string> = {
  [InputStatus.empty]: '',
  [InputStatus.short]: 'Too short: use at least 8 characters',
  [InputStatus.strength]: '',
  [PasswordStrength.easy]: 'Weak: add digits or symbols',
  [PasswordStrength.medium]: 'Medium: use letters, digits and symbols together',
  [PasswordStrength.strong]: 'Strong',
  [PasswordStrength.unregistered]: '',
};

let nextId = 0;

@Directive({
  selector: '[appPasswordStatusbar]',
})
export class PasswordStatusbarDirective implements OnInit {
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly templateRef = inject(TemplateRef);
  private readonly elementRef = inject(ElementRef);
  private readonly renderer = inject(Renderer2);
  private label?: HTMLElement;

  ngOnInit(): void {
    this.wrapElement();
    const view = this.viewContainer.createEmbeddedView(this.templateRef);
    const inputPassword = this.findPasswordInput(view.rootNodes);
    if (!inputPassword) {
      return;
    }

    this.renderer.listen(inputPassword, 'input', event => {
      const value = (event.target as HTMLInputElement).value;
      const inputStatus: InputStatus | PasswordStrength = this.getInputValueStatus(value);
      this.handlePasswordStatus(inputStatus);
    });

    const statusbar: HTMLDivElement = this.createStatusbar();
    this.renderer.appendChild(inputPassword.parentNode, statusbar);

    this.label = this.createLabel();
    this.renderer.appendChild(inputPassword.parentNode, this.label);
    const describedBy = [inputPassword.getAttribute('aria-describedby'), this.label.id]
      .filter(Boolean)
      .join(' ');
    this.renderer.setAttribute(inputPassword, 'aria-describedby', describedBy);
  }

  /** A polite live region, so screen readers announce the strength without the colours. */
  private createLabel(): HTMLElement {
    const label: HTMLElement = this.renderer.createElement('span');
    this.renderer.addClass(label, 'statusbar__label');
    this.renderer.setAttribute(label, 'id', `password-strength-${nextId++}`);
    this.renderer.setAttribute(label, 'aria-live', 'polite');
    return label;
  }

  private findPasswordInput(nodes: Node[]): HTMLInputElement | null {
    const selector = 'input[type="password"]';
    for (const node of nodes) {
      if (node instanceof HTMLElement) {
        const input = node.matches(selector) ? node : node.querySelector(selector);
        if (input) {
          return input as HTMLInputElement;
        }
      }
    }
    return null;
  }

  private wrapElement() {
    const wrapper = this.renderer.createElement('span');
    const element = this.elementRef.nativeElement;
    const parent = this.renderer.parentNode(element);
    this.renderer.setStyle(wrapper, 'display', 'inline-block');
    parent.insertBefore(wrapper, element);
    parent.removeChild(element);
    this.renderer.appendChild(wrapper, element);
  }

  private createStatusbar(): HTMLDivElement {
    const divBar: HTMLDivElement = this.renderer.createElement('div');

    const firstInsideBlock = this.renderer.createElement('div');
    const secondInsideBlock = this.renderer.createElement('div');
    const thirdFirstInsideBlock = this.renderer.createElement('div');

    this.renderer.addClass(divBar, 'statusbar');
    this.renderer.addClass(firstInsideBlock, 'statusbar__item');
    this.renderer.addClass(secondInsideBlock, 'statusbar__item');
    this.renderer.addClass(thirdFirstInsideBlock, 'statusbar__item');

    this.renderer.appendChild(divBar, firstInsideBlock);
    this.renderer.appendChild(divBar, secondInsideBlock);
    this.renderer.appendChild(divBar, thirdFirstInsideBlock);
    return divBar;
  }

  private getInputValueStatus(password: string): InputStatus | PasswordStrength {
    switch (true) {
      case password.length === 0:
        return InputStatus.empty;
      case password.length < 8:
        return InputStatus.short;
      default:
        return getPasswordStrength(password);
    }
  }

  private handlePasswordStatus(status: PasswordStrength | InputStatus) {
    const parentSpan: HTMLSpanElement = this.elementRef.nativeElement.parentElement;
    const statusBarItems: NodeListOf<Element> = parentSpan.querySelectorAll('.statusbar__item');
    const firstItem: Element = statusBarItems[0];
    const secondItem: Element = statusBarItems[1];

    statusBarItems.forEach(item => this.removeItemClasses(item));
    if (this.label) {
      this.renderer.setProperty(this.label, 'textContent', STATUS_LABELS[status]);
      this.renderer.setAttribute(this.label, 'data-status', status);
    }

    switch (status) {
      case InputStatus.short:
        statusBarItems.forEach(item => this.renderer.addClass(item, 'statusbar__item--short'));
        break;
      case PasswordStrength.easy:
        this.renderer.addClass(firstItem, 'statusbar__item--easy');
        break;
      case PasswordStrength.medium:
        this.renderer.addClass(firstItem, 'statusbar__item--medium');
        this.renderer.addClass(secondItem, 'statusbar__item--medium');
        break;
      case PasswordStrength.strong:
        statusBarItems.forEach(item => this.renderer.addClass(item, 'statusbar__item--strong'));
        break;
      default:
        break;
    }
  }

  private removeItemClasses(item: Element) {
    this.renderer.removeClass(item, 'statusbar__item--short');
    this.renderer.removeClass(item, 'statusbar__item--easy');
    this.renderer.removeClass(item, 'statusbar__item--medium');
    this.renderer.removeClass(item, 'statusbar__item--strong');
  }
}
