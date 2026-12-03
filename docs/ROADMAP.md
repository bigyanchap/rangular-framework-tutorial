# Tutorial roadmap

The tutorial follows the official Angular documentation, topic by
topic. For each Angular topic, the tutorial teaches the Rangular
equivalent: what is the same, what is different on mobile, and what is
not supported yet, stated plainly.

Lessons ship in batches of about twenty. Each batch is delivered,
run on a real phone, and checked before the next batch starts.
Problems found while checking are classified: tutorial app problems
are fixed in this repo, Rangular problems are fixed in the Rangular
repo with tests.

A note on lesson numbers: the app was renumbered as lessons were
added and reordered. Numbers in the batch sections below follow the
numbering in use when each batch was written. The current catalogue,
in the app's present order, is the lesson list in README.md.

## Batch 0: the basic app (done)

- Splash screen: what Rangular is, what this app is.
- App shell: a centered app bar title on every content screen,
  a menu drawer on Home holding Home and About, and the back
  chevron on the lesson and About screens.
- Lesson engine: routes, lesson service, and the lesson screen in
  its fixed layout (header card, Code block, live demo, Best
  practice section). Each lesson's demo is its own component
  under `src/demos/`.
- Lessons 1 to 5: introduction, first component, interpolation,
  event binding, property binding and ngIf.

## Batch 1: lessons 6 to 25 (written)

1. ngFor and lists
2. ngIf in depth, with else cases stated honestly
3. Class and style bindings
4. Child components
5. Inputs: passing data down
6. Outputs and EventEmitter: sending events up
7. Component lifecycle: ngOnInit and friends
8. Content projection with ng-content
9. Template reference variables
10. Built in pipes: date, number, currency, slice
11. Custom pipes
12. Attribute directives
13. Switch and checkbox controls
14. Radio groups and switchers
15. Icons
16. Cards, lists, and rows: the layout blocks
17. Tabs and accordion
18. Tables and data display
19. Chips, badges, and progress
20. Theming with design tokens, light and dark

All twenty lessons are written, each with a live demo component
under `src/demos/`. Two framework gaps were found while writing
and are taught honestly in their lessons: ngIf else branches are
not generated yet (GEN_NGIF_ELSE_TODO), so lesson 7 teaches the
opposite-pair pattern; and dynamic class and style bindings
were then inert, so lesson 8 taught named classes in component
styles, swapped with ngIf. The framework gap fix has since wired
the [class.name] toggle and made the remaining forms warn
(GEN_CLASS_BINDING, GEN_STYLE_BINDING), and lesson 8 now teaches
both the toggle and the swap. Content projection (lesson 13)
teaches the single slot that is supported.

## Batch 2: lessons 26 to 45 (written)

Forms and interaction, from the Angular forms documentation.

1. Template driven forms with ngModel
2. The input block: types, labels, placeholders, and disabled
3. Validators: required, minlength, maxlength
4. Validators: email and pattern
5. Form state: valid, touched, errors
6. Showing errors well: the [error] slot, gated lines, class toggles
7. Form submit and error display
8. Reactive forms: FormControl
9. Reactive forms: FormGroup and formControlName
10. Reactive validators and group state
11. Setting values from code: setValue and valueChanges
12. Date pickers
13. Time and datetime pickers
14. Bottom sheets
15. Dialogs and confirmations
16. SnackBar messages with actions
17. Autocomplete inputs
18. Sliders
19. Choice controls in a form
20. A complete form: sign up, as the batch capstone

All twenty lessons are written, each with a live demo component
under `src/demos/`. The framework limits are taught honestly in
their lessons: there is no NgForm object, so lesson 32 gates the
submit button with the field refs; there is no [formControl]
binding, so lesson 33 binds its lone control through a one
control FormGroup; there are no group level validators, no
FormArray, and no FormBuilder, so lesson 35 reads group validity
as all controls valid; and there is no reset or patchValue, so
lesson 36 fills and clears with setValue per control.
Autocomplete (lesson 42) takes string options only.

## Batch 3: lessons 46 to 65 (written)

Services, routing, and data, from the Angular documentation on
dependency injection, routing, and HTTP.

1. Services: shared work in one place
2. Constructor injection
3. providedIn root: one instance for the whole app
4. The container: dependency order, services using services
5. Sharing state between components
6. Updating service state: assign, do not mutate
7. A service as the store
8. Signals: the Angular idea, the Rangular way
9. Routes and the outlet
10. routerLink: string and array forms
11. Route parameters
12. ActivatedRoute: snapshot and paramMap
13. Programmatic navigation with the Router service
14. Redirects and the wildcard route
15. What routing does not do yet
16. HttpClient: a real GET over fetch
17. Loading, error, and data: request states
18. Data services: HTTP behind a service
19. Capstone, part 1: the practice log service
20. Capstone, part 2: the practice log, whole

All twenty lessons are written, each with a live demo component under `src/demos/`. The demos for the routing lessons navigate inside this app's real routes, and the HTTP demos make real requests to a public practice API (JSONPlaceholder). The framework limits are taught honestly in their lessons: dependency injection (DI) has no provider arrays, useClass or useValue swaps, or injection tokens, and unknown tokens and dependency cycles are build errors (DI_UNKNOWN_TOKEN, DI_CYCLE); state changes reach the screen only when a field is assigned a new value, so lesson 53 shows a mutation that leaves the screen stale next to an assignment that updates it; routing has no guards, resolvers, lazy loading, child routes, or routerLinkActive, and an entry using one is a GEN_ROUTE_UNSUPPORTED error, so lesson 62 teaches the check before you navigate pattern; paramMap emits the plain params object (read as params.id, not a ParamMap with .get), and a parameter only change remounts the component; HttpClient returns a real RxJS Observable, and in the browser preview HTTP requests are not sent, which lessons 63 to 65 state plainly.

