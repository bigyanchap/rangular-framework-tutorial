import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ShellService } from './shell.service';

/**
 * The Data policy page: what the app keeps, where it
 * keeps it, and how the user removes it, in plain
 * sections. It lives in the drawer menu next to About,
 * and the same text ships as DATA_POLICY.md at the repo
 * root, for the store listings.
 */
@Component({
  selector: 'app-data-policy',
  templateUrl: './data-policy.component.html',
  styles: [`
    .sec { margin-top: 24px; }
    .foot { color: #5f6368; margin-top: 24px; }
  `],
})
export class DataPolicyComponent {
  constructor(
    private shell: ShellService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.shell.setPlace('data-policy');
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}
