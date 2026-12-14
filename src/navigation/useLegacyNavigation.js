import { useMemo } from 'react';
import { useRouter } from 'expo-router';

function segment(value) {
  return encodeURIComponent(String(value ?? ''));
}

function coursePath(courseId) {
  return `/course/${segment(courseId)}`;
}

// Maps the route names used by the screen components (a React Navigation
// convention) to the file-based paths defined under app/.
export function getRouteHref(name, params = {}) {
  switch (name) {
    case 'Home':
      return params?.screen === 'CourseDetail'
        ? coursePath(params.params?.courseId)
        : '/';
    case 'CourseDetail':
      return coursePath(params.courseId);
    case 'Lesson':
      return `${coursePath(params.courseId)}/lesson/${segment(params.chapterId)}/${segment(params.lessonId)}`;
    case 'Quiz':
      return `${coursePath(params.courseId)}/quiz/${segment(params.chapterId)}`;
    case 'Certificate':
      return `${coursePath(params.courseId)}/certificate`;
    case 'AskQuestion':
      return '/ask';
    case 'QuestionDetail':
      return `/question/${segment(params.questionId)}`;
    case 'Progress':
      return '/progress';
    case 'Profile':
      return '/profile';
    default:
      return '/';
  }
}

// Screen components still receive a navigation object shaped like React
// Navigation's. This adapter forwards those calls to Expo Router so the
// screens stay presentation-only and remain easy to test in isolation.
export function useLegacyNavigation() {
  const router = useRouter();

  return useMemo(
    () => ({
      navigate: (name, params) => router.navigate(getRouteHref(name, params)),
      replace: (name, params) => router.replace(getRouteHref(name, params)),
      goBack: () => {
        if (router.canGoBack()) {
          router.back();
        } else {
          router.navigate('/');
        }
      },
      setOptions: () => {},
    }),
    [router]
  );
}
