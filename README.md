<div align="center">

<a href="https://coach-live-khalil.pages.dev"><img src="docs/hero.webp" width="100%" alt="Coach Live counting push-ups in real time, with a form score and a spoken correction for each rep"></a>

<br>

## 👉 [coach-live-khalil.pages.dev](https://coach-live-khalil.pages.dev)

**Open the link on your phone and start training.** Nothing to install, no account, free.

[![Live demo](https://img.shields.io/badge/demo-live-b84e31?style=flat-square)](https://coach-live-khalil.pages.dev)
[![License: AGPL v3](https://img.shields.io/badge/license-AGPL--3.0-000000?style=flat-square)](LICENSE)
![Offline PWA](https://img.shields.io/badge/PWA-works%20offline-2f8a57?style=flat-square)
![Video uploaded: 0](https://img.shields.io/badge/video%20uploaded-0%20bytes-2f8a57?style=flat-square)

[Français](README.fr.md)

</div>

Put your phone on the floor, pick an exercise and train. Coach Live watches you through the camera, **counts your reps, scores each one out of 100 and tells you what to fix, out loud**. It runs entirely in the browser: the video never leaves your device.

## Demo

41 seconds, turn the sound on to hear the coach.

https://github.com/user-attachments/assets/35cc3977-f192-436d-b277-3e09e34ae735

## What it does

- **Counts real reps.** Half reps and wobbles are rejected, not counted.
- **Scores your form.** Depth, lockout, tempo, torso angle: each exercise has its own checks.
- **Talks to you.** "Go lower", "Fully straighten your arms": one short cue, right after the rep.
- **Times your holds.** Plank, side plank, hollow hold, dead hang, loaded carries, with a posture check.
- **Analyzes a video you already have.** You get the joint-angle curve, every rep in detail and the main thing to fix.
- **Tracks your progress.** History per exercise, stored only on your device, with export.
- **150 exercises**, 8 muscle groups, machines, cables, free weights and bodyweight. English and French.

<img src="docs/screens.webp" width="100%" alt="Four screens: live coach, set report, exercise groups and history">

<sub>Real analysis screens. The history screen shows sample data.</sub>

## How it works

```mermaid
flowchart LR
  A["Camera<br>or video file"] --> B["MediaPipe Pose<br>33 body points, 2D + 3D"]
  B --> C["Cleaning<br>One-Euro filter, outlier guard,<br>sliding median"]
  C --> D["Joint angles<br>corrected for phone tilt"]
  D --> E["Rep state machine<br>ready → down → up"]
  E --> F["Score /100"]
  F --> G["Voice cue"]
  F --> H["Report and history<br>on the device"]
```

Raw pose estimation is noisy: points jump, limbs hide behind each other, the phone is never straight. Most of the work in this project is turning that noise into a count you can trust:

- Reps are only counted between two thresholds (a start zone and a target), so shaking around one angle does nothing.
- A hidden joint never invents a score. The check is marked "not measured" and the other checks carry the grade.
- Filtering is done relative to the hips, so a hand-held, moving camera still works.
- If the phone is too slow for the full model, the app switches to the lite model by itself.

The stack is deliberately small: **one HTML file, plain JavaScript, no framework, no build step, no backend.** MediaPipe, its models and the fonts are served from this repo, so there is no third-party request and the app works offline once it has been used online.

## Run it

```bash
git clone https://github.com/khalilkassmi/coach-live.git
cd coach-live
python -m http.server 8640 -d web
```

Open <http://localhost:8640>. The camera needs `localhost` or HTTPS, so to try your own version on a phone, put the `web/` folder on any static host.

<details>
<summary><b>Android and iOS apps</b></summary>

<br>

`mobile/` wraps the same page with [Capacitor](https://capacitorjs.com) and adds the phone's own voice, sharing, printing and keep-awake.

```bash
cd mobile
npm ci
npm run web                                     # builds www/ from ../web
npx cap sync android
cd android && ./gradlew assembleDebug           # needs JDK 21+ and the Android SDK
```

For iOS without a Mac, run the **iOS** workflow in the Actions tab. It builds an unsigned IPA on a GitHub Mac, then checks in the simulator that the app counts 5 reps out of 5 on a test clip.

Status: the iOS app has been used on a real iPhone. The Android app has only been tested on an emulator, so reports from real phones are very welcome.

</details>

## Add an exercise

An exercise is a few lines of data in [`web/index.html`](web/index.html). This is the push-up, shortened:

```js
{
  req: ['sh', 'el', 'wr', 'hip', 'an'],            // points that must be visible
  key: 'elbow', dir: -1, start: 130, turn: 110,    // which angle counts the rep, and its thresholds
  checks: [                                        // weight, measure, full marks, zero, correction
    C(["Profondeur", "Depth (elbow ≤ 90°)"], 35, r => r.min.elbow, 90, 110, ["Descends plus bas", "Go lower"]),
    C(["Corps droit", "Body straight (≥ 160°)"], 30, r => r.min.body, 160, 145, ["Serre les abdos", "Brace your abs"]),
  ]
}
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the details and how to test it.

## Known limits

- Film yourself side-on when the app asks for it. Presses filmed from the front, with the arms pointing at the lens, are not counted well.
- On a slow phone, very fast reps (about one per second) can be missed.
- The score is a guide: the same video analyzed twice can differ by about 5 points.
- It is a training aid, **not medical advice**.

## Roadmap

- [x] Live coach, video report, 150 exercises
- [x] Offline PWA and on-device history
- [x] Android and iOS projects
- [ ] Guided sessions with a rest timer
- [ ] Google Play and App Store releases

## Contributing

The most useful thing you can do is train with it and [report an exercise that counts badly](https://github.com/khalilkassmi/coach-live/issues/new?template=miscount.yml). Code, new exercises and translations are welcome too.

If Coach Live is useful to you, a ⭐ helps other people find it.

## License

Code under [AGPL-3.0](LICENSE): use it, change it, share it, and keep your version open, including when you run it as a website. The photos, fonts, MediaPipe and the pose models keep their own licenses, listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Built by [Khalil Kassmi](https://github.com/khalilkassmi), with Claude Code as a pair programmer.
