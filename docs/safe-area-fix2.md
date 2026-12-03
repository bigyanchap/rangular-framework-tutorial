# Top-right corner taps on iPhone: resolved

Status: resolved on 2026-11-25. Taps in the top-right corner of the screen did not register on iPhone in Expo Go. The cause was the Expo Go installation on the test phone, not the framework and not this app. Reinstalling Expo Go cleared it.

## What was ruled out before the cause was found

- The keyboard avoiding view: tested and cleared.
- The safe area view at the root: tested and cleared.
- The decorative overlay layers: read and cleared.

The generated app root and the runtime router place no element over the corner.

This note is kept so the next corner report starts from the answer, not from the hunt.
