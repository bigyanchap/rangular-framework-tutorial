import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LessonService } from './lesson.service';
import { BookmarksService } from './bookmarks.service';
import { ShellService } from './shell.service';

type Lesson = {
  id: number;
  title: string;
  subtitle: string;
  minutes: string;
  intro: string;
  code: string;
  tip: string;
};

/**
 * The Saved tab: the lessons the reader bookmarked, kept on
 * this device. The same rows as Home, with the bookmark button
 * filled; tapping it again takes the lesson off the list.
 */
@Component({
  selector: 'app-saved',
  templateUrl: './saved.component.html',
  styles: [`
    .sheet-wrap { gap: 12px; padding-bottom: 24px; }
    .sheet-row { flex-direction: row; align-items: center; gap: 8px; background-color: #e8f0fe; border-radius: 12px; padding: 12px; }
    .sheet-row-text { color: #0b57d0; font-weight: 700; }
  `],
})
export class SavedComponent {
  savedLessons: Lesson[] = [];
  sheetOpen = false;
  sheetId = 0;
  sheetTitle = '';

  constructor(
    private lessons: LessonService,
    private bookmarks: BookmarksService,
    private shell: ShellService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.shell.setPlace('saved');
    this.refresh();
  }

  refresh() {
    this.savedLessons = this.lessons.lessons.filter((l: Lesson) => this.bookmarks.isBookmarked(l.id));
  }

  isSaved(id: number) {
    return this.bookmarks.isBookmarked(id);
  }

  toggleBookmark(id: number) {
    this.bookmarks.toggle(id);
    this.refresh();
  }

  pressLesson(l: Lesson) {
    if (this.bookmarks.isDone(l.id)) {
      this.sheetId = l.id;
      this.sheetTitle = l.title;
      this.sheetOpen = true;
    }
  }

  closeSheet() {
    this.sheetOpen = false;
  }

  markUnread() {
    this.bookmarks.markUnread(this.sheetId);
    this.sheetOpen = false;
  }

  openNav() {
    this.shell.openDrawer();
  }

  pickTab(i: number) {
    if (i === 0) this.router.navigate(['/home']);
    else if (i === 2) this.router.navigate(['/history']);
    else if (i === 3) this.router.navigate(['/samples']);
  }
}
