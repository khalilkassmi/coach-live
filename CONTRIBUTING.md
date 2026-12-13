# Contributing to Coach Live

French or English, both are fine.

## Report a bad count

Use the [miscount form](https://github.com/khalilkassmi/coach-live/issues/new?template=miscount.yml). The exercise, how many reps you did, how many were counted and where the camera was: that is usually enough to find the wrong threshold. The report's **Export JSON** button gives a file with numbers only, no image.

Please do not post videos of other people without their agreement.

## Add or tune an exercise

Everything is in `web/index.html`, in the section `EXERCICES`, then `catalogue`. Code comments are in French; texts shown to the user are always `[French, English]` pairs.

| Field | Meaning |
|---|---|
| `req` | body points that must be visible, otherwise nothing is counted |
| `key` | the angle that counts the rep (`elbow`, `knee`, `hip`...) |
| `dir` | `-1` if the angle goes down then up, `+1` if it goes up then down |
| `start`, `turn` | leaving the start zone, and the angle to reach |
| `view` | `side`, `front` or `any` |
| `checks` | scoring checks: label, weight, measure, value for full marks, value for zero, correction |

Thresholds decide whether a rep is **counted**. Checks decide how it is **scored**. Keep the first ones tolerant and the second ones strict.

To test a change:

1. `python -m http.server 8640 -d web`, then open <http://localhost:8640>.
2. Analyze a video where you counted the reps yourself, filmed the way the exercise asks for.
3. Say in the pull request how many reps you counted and how many the app found.

## Pull requests

- Keep it to one subject, and keep the app free of frameworks and build steps.
- Nothing may send images, video or results out of the device.
- Files under `web/vendor`, `web/img` and `web/icons` are cached forever by the service worker. To replace one, give it a new name.

By contributing, you agree that your contribution is released under the project's license (AGPL-3.0) and that it may also be included in the official Coach Live apps published by the author.
