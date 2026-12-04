import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ShellService } from './shell.service';

/**
 * The root shell: one screen, the drawer and the how to dialog
 * above the outlet, and the routed page inside it. The drawer
 * and dialog state lives in the shell service, because every
 * tab page opens the drawer from its own app bar.
 */
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styles: [`
    /* doctor: allow-hex - the drawer head carries the deliberate brand tint and slate. */
    .drawer-head { padding: 20px; border-radius: 16px; background-color: #e8f0fe; }
    .drawer-sub { color: #5f6368; font-size: 14px; line-height: 20px; }
    .drawer-rule { height: 3px; padding: 0px; border-radius: 9999px; }
    .drawer-version { color: #80868b; font-size: 12px; line-height: 16px; }
  `],
})
export class AppComponent {
  constructor(
    private shell: ShellService,
    private router: Router,
  ) {}

  closeDrawer() {
    this.shell.closeDrawer();
  }

  openHowTo() {
    this.shell.openHowTo();
  }

  closeHowTo() {
    this.shell.closeHowTo();
  }

  goLearn() {
    this.shell.closeDrawer();
    this.router.navigate(['/home']);
  }

  goSaved() {
    this.shell.closeDrawer();
    this.router.navigate(['/saved']);
  }

  goHistory() {
    this.shell.closeDrawer();
    this.router.navigate(['/history']);
  }

  goSamples() {
    this.shell.closeDrawer();
    this.router.navigate(['/samples']);
  }

  goInstall() {
    this.shell.closeDrawer();
    this.router.navigate(['/install']);
  }

  goAbout() {
    this.shell.closeDrawer();
    this.router.navigate(['/about']);
  }

  goPrivacy() {
    this.shell.closeDrawer();
    this.router.navigate(['/privacy']);
  }

  goDataPolicy() {
    this.shell.closeDrawer();
    this.router.navigate(['/data-policy']);
  }
}
