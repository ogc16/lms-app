import React from 'react';
import { Stack } from 'expo-router';
import CertificateScreen from '../../../src/screens/CertificateScreen';
import { useLegacyNavigation } from '../../../src/navigation/useLegacyNavigation';
import { useScreenRoute } from '../../../src/navigation/useScreenRoute';

export default function CertificateRoute() {
  const route = useScreenRoute();
  const navigation = useLegacyNavigation();

  return (
    <>
      <Stack.Screen options={{ title: 'Certificate', headerStyle: { backgroundColor: '#5e0e08' } }} />
      <CertificateScreen route={route} navigation={navigation} />
    </>
  );
}
