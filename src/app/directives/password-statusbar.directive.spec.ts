import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PasswordStatusbarDirective } from './password-statusbar.directive';

@Component({
  imports: [PasswordStatusbarDirective],
  template: `<input id="password" type="password" *appPasswordStatusbar />`,
})
class HostComponent {}

describe('PasswordStatusbarDirective', () => {
  let fixture: ComponentFixture<HostComponent>;
  let input: HTMLInputElement;

  function type(value: string): void {
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  function itemClasses(): string[] {
    const items = Array.from(
      fixture.nativeElement.querySelectorAll('.statusbar__item')
    ) as HTMLElement[];
    return items.map(item => item.className.replace('statusbar__item', '').trim());
  }

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    // The directive looks the input up in the document, so the host must be attached.
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    input = fixture.nativeElement.querySelector('input[type="password"]');
  });

  afterEach(() => fixture.nativeElement.remove());

  it('renders the input inside a wrapper together with a three-segment status bar', () => {
    const wrapper = input.parentElement as HTMLElement;
    expect(wrapper.tagName).toBe('SPAN');
    expect(wrapper.querySelectorAll('.statusbar > .statusbar__item').length).toBe(3);
    expect(itemClasses()).toEqual(['', '', '']);
  });

  it('marks all segments as short for fewer than 8 characters', () => {
    type('ab1!');
    expect(itemClasses()).toEqual([
      'statusbar__item--short',
      'statusbar__item--short',
      'statusbar__item--short',
    ]);
  });

  it('shows easy, medium and strong passwords with 1, 2 and 3 coloured segments', () => {
    type('abcdefgh');
    expect(itemClasses()).toEqual(['statusbar__item--easy', '', '']);

    type('abcd1234');
    expect(itemClasses()).toEqual(['statusbar__item--medium', 'statusbar__item--medium', '']);

    type('abc123!@');
    expect(itemClasses()).toEqual([
      'statusbar__item--strong',
      'statusbar__item--strong',
      'statusbar__item--strong',
    ]);
  });

  it('resets all segments when the input is cleared', () => {
    type('abc123!@');
    type('');
    expect(itemClasses()).toEqual(['', '', '']);
  });

  it('describes the strength in text through a polite live region linked to the input', () => {
    const label = fixture.nativeElement.querySelector('.statusbar__label') as HTMLElement;
    expect(label.getAttribute('aria-live')).toBe('polite');
    expect(input.getAttribute('aria-describedby')).toBe(label.id);
    expect(label.textContent).toBe('');

    type('ab1!');
    expect(label.textContent).toBe('Too short: use at least 8 characters');
    type('abcdefgh');
    expect(label.textContent).toBe('Weak: add digits or symbols');
    type('abcd1234');
    expect(label.textContent).toBe('Medium: use letters, digits and symbols together');
    type('abc123!@');
    expect(label.textContent).toBe('Strong');
    type('');
    expect(label.textContent).toBe('');
  });
});
