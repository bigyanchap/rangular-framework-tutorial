import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ShellService } from './shell.service';

/**
 * The Installing Rangular page: the install guide from
 * INSTALLATION.md in the framework repo, Part 1, carried
 * into the app in substance word for word: what you need,
 * Node, the CLI in its three cases, the install check,
 * the first app, the first run on the phone, and the
 * phone load checks. The four reference sections of the
 * guide stay in the repo document; they are not here. It
 * lives in the drawer menu with the other reference
 * pages, and its bar carries the standard back chevron
 * to Home, like the policy pages.
 */
@Component({
  selector: 'app-install',
  templateUrl: './install.component.html',
  styles: [`
    .sec { margin-top: 24px; }
    .case { font-weight: 700; margin-top: 16px; }
  `],
})
export class InstallComponent {
  constructor(
    private shell: ShellService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.shell.setPlace('install');
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}
