# Rangular Tutorial

Learn Rangular the way W3Schools teaches the web: short lessons in order,
each with a plain explanation, a Code block, a live demo, and a best
practice on the same screen.

Rangular has one simple promise: write Angular, run native. You write components in TypeScript with HTML templates, the Angular way, and Rangular compiles them into React Native code that runs on iOS and Android.

Structured like Angular. Compiled light like React Native.

Structure is the Angular way of organizing an app: components with templates, services behind dependency injection, one obvious place for each piece. Compiled light means the compiler emits plain React Native code for exactly what was written. No Angular framework runtime ships inside the app, so the app stays small.

This app is built with the Rangular framework itself. Every screen, starting with the
splash screen, began as Angular style source in `src/` and was compiled
into `src/AppRoot.tsx`. The tutorial is also the test: if Rangular has a
gap, this app will find it.

This app will be published on the App Store and Google Play. This build carries the complete tutorial: splash screen, lesson engine, lessons 1 to 100, and the reader features: search across lessons, bookmarks, resume where you left off, and Try it fields in the most hands-on lessons, where a value you type or slide drives the demo live.

## Run it on your Mac and phone

You need Node.js 20 or newer and Expo Go on your phone. The Expo Go in
the stores today works with Expo SDK 58, and this app uses SDK 58.

```sh
git clone https://github.com/bigyanchap/rangular-tutorial.git
cd rangular-tutorial
npm install
npx expo start
```

Scan the QR code with Expo Go. The app opens on the splash screen.
Tap Start learning to reach the lesson list.

That is all. This repo is standalone: the Rangular UI and runtime
packages are vendored under `vendor/`, so you do not need the Rangular
repo cloned to run the tutorial.

## What is in this build

- App shell: every content screen (Home, Lesson, About) carries the
  app bar with the title Rangular Tutorial centered at the app bar's
  natural title size. Home's app bar has the menu icon at the left;
  it opens a drawer with navigation to Home and About, and a footer
  line naming the framework version the app runs on (Rangular
  framework 1.2.0). The Splash screen has no app bar, by design.
- Splash screen: what Rangular is and what this app is, in two short
  cards, with a Start learning button.
- Home: a search field over all 100 lessons (title, subtitle, and
  explanation; the result rows open their lessons, and clearing
  the search restores the groups), a continue row that reopens
  the last lesson you read, a bookmarks group, and the lesson
  list in six groups (lessons 1 to 5, lessons 6 to 25, lessons
  26 to 47, lessons 48 to 67, lessons 68 to 78, then lessons
  79 to 100), with a how to use card and a coming next card.
  About lives in the menu now, not in a list on Home.
- Search, bookmarks, and resume: every lesson's header card
  carries a bookmark toggle, and a root bookmarks service holds
  the bookmarked lessons and the last opened lesson for Home.
  That state is saved on the device, so bookmarks and your
  place keep across restarts. Nothing is sent anywhere.
- Try it fields: lessons 3, 6, 8, 15, 16, 25, 53, 88, and 95
  carry a field labelled Try it inside the demo, prefilled with
  the demo's starting value and driving the demo live as you
  type or slide: your name in the greeting, a task list that
  grows and shrinks, your own line in three styles, a price for
  the currency pipes, minutes for the duration pipe, the themed
  panel's heading, a shelf added to quietly and then properly,
  the rating from a value, and Wednesday's minutes in all three
  charts.
- Lessons 1 to 5, each with the same layout: a header card with the
  explanation, a Code section showing the lesson's code in the
  framework's editor styled code block, a live demo where the topic
  can be shown, and a Best practice section as plain text in the
  screen flow, never inside a card:
  1. Introduction (no demo component: the app itself is the proof)
  2. Your first component, with a live demo that is a real child
     component rendered by its own tag
  3. Interpolation, with a type-and-mirror demo: type in the box
     and the greeting below shows it at the same time
  4. Event binding, with a live counter demo and a button whose
     tap shows a toast reading Button clicked!
  5. Property binding and ngIf, with a live counter and disabled
     button demo