## Batch 4: lessons 66 to 76 (written)

The Material pieces batch: ten user interface pieces modelled on the Angular Material library that the framework added in a later round of work, plus the grid list masonry mode and a deeper table lesson. Eleven lessons, one per piece.

1. Menu and menu-item: actions for one thing
2. Drawer: the navigation panel from the left
3. Select: picking one from a list
4. Select in a form
5. Stepper and step: a task in steps
6. Grid list and grid-tile: tiles in columns
7. Grid list, masonry mode
8. Tree and tree-node: folders that open
9. Tooltip: a hint on long press
10. Divider: one quiet line
11. Tables in depth: sorting and paging

All eleven lessons are written, each with a live demo component
under `src/demos/`. The framework limits are taught honestly in
their lessons: the menu panel hangs at the top right and does
not anchor to its button; the drawer is the over mode only, and
a fixed side column is a section, not a drawer; select options
are static declarations and ngModel does not bind a select;
the stepper has no linear mode, so gating a step is the class's
own work; tree nodes manage their own expansion, which the
component cannot read back and no event reports; the tooltip
belongs on button, row, and icon-button only, and anywhere
else warns GEN_TOOLTIP_HOST; and the table lesson proves on
screen that sorting and paging work on a copy, because the
bound array rendered below the table never changes its order.
Masonry is a mode of grid list (one of the beyond Angular pieces covered in Batch 5) taught here with the grid lessons, since it is the same tags and tiles.

## Batch 5: lessons 77 to 95 (written)

The beyond Angular batch: pieces the framework added that Angular core, the Angular Material library, and the Angular CDK (Component Dev Kit) do not provide by default. Nineteen lessons, one per piece, with infinite scroll split from pull to refresh so each event gets its own lesson.

1. Bottom navigation: destinations at the thumb
2. Pull to refresh
3. Infinite scroll: the endReached event
4. Skeleton: standing in for content
5. Swipe row actions
6. File picker: photos and documents
7. Input masks: format while typing
8. Rating: stars on the controls contract
9. The OTP input: one code, digit boxes
10. Carousel: pages you swipe
11. Timeline: a journey on a rail
12. Calendar: a month to look at
13. Avatars and avatar groups
14. Empty state: the friendly nothing
15. Charts: one data shape, three drawings
16. Editor: marked text, honestly
17. Images and the lightbox
18. Colour picker: a hex value with a swatch
19. Breadcrumbs: where you are, as a path

All nineteen lessons are written, each with a live demo
component under `src/demos/`. The framework limits are taught
honestly in their lessons: refresh and end-reached are events
on the screen and list scrollers, not tags, and the refreshing
flag is the class's job (in the preview, cues fire the events,
because a browser page cannot pull, and dots and chevrons page
the carousel, because it cannot swipe); a masked field's value
is the formatted string, with no raw channel; the rating has
no half stars; the OTP length clamps to 4 to 8; the calendar
is a browsing month view, not a form picker, which stays the
wheel datetime-picker's job; charts are one series with no
axes, gridlines, animation, or interaction, and bar and pie
treat a negative value as 0; the editor is marked text with
helpers, not a WYSIWYG engine, and its stored value is the
marked text; the lightbox's pinch zoom comes from the iOS
scroll view only; and the file picker hands back file
information (name, uri, size, type), never the bytes, opens
through expo-image-picker and expo-document-picker on the
phone, and in the preview the browser's own picker stands in
with the file name as the uri. Masonry, the one remaining piece from this group, was taught earlier as lesson 72 with the grid lessons, because it is a mode of grid list.

## After the batches (done, in one finishing pass)

The four items below were finished together in one final round of work, rather than in further batches.

- Search across lessons: done. Home has a search field; typing
  filters all 100 lessons by title, subtitle, and intro text,
  in the class, and the result rows open their lessons.
  Clearing the search restores the groups.
- Bookmarks and resume where you left off: done. A root
  bookmarks service holds the bookmarked lesson ids and the
  last opened lesson; the lesson screen records its lesson
  on open and carries a bookmark toggle in its header card;
  Home shows a continue row when a last lesson exists and a
  bookmarks group when at least one bookmark exists. The
  state is saved on the device with AsyncStorage, so it
  keeps across restarts and nothing leaves the device.
  Getting there found a real framework gap, since fixed in
  the Rangular repo: codegen silently dropped third-party
  imports while emitting their uses, so a storage import
  vanished and the generated code would have called a name
  that is never imported. The compiler now carries those
  imports (and diagnoses the forms it cannot carry), which
  is what this service relies on. Await is still outside
  the method translation subset (METHOD_UNSUPPORTED), so
  the service uses the promise (.then) form throughout.
- A try it editor pattern for the most common lessons: done
  for seven lessons. Each carries a field labelled Try it,
  prefilled with the demo's starting value, driving the demo
  live: lesson 3 (interpolation, the name field), lesson 8
  (class and style, your own line in all three looks),
  lesson 15 (built in pipes, a price slider for the currency
  pipes and the word box), lesson 16 (custom pipes, a minutes
  slider), lesson 25 (theming, the panel heading), lesson 86
  (rating, a slider that sets the stars from a value), and
  lesson 93 (charts, a Wednesday minutes slider). The form
  and mask demos were already try it in effect and were left
  as they are.
- Store release: prepared as far as it goes without the maintainer's accounts. Icon, adaptive icon, and splash artwork are drawn and wired in app.json (see assets/), and the listing is drafted in docs/STORE_LISTING.md. Still needed from the maintainer: an EAS (Expo Application Services) account and project link, an Apple Developer account, a Google Play Console account, real device screenshots, and the submission. See docs/PUBLISHING.md.
