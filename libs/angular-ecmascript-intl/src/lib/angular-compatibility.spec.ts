import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { INTL_LOCALES, IntlCurrencyPipe, IntlModule } from '../public-api';

@Component({
  selector: 'intl-standalone-pipe-host',
  imports: [IntlCurrencyPipe],
  providers: [{ provide: INTL_LOCALES, useValue: 'de-DE' }],
  template: `{{ 1024.5 | intlCurrency: 'EUR' }}`,
})
class StandalonePipeHost {}

@Component({
  selector: 'intl-module-host',
  imports: [IntlModule],
  providers: [{ provide: INTL_LOCALES, useValue: 'en-US' }],
  template: `{{ ['apples', 'pears'] | intlList }}`,
})
class IntlModuleHost {}

describe('Angular template compatibility', () => {
  it('renders a standalone pipe with an injected locale', () => {
    const fixture = TestBed.createComponent(StandalonePipeHost);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent.trim()).toBe('1.024,50\xa0€');
  });

  it('renders a pipe imported through IntlModule', () => {
    const fixture = TestBed.createComponent(IntlModuleHost);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent.trim()).toBe('apples and pears');
  });
});
