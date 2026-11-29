# rn-a11y-searchbox-repro

![Build](https://github.com/faciledictu/rn-a11y-searchbox-repro/workflows/Pre%20Merge%20Checks/badge.svg)

On iOS, `role="searchbox"` gets no accessibility trait (React Native 0.88.0,
new architecture), while `accessibilityRole="search"` gets Search Field.
`fromString` in `accessibilityPropsConversions.h` maps `search` to the Search
Field trait but has no `searchbox`. The old architecture maps both
(`RCTViewManager.m`).

One screen, [`ReproducerApp/App.tsx`](ReproducerApp/App.tsx). Each case has a
control next to it that differs only in `role="searchbox"` against
`accessibilityRole="search"`. The labels avoid the word "search".

## Run

```bash
cd ReproducerApp
yarn install
cd ios && bundle install && bundle exec pod install && cd ..
yarn start
yarn ios
```

Open Accessibility Inspector, pick the simulator and read the Traits of each
element. "Next U" switches the role of U1 between `button` and `searchbox`.

## Results

| # | Element | Expected | Actual |
| - | ------- | -------- | ------ |
| R1 | `View`, `role="searchbox"` | Search Field | none |
| R1c | `View`, `accessibilityRole="search"` (control) | Search Field | Search Field |
| R2 | `TextInput`, `role="searchbox"` | Search Field | the text field's own traits only |
| R2c | `TextInput`, `accessibilityRole="search"` (control) | Search Field | Search Field |
| R2n | `TextInput`, no role (control) | the text field's own traits | the text field's own traits |
| R3 | `Text`, `role="searchbox"` | Static Text, Search Field | Static Text |
| R3c | `Text`, `accessibilityRole="search"` (control) | Static Text, Search Field | Static Text, Search Field |
| U1 | `View`, `role` `searchbox`, then `button`, `searchbox`, `button` | Search Field, Button, Search Field, Button | none, Button, none, Button |

On Android, `role="searchbox"` and `accessibilityRole="search"` give the
same result: every case above has the `android.widget.EditText` class in an
`adb shell uiautomator dump`.
