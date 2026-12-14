import React from 'react';
import ProgressScreen from '../../src/screens/ProgressScreen';
import { useLegacyNavigation } from '../../src/navigation/useLegacyNavigation';

export default function ProgressRoute() {
  const navigation = useLegacyNavigation();
  return <ProgressScreen navigation={navigation} />;
}
