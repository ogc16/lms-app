import React from 'react';
import { Stack } from 'expo-router';
import AskQuestionScreen from '../src/screens/AskQuestionScreen';
import { useLegacyNavigation } from '../src/navigation/useLegacyNavigation';

export default function AskQuestionRoute() {
  const navigation = useLegacyNavigation();

  return (
    <>
      <Stack.Screen options={{ title: 'Community Q&A' }} />
      <AskQuestionScreen navigation={navigation} />
    </>
  );
}