- Lessons 6 to 25 (Batch 1: components and templates), in the same
  layout, each with a live demo component:
  6. ngFor and lists: add and remove items, the rows follow the array
  7. ngIf in depth: a sign in panel built from the opposite pair
     (Rangular does not generate else branches yet, and the lesson
     says so plainly)
  8. Class and style bindings: a [class.name] toggle over
     component styles, and named classes swapped with ngIf (the
     whole object forms warn instead of applying, and the lesson
     says so plainly)
  9. Child components: three tiles, each with its own count
  10. Inputs: a greeting card fed by parent fields
  11. Outputs and EventEmitter: quote cards reporting saves up
  12. Component lifecycle: a stamp whose ngOnInit and ngOnDestroy
      write into a visible log
  13. Content projection: one panel frame, two parent written
      fillings (single slot only)
  14. Template reference variables: an ngModel ref read live
  15. Built in pipes: date, number, percent, currency, slice, case
  16. Custom pipes: a duration pipe over a minutes counter
  17. Attribute directives: a highlight directive, static and bound
  18. Switch and checkbox controls: a small settings panel
  19. Radio groups and switchers: view toggle and text size
  20. Icons: the full 27 name set, sizes, roles, and icon buttons
  21. Cards, lists, and rows: a small inbox corner
  22. Tabs and accordion: a two tab mailbox with folding panels
  23. Tables: sortable columns, paging, and an empty table
  24. Chips, badges, and progress: filters, counts, a storage bar,
      and a sync spinner
  25. Theming: a small screen bound light and dark by one switcher
- Lessons 26 to 47 (Forms and interaction), in the same
  layout, each with a live demo component:
  26. Template driven forms with ngModel: name and city fields,
      and a greeting built from the fields
  27. The input block: text, email, number, and password fields,
      with the email field disablable
  28. Validators required, minlength, maxlength: a username with
      a live character count and rule messages with numbers
  29. Validators email and pattern: an email shape check and a
      four digit code
  30. Form state: value, valid, touched, and the errors object
      printed live as JSON
  31. Showing errors well: the [error] slot, a gated error line,
      and a status line restyled by a [class.name] toggle
  32. Submitting a form: a submit button gated by the refs, and
      a Clear button that keeps its own click
  33. Reactive FormControl: one control in a one control group,
      its state read live (there is no [formControl] binding
      yet, and the lesson says so plainly)
  34. Reactive FormGroup: a profile form whose group value
      prints live as JSON
  35. Reactive forms: FormBuilder. The same form tree, built from
      config tuples
  36. Reactive forms: FormArray. A dynamic list of controls, one
      input per row
  37. Reactive validators and group state. Validators in code, and a
      group valid when all controls are
  38. Setting values from code. SetValue fills a control, and
      valueChanges reports it
  39. Choice controls in a form. How switch, checkbox, and radio
      join a form
  40. A complete form: sign up. The template driven capstone: a full
      sign up form
  41. Date pickers. Mode date: year, month, and day wheels
  42. Time and datetime pickers. Mode time, and the combined
      datetime mode
  43. Bottom sheets. Options in a panel that slides up
  44. Dialogs. A centred question with an actions row
  45. SnackBar messages with actions. A toast with one action: the
      Undo pattern
  46. Autocomplete inputs. Suggestions on an ordinary input:
      [options]
  47. Sliders. Pick a number on a rail: min, max, step
