import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ShellService } from './shell.service';

/**
 * The Privacy policy page: plain sections under plain
 * headings, the way policy pages usually read. It lives
 * in the drawer menu next to About, and the same text
 * ships as PRIVACY_POLICY.md at the repo root, for the
 * store listings.
 */
@Component({
  selector: 'app-privacy',
  templateUrl: './privacy.component.html',
  styles: [`
    .sec { margin-top: 24px; }
    .foot { color: #5f6368; margin-top: 24px; }
  `],
})
export class PrivacyComponent {
  constructor(
    private shell: ShellService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.shell.setPlace('privacy');
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}
