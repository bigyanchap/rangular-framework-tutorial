import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ShellService } from './shell.service';

/**
 * The About page, laid out the way About pages usually
 * read: a plain centred head with the app name and
 * version, then plain sections under plain headings, no
 * cards. The framework's prominent claims lead the page,
 * in the Why build with Rangular section, and two link
 * rows at the bottom lead to the policy pages. It is not
 * a tab (the Samples tab took the fourth tab slot in the
 * 2026-11-20 overhaul); it lives in the drawer menu, and
 * its bar carries the standard back chevron to Home, like
 * the sample pages.
 */
@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styles: [`
    .head { align-items: center; gap: 8px; padding: 16px; }
    .head-title { text-align: center; }
    .head-sub { color: #5f6368; text-align: center; }
    .head-text { text-align: center; }
    .sec { margin-top: 24px; }
    .claim { font-weight: 700; }
    .link-row { flex-direction: row; align-items: center; gap: 12px; padding: 12px; margin-top: 8px; }
    .link-label { flex: 1; }
    .foot { color: #5f6368; text-align: center; margin-top: 24px; }
  `],
})
export class AboutComponent {
  constructor(
    private shell: ShellService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.shell.setPlace('about');
  }

  goBack() {
    this.router.navigate(['/home']);
  }

  goPrivacy() {
    this.router.navigate(['/privacy']);
  }

  goDataPolicy() {
    this.router.navigate(['/data-policy']);
  }
}