- Lessons 48 to 67 (Services, routing, and data), in the same
  layout, each with a live demo component:
  48. Services: shared work in one place. One class holds the data
      and the logic, every screen shares it
  49. Constructor injection. Declare what you need; the framework
      hands it over
  50. providedIn root: one instance for the whole app. The
      singleton: every injector gets the same service
  51. The container: how instances are made. Dependency order, and
      services that use services
  52. Sharing state between components. Siblings talk through a
      service, not through each other
  53. Updating service state: assign, do not mutate. The reactivity
      contract: a new value tells the screens
  54. A service as the store. One source of truth that screens only
      read and request
  55. Signals: signal(), computed() and effect(). Real Angular
      signals: read by calling, write with set and update
  56. Routes and the outlet. One table of paths, one outlet in the
      shell
  57. routerLink: links that navigate. A string for fixed paths, an
      array when a value travels
  58. Route parameters. The :id segment: one path, many screens
  59. ActivatedRoute: reading the parameter in code. Snapshot for
      the value now, paramMap for the stream
  60. Programmatic navigation: the Router service. Navigate from
      code, when a tap is not a link
  61. Redirects and the wildcard route. The empty path sends you on;
      ** catches the rest
  62. What routing does not do yet. No guards, resolvers, or lazy
      routes; the check before you navigate
  63. HttpClient: asking the network. A real GET over fetch,
      answered as JSON
  64. Loading, error, and data: honest request states. Every request
      shows where it stands
  65. Data services: HTTP behind a service. Components render; the
      service fetches and holds
  66. Capstone, part 1: the activity log service. Build a small real
      app: first the data layer
  67. Capstone, part 2: the activity log, whole. Form, list, totals,
      and a toast: the batch in one screen
- Lessons 68 to 78 (The Material pieces), in the same
  layout, each with a live demo component:
  68. Menu: actions for one thing. A small panel of choices, with
      Angular Material menu
  69. Drawer: a panel from the left. Navigation that slides over the
      screen, MatSidenav in over mode
  70. Select: picking one from a list. The dropdown control,
      MatSelect with the controls contract
  71. Select in a form. One contract among the others, read by the
      save handler
  72. Stepper: a task in steps. A wizard with the tabs contract,
      MatStepper
  73. Grid list: tiles in columns. Equal shares of the width,
      MatGridList
  74. Grid list, masonry mode. The same tiles, dealt into stacks so
      uneven heights stagger
  75. Tree: folders that open. Nested nodes that manage their own
      expansion, MatTree
  76. Tooltip: a hint on long press. MatTooltip, in the only form a
      phone has
  77. Divider: one quiet line. A hairline that separates groups,
      MatDivider
  78. Tables in depth: sorting and paging. The table view state, and
      why your array is safe
- Lessons 79 to 100 (Beyond Angular), in the same
  layout, each with a live demo component:
  79. Bottom navigation: destinations at the thumb. Bottom-nav and
      nav-item, a piece Angular leaves to you
  80. Pull to refresh. The refreshing flag and the refresh event, on
      screen and on list
  81. Infinite scroll: the endReached event. Append the next page
      when the end is near
  82. Pagination: numbered pages. The same list in numbered pages,
      with a place to return to
  83. Virtual scrolling: render only what is seen. A thousand rows
      behind fifteen views
  84. Skeleton: standing in for content. Placeholder shapes while
      the real thing loads
  85. Swipe row actions. Row-action declarations that live inside
      the row
  86. File picker: photos and documents. The picker hands back file
      information, not files
  87. Input masks: format while typing. A pattern on an ordinary
      input, in 9, A, and star
  88. Rating: stars on the contract. One number in, one number out,
      no half stars
  89. The OTP input: one code, digit boxes. One string over a hidden
      field, complete only at full length
  90. Carousel: pages you swipe. Projected children as pages, the
      stepper index contract
  91. Timeline: a journey on a rail. Timeline-item declarations with
      a title and a time
  92. Calendar: a month to look at. A browsing month view, and why
      it is not a form picker
  93. Avatars and avatar groups. Initials or a photo, and the +N
      fold
  94. Empty state: the friendly nothing. One named block for the day
      the list is empty
  95. Charts: one data shape, three drawings. Bar, line, and pie
      over label and value pairs
  96. Editor: notes as blocks. Bold with stars and lists with
      dashes, not a WYSIWYG
  97. Images and the lightbox. A declared size, and a photo that
      opens full screen
  98. Colour picker: a hex value with a swatch. The shared data
      palette, plus one custom hex row
  99. Breadcrumbs: where you are, as a path. Crumb declarations, and
      the last one is not a link
  100. Observables: streams you make yourself. Subject,
       BehaviorSubject, scan and the async pipe
