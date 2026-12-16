import { inject, Pipe, PipeTransform } from '@angular/core';
import { IntlFormatOptions, IntlPipeOptions } from '../intl-pipe-options';
import { INTL_LOCALES } from '../locale';
import { INTL_DURATION_PIPE_DEFAULT_OPTIONS } from './intl-duration-pipe-default-options';

// ToDo: remove once TypeScript includes official typings
// eslint-disable-next-line @typescript-eslint/no-namespace
declare namespace Intl {
  export class DurationFormat {
    constructor(locale?: string[] | string, options?: DurationFormatOptions);

    format(duration: Duration): string;
  }

  export interface DurationFormatOptions {
    style?: DurationItemStyle | 'digital';
    years?: DurationItemStyle;
    yearsDisplay?: DurationItemDisplay;
    months?: DurationItemStyle;
    monthsDisplay?: DurationItemDisplay;
    weeks?: DurationItemStyle;
    weeksDisplay?: DurationItemDisplay;
    days?: DurationItemStyle;
    daysDisplay?: DurationItemDisplay;
    hours?: DurationItemStyle | 'numeric' | '2-digit';
    hoursDisplay?: DurationItemDisplay;
    minutes?: DurationItemStyle | 'numeric' | '2-digit';
    minutesDisplay?: DurationItemDisplay;
    seconds?: DurationItemStyle | 'numeric' | '2-digit';
    secondsDisplay?: DurationItemDisplay;
    milliseconds?: DurationItemStyle | 'numeric' | '2-digit';
    millisecondsDisplay?: DurationItemDisplay;
    microseconds?: DurationItemStyle | 'numeric';
    microsecondsDisplay?: DurationItemDisplay;
    nanoseconds?: DurationItemStyle | 'numeric';
    nanosecondsDisplay?: DurationItemDisplay;
    fractionalDigits?: number;
  }

  export type DurationItemStyle = 'long' | 'short' | 'narrow';
  export type DurationItemDisplay = 'always' | 'auto';

  export interface Duration {
    years?: number;
    months?: number;
    weeks?: number;
    days?: number;
    hours?: number;
    minutes?: number;
    seconds?: number;
    milliseconds?: number;
    microseconds?: number;
    nanoseconds?: number;
  }
}

export type IntlDurationPipeOptions = Partial<Intl.DurationFormatOptions> &
  IntlPipeOptions;

@Pipe({
  name: 'intlDuration',
})
export class IntlDurationPipe implements PipeTransform {
  readonly locale = inject(INTL_LOCALES, { optional: true });
  readonly defaultOptions = inject(INTL_DURATION_PIPE_DEFAULT_OPTIONS, {
    optional: true,
  });

  transform(
    value: Intl.Duration | null | undefined,
    options?: IntlDurationPipeOptions,
  ): string | null {
    return formatDuration(value, options, this.defaultOptions, this.locale);
  }
}

/**
 * Formats a duration using localized unit names or a digital style.
 *
 * @param value A duration with fields such as hours, minutes, and seconds.
 * @param options Formatting options. The locale defaults to the runtime locale.
 * @returns The formatted value, or `null` if the input is absent or cannot be formatted.
 */
export function intlFormatDuration(
  value: Intl.Duration | null | undefined,
  options?: IntlFormatOptions<IntlDurationPipeOptions>,
): string | null {
  return formatDuration(value, options);
}

function formatDuration(
  value: Intl.Duration | null | undefined,
  options?: IntlFormatOptions<IntlDurationPipeOptions>,
  defaults?: Omit<IntlDurationPipeOptions, 'locale'> | null,
  defaultLocale?: string | string[] | null,
): string | null {
  if (!value) {
    return null;
  }

  const { locale, ...intlOptions } = options ?? {};

  try {
    return new Intl.DurationFormat(locale ?? defaultLocale ?? undefined, {
      ...defaults,
      ...intlOptions,
    }).format(value);
  } catch (e) {
    console.error('Error while transforming the duration value', e);
    return null;
  }
}
