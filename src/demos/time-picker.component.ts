import { Component } from '@angular/core';

/**
 * Lesson 42's live demo, in the order the lesson teaches:
 * a time picker on five minute steps, a date picker that
 * picks a date and nothing else, then the datetime picker
 * in its modal. Every picker emits the same local ISO
 * string shape. The time value seeds from today in
 * ngOnInit: a time picker edits the time parts only and
 * keeps the value's date, so a fixed seed date would sit
 * in the printed ISO line forever (the lesson 43 trap).
 */
@Component({
  selector: 'app-time-picker-demo',
  templateUrl: './time-picker.component.html',
})
export class TimePickerDemoComponent {
  at = '';
  day = '2026-11-13T09:00:00';
  whenModal = '2026-11-13T09:00:00';

  ngOnInit() {
    this.at = this.todayAtNine();
  }

  todayAtNine() {
    const days = Math.floor(Date.now() / 86400000);
    const z = days + 719468;
    const era = Math.floor(z / 146097);
    const doe = z - era * 146097;
    const yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
    const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
    const mp = Math.floor((5 * doy + 2) / 153);
    const d = doy - Math.floor((153 * mp + 2) / 5) + 1;
    const m = mp < 10 ? mp + 3 : mp - 9;
    const y = yoe + era * 400 + (m <= 2 ? 1 : 0);
    const mm = m < 10 ? '0' + m : '' + m;
    const dd = d < 10 ? '0' + d : '' + d;
    return y + '-' + mm + '-' + dd + 'T09:00:00';
  }

  onAt(value: string) {
    this.at = value;
  }

  onDay(value: string) {
    this.day = value;
  }

  onWhenModal(value: string) {
    this.whenModal = value;
  }
}