- About screen: what the app is, how the tutorial grows, and the
  store plan. Reached from the drawer on Home; its back chevron
  returns to Home, like the lesson screens.
- Store ready foundation: app name Rangular Tutorial, bundle id and
  package `com.bigyanchap.rangulartutorial`, and an `eas.json` with
  development, preview, and production store profiles. The icon,
  Android adaptive icon, and splash artwork are drawn and wired
  in app.json from `assets/`, and the store listing is drafted in
  `docs/STORE_LISTING.md`; the store accounts, screenshots, and
  submission remain, see `docs/PUBLISHING.md`.

## How the pieces fit

| Path | What it is |
|---|---|
| `src/*.component.ts` and `src/*.component.html` | The Angular style source. This is what you edit. |
| `src/demos/` | One small component per lesson demo. A future lesson adds its demo as a new file here and hosts it from the lesson screen; the lesson component itself holds no demo state. |
| `src/lesson.service.ts` | Lesson data: title, subtitle, explanation, code sample, best practice tip. New lessons are added here. |
| `src/bookmarks.service.ts` | Bookmarks and the last opened lesson, saved on the device for Home's bookmarks group and continue row. |
| `assets/` | The store artwork (icon, adaptive icon, splash) and the script that draws it. |
| `docs/STORE_LISTING.md` | The store listing: descriptions, keywords, category, support URL, and privacy answers. |
| `src/app.routes.ts` | The routes: splash, home, lesson/:id, about. |
| `src/AppRoot.tsx` | Generated by the Rangular compiler. Never edit by hand. |
| `App.tsx` | The Expo entry point. It renders AppRoot. |
| `vendor/rangular-ui` and `vendor/rangular-runtime` | The Rangular packages, copied from the Rangular repo (Apache 2.0, see `vendor/LICENSE.rangular`). |
| `preview.html` | A browser preview of the app, generated by Rangular. Open it on a computer to click through the screens without a phone. |
| `docs/ROADMAP.md` | The lesson plan: Angular documentation topics mapped to Rangular batches of about twenty lessons. |
| `docs/PUBLISHING.md` | The store publishing checklist and what is still needed before submission. |

## Recompile after editing the source

Running the app needs nothing but this repo. Recompiling after you edit
a file in `src/` needs the Rangular compiler, which lives in the
framework repo.

The compile itself is one short command, run in this folder:

```sh
rangular build
```

With no arguments it compiles `src/app.component.ts` and writes
`src/AppRoot.tsx`; then restart Expo. That command needs the `rangular` CLI
on your PATH. From a clone, the same compile spelled out is:

```sh
git clone https://github.com/bigyanchap/rangular-framework.git
cd rangular-framework
npm install
npm test
node dist/packages/cli/src/cli.js build ../rangular-tutorial/src/app.component.ts --out ../rangular-tutorial/src/AppRoot.tsx
```

Run that from the framework repo folder, with this repo cloned beside it. In normal use you do not need to recompile at all: every update to this app arrives with its compiled `src/AppRoot.tsx` included.

## Rules this app follows

- No em dashes in any file. Plain sentences, commas, and periods.
- The lesson layout is fixed: header card with the explanation, a
  section headed Code with the code in the editor styled code
  block, the live demo, and a section headed Best practice as
  plain text, not inside a card. The headings are exactly Code
  and Best practice.
- The live demo rule: whenever a topic can be shown, the lesson
  shows it working, never only describes it. Each demo is its own
  component under `src/demos/`. A lesson gets no demo only when
  the topic honestly cannot be shown, and that is stated, not
  papered over with a fake demo.
- Only meaningful buttons: everything in the app bar and the
  drawer works. Back navigation is the simple back chevron.
- A capability is only taught after Rangular supports it and this app
  uses it on a real screen.
- Fixes are classified honestly: if a problem is in this app, it is
  fixed here. If a problem is in Rangular itself, it is fixed in the
  Rangular repo, with tests, and the vendored packages here are
  refreshed.

## License

Apache 2.0, the same license as Rangular. Copyright 2026 Bigyan
Chapagain.
