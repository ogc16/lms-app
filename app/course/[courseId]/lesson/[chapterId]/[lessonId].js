import React from 'react';
import { Stack } from 'expo-router';
import LessonScreen from '../../../../../src/screens/LessonScreen';
import { useLegacyNavigation } from '../../../../../src/navigation/useLegacyNavigation';
import { useScreenRoute } from '../../../../../src/navigation/useScreenRoute';

export default function LessonRoute() {
  const route = useScreenRoute();
  const navigation = useLegacyNavigation();

  return (
    <>
      <Stack.Screen options={{ title: 'Lesson' }} />
      <LessonScreen route={route} navigation={navigation} />
    </>
  );
}
