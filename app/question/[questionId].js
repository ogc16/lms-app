import React from 'react';
import { Stack } from 'expo-router';
import QuestionDetailScreen from '../../src/screens/QuestionDetailScreen';
import { useScreenRoute } from '../../src/navigation/useScreenRoute';

export default function QuestionDetailRoute() {
  const route = useScreenRoute();

  return (
    <>
      <Stack.Screen options={{ title: 'Question' }} />
      <QuestionDetailScreen route={route} />
    </>
  );
}
