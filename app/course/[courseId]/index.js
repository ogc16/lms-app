import React from 'react';
import { Stack } from 'expo-router';
import CourseDetailScreen from '../../../src/screens/CourseDetailScreen';
import { coursesMap } from '../../../src/data/courses';
import { useLegacyNavigation } from '../../../src/navigation/useLegacyNavigation';
import { useScreenRoute } from '../../../src/navigation/useScreenRoute';

export default function CourseDetailRoute() {
  const route = useScreenRoute();
  const navigation = useLegacyNavigation();
  const course = coursesMap[route.params.courseId];

  return (
    <>
      <Stack.Screen
        options={{
          title: course?.title || 'Course',
          headerStyle: { backgroundColor: course?.color || '#2C3E50' },
        }}
      />
      <CourseDetailScreen route={route} navigation={navigation} />
    </>
  );
}
