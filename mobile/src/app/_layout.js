import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Text, View } from 'react-native';
import { AuthProvider, useAuth } from '../lib/auth';
import { Brand, Button, ErrorBanner, colors, s } from '../lib/ui';

function Screens() {
  const { user, loading, error, restore } = useAuth();

  if (loading) {
    return (
      <View style={[s.screen, s.center]}>
        <StatusBar style="dark" />
        <Brand />
        <ActivityIndicator size="large" color={colors.forest} />
        <Text style={s.loadingText}>Restoring your secure session…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[s.screen, s.center]}>
        <StatusBar style="dark" />
        <Brand />
        <ErrorBanner message={error} />
        <Button title="Try again" onPress={restore} />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.forest },
          headerTintColor: colors.paperStrong,
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.paper },
        }}
      >
        <Stack.Protected guard={!!user}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="requests/new" options={{ title: 'New request' }} />
          <Stack.Screen name="requests/edit" options={{ title: 'Edit request' }} />
          <Stack.Screen name="requests/[id]" options={{ title: 'Request details' }} />
        </Stack.Protected>
        <Stack.Protected guard={!user}>
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="register" options={{ headerShown: false }} />
        </Stack.Protected>
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <Screens />
    </AuthProvider>
  );
}
