import React from 'react';
import HomeScreen from '../../src/screens/HomeScreen';
import { useLegacyNavigation } from '../../src/navigation/useLegacyNavigation';

export default function HomeRoute() {
  const navigation = useLegacyNavigation();
  return <HomeScreen navigation={navigation} />;
}
