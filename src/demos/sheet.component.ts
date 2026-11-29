import { Component } from '@angular/core';

/**
 * Lesson 43's live demo: a bottom sheet holding an alarm
 * set page, the kind of short task a sheet is for. The
 * sheet is declarative: [open] shows it, (close) fires
 * from the backdrop or from Cancel, and Save reads the
 * page's fields and prints the alarm on the screen.
 * The picker runs in time mode: it edits the time of its
 * value and keeps the value's date, so the demo seeds
 * the value with today's date at 6:30 in ngOnInit. The
 * ISO line then shows today, never a fixed day.
 */
@Component({
  selector: 'app-sheet-demo',
  templateUrl: './sheet.component.html',
})
export class SheetDemoComponent {
  sheetOpen = false;
  time = '';
  label = 'Wake up';
  sound = 'bell';
  vibrate = true;
  alarm = '';

  ngOnInit() {
    this.time = this.todayTime();
  }

  todayTime() {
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
    return y + '-' + mm + '-' + dd + 'T06:30:00';
  }

  openSheet() {
    this.sheetOpen = true;
  }

  closeSheet() {
    this.sheetOpen = false;
  }

  onTime(value: string) {
    this.time = value;
  }

  onSound(value: string) {
    this.sound = value;
  }

  onVibrate(value: boolean) {
    this.vibrate = value;
  }

  save() {
    this.sheetOpen = false;
    this.alarm = this.label + ', sound ' + this.sound + ', vibrate ' + (this.vibrate ? 'on' : 'off');
  }
}
