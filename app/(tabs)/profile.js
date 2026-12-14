import React from 'react';
import ProfileScreen from '../../src/screens/ProfileScreen';
import { useLegacyNavigation } from '../../src/navigation/useLegacyNavigation';

export default function ProfileRoute() {
  const navigation = useLegacyNavigation();
  return <ProfileScreen navigation={navigation} />;
}
