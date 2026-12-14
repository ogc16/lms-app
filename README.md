# 📚 MyLec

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

- **24 Courses**: Programming (Python, C++, C#, Go, Swift, VB, OOP), Web (Web Dev, Web App Dev, Next.js, React Native), Data (SQL, Database, GIS), Security (Cybersecurity, Ethical Hacker), Business (Financial Records, Financial Accounting, Operations Management), Math (Calculus), Engineering (Software Engineering, OOAD, Mobile Computing), and IT Core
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
| Python | 🐍 | 7 |
| C++ | ⚡ | 7 |
| Introduction to Cybersecurity | 🔒 | 5 |
| Ethical Hacker | 🛡️ | 5 |
| BIT Core Units | 🎓 | 8 |
| Go | 💙 | 3 |
| Swift | 🕊️ | 3 |
| C# | 🔷 | 3 |
| Visual Basic | 💠 | 3 |
| Web Development | 🌐 | 4 |
| Web Application Development | 🌍 | 4 |
| Database - SQL | 🗄️ | 3 |
| Database Systems | 🗃️ | 4 |
| GIS | 🗺️ | 4 |
| Next.js | ▲ | 4 |
| React Native | 📱 | 4 |
| Calculus | ∫ | 5 |
| Object-Oriented Programming | 🔵 | 4 |
| Object-Oriented Analysis & Design | 📐 | 4 |
| Software Engineering | 🧩 | 4 |
| Mobile Computing | 📲 | 4 |
| Financial Records | 💰 | 4 |
| Financial Accounting | 📊 | 4 |
| Operations Management | ⚙️ | 4 |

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
├── data/                 # Course content (24 courses)
├── hooks/                # useOverallStats
├── navigation/           # Router adapters (useLegacyNavigation/useScreenRoute)
├── screens/              # Screen UI (kept presentation-focused)
└── utils/                # streak helpers (nextStreak, hasStudiedToday)
docs/
└── screenshots/          # README media (mobile/web screenshots, demo video)
```

## License

MIT
