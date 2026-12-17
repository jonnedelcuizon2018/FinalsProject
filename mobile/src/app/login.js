import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../lib/auth';
import { Brand, Button, ErrorBanner, Input, colors, s } from '../lib/ui';

export default function Login() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit() {
    setBusy(true);
    setError('');
    try {
      await signIn('/login', { email: email.trim(), password });
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }

  function fillDemoAccount() {
    setEmail('demo@northgate.test');
    setPassword('Demo1234!');
    setError('');
  }

  return (
    <SafeAreaView style={s.authSafe} edges={['top']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={s.screen}
          contentContainerStyle={s.authScroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={s.authHero}>
            <View style={s.heroGlow} />
            <View style={s.heroGlowSmall} />
            <Brand light />
            <View style={{ gap: 8, marginTop: 24 }}>
              <Text style={s.eyebrowLight}>Northgate account access</Text>
              <Text style={s.authHeroTitle}>
                Your account,{'\n'}behind a <Text style={s.heroAccent}>stronger gate.</Text>
              </Text>
              <Text style={s.heroSubtitle}>
                Sign in securely to manage your Northgate account and requests.
              </Text>
            </View>
          </View>

          <View style={s.authBody}>
            <View style={s.card}>
              <Text style={s.eyebrow}>Welcome back</Text>
              <Text style={s.title}>Sign in to your account</Text>
              <Text style={s.text}>Enter your details to continue to your protected space.</Text>
              <ErrorBanner message={error} />
              <Input
                label="Email address"
                placeholder="you@example.com"
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                autoComplete="email"
                textContentType="emailAddress"
                value={email}
                onChangeText={setEmail}
              />
              <Input
                label="Password"
                placeholder="Enter your password"
                secureTextEntry
                autoCapitalize="none"
                autoComplete="current-password"
                textContentType="password"
                value={password}
                onChangeText={setPassword}
              />
              <Button title="Sign in" icon="arrow-forward" busy={busy} onPress={submit} />
              <Link href="/register" style={s.link}>
                New to Northgate? Create an account
              </Link>
            </View>

            <View style={[s.card, s.demoCard]}>
              <View style={s.demoHeader}>
                <View style={s.demoIcon}>
                  <Ionicons name="sparkles-outline" size={17} color={colors.forest} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={s.textStrong}>Presentation shortcut</Text>
                  <Text style={s.meta}>demo@northgate.test · Demo1234!</Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  onPress={fillDemoAccount}
                  style={({ pressed }) => [s.demoButton, pressed && { opacity: 0.85 }]}
                >
                  <Text style={s.demoButtonText}>Use demo</Text>
                </Pressable>
              </View>
            </View>

            <Text style={s.footerNote}>
              Secured by Laravel Sanctum · Token stored in Expo SecureStore
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
