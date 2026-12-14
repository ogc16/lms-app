# MyLec

A mobile learning app built with [Expo](https://expo.dev) + React Native that teaches programming, computer science, and business through interactive lessons, code examples, and quizzes.

> **Caution (hobby project):** This app is a personal hobby/learning project, not a substitute for formal education. The course material may be incomplete or contain mistakes. If you want to learn a discipline seriously, seek qualified professionals, accredited courses, and primary references.

## Screenshots & Demo

Media below shows the app in **mobile** and **web** views. (Add your own captures to `docs/screenshots/` and `docs/demo.webm` — see [Recording your own](#recording-your-own).)

### Mobile view

| Home | Course | Lesson |
|------|--------|--------|
| ![Home screen (mobile)](docs/screenshots/mobile-home.png) | ![Course screen (mobile)](docs/screenshots/mobile-course.png) | ![Lesson screen (mobile)](docs/screenshots/mobile-lesson.png) |

### Web view

![Web view](docs/screenshots/web-home.png)

### Video demo

> GitHub renders `.mp4`/`.mov`/`.webm` when dropped into the README on the web editor, or you can link a file:

[▶ Watch the demo video](docs/demo.webm)

### Recording your own

- **Screenshots (mobile):** run `npx expo start`, open on a device/Expo Go, then capture the Home, a course, and a lesson screen. Save them as `docs/screenshots/mobile-home.png`, `mobile-course.png`, `mobile-lesson.png`.
- **Screenshot (web):** run `npm run web` and capture the home view as `docs/screenshots/web-home.png`.
- **Video:** record a short flow (browse → open a course → complete a lesson/quiz). Save as `docs/demo.webm` (or `.mp4`) in `docs/`.

## Features

- **17 Courses**: Programming (Python, C++, C#, Go, Swift, VB), Web (Web Dev, Next.js, React Native), Data (SQL, Database), Security (Cybersecurity, Ethical Hacker), Business (Financial Records, Financial Accounting, Operations Management), and Systems (Rust)
- **Interactive Lessons**: Step-by-step lessons with code examples and toggleable code blocks
- **Chapter Quizzes**: Multiple-choice quizzes with instant feedback and review
- **Progress Tracking**: Auto-saves completed lessons and quiz scores locally via AsyncStorage
- **Daily Streaks**: Tracks consecutive days with lesson or quiz activity (once per day, resets after a missed day)
- **Progress Dashboard**: Visual progress bars and per-course completion indicators
- **Profile Screen**: Stats, course breakdown, dark mode toggle, detailed progress report
- **Theme Toggle**: Light/dark mode across all screens
- **Certificates**: View and download PDF certificates on course completion
- **Reusable Components**: ProgressBar, CourseCard, StatCard, LessonListItem
- **Accessibility**: `accessibilityLabel` and `accessibilityRole` on all interactive elements

## Tech Stack

- **Framework**: [Expo](https://expo.dev) (SDK 58) + React Native 0.88 / React 19
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (file-based routing, Stack + Tabs)
- **Icons**: [@expo/vector-icons](https://icons.expo.fyi) (monochrome Feather line icons)
- **Storage**: AsyncStorage (local progress persistence)
- **Build**: EAS Build
- **PDF Generation**: expo-print
- **Testing**: Jest + jest-expo + @testing-library/react-native

## Getting Started

### Prerequisites

- Node.js 18+
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- Android device/emulator (for APK) or Expo Go app

### Development

```bash
# Clone the repo
git clone https://github.com/ogc16/lms-app.git
cd lms-app

# Install dependencies
npm install

# Start dev server (Expo Go by default)
npx expo start
```

> **Opening in Expo Go:** use the QR code from `npx expo start`; it produces an
> `exp://` link. If your phone says “no app can handle this link”, the server was
> started for a development build (`--dev-client`) instead of Expo Go. Run
> `npx expo start --go` to force Expo Go. A development build requires its own
> installed app (and `expo-dev-client`) — it cannot be opened by Expo Go.

### Running Tests

```bash
# Run all tests
npm test

# Run with cache disabled
npx jest --no-cache

# Run a specific test file
npx jest HomeScreen
```

### Build APK

```bash
# Install EAS CLI
npm install -g eas-cli
```
# Build APK (cloud build via EAS)
``` bash
npx eas build --platform android --profile preview
 or eas build --profile preview --platform android

```
# production build
```bash
eas build
```
# local build
```bash
cd android/.gradlew.bat assembleDebug
```

## Courses

| Course | Icon | Chapters |
|--------|------|----------|
| Python | `code` | 7 |
| C++ | `cpu` | 7 |
| Introduction to Cybersecurity | `lock` | 5 |
| Ethical Hacker | `shield` | 5 |
| Go | `compass` | 3 |
| Swift | `wind` | 3 |
| C# | `hash` | 3 |
| Visual Basic | `monitor` | 3 |
| Web Development | `globe` | 4 |
| Database - SQL | `database` | 3 |
| Database Systems | `hard-drive` | 4 |
| Next.js | `triangle` | 4 |
| React Native | `smartphone` | 4 |
| Financial Records | `file-text` | 4 |
| Financial Accounting | `bar-chart-2` | 4 |
| Operations Management | `settings` | 4 |
| Rust | `box` | 3 |

Course icons are monochrome [Feather](https://feathericons.com) line icons; the Icon column lists the Feather icon name used in the app.

## Project Structure

```
app/                      # Expo Router routes (file-based)
├── _layout.js            # Root providers + Stack
├── (tabs)/               # Bottom tabs (Home, Progress, Profile)
├── course/[courseId]/    # Course, lesson, quiz, certificate routes
├── ask.js                # Community Q&A
└── question/[questionId].js
src/
├── __tests__/            # Jest tests (46 tests across 10 suites)
├── components/           # Reusable UI components
├── context/              # Theme + Progress + Community providers
├── data/                 # Course content (17 courses)
├── hooks/                # useOverallStats
├── navigation/           # Router adapters (useLegacyNavigation/useScreenRoute)
├── screens/              # Screen UI (kept presentation-focused)
└── utils/                # streak helpers (nextStreak, hasStudiedToday)
docs/
└── screenshots/          # README media (mobile/web screenshots, demo video)
```

## License

MIT
