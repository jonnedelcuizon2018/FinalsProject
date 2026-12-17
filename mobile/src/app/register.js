import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../lib/auth';
import { Brand, Button, ErrorBanner, Input, colors, s } from '../lib/ui';

export default function Register() {
  const { signIn } = useAuth();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  function updateField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit() {
    setBusy(true);
    setError('');
    try {
      await signIn('/register', { ...form, email: form.email.trim() });
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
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
              <Text style={s.eyebrowLight}>Create your account</Text>
              <Text style={s.authHeroTitle}>
                Make yourself{'\n'}
                <Text style={s.heroAccent}>at home.</Text>
              </Text>
              <Text style={s.heroSubtitle}>
                Two minutes to set up. One secure place for your account and requests.
              </Text>
            </View>
          </View>

          <View style={s.authBody}>
            <View style={s.card}>
              <Text style={s.eyebrow}>Join Northgate</Text>
              <Text style={s.title}>Create your account</Text>
              <Text style={s.text}>
                Your password is hashed by Laravel before it is stored.
              </Text>
              <ErrorBanner message={error} />
              <Input
                label="Full name"
                placeholder="Alex Morgan"
                autoCapitalize="words"
                autoComplete="name"
                textContentType="name"
                value={form.name}
                onChangeText={(value) => updateField('name', value)}
              />
              <Input
                label="Email address"
                placeholder="you@example.com"
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                autoComplete="email"
                textContentType="emailAddress"
                value={form.email}
                onChangeText={(value) => updateField('email', value)}
              />
              <Input
                label="Password"
                placeholder="Create a password"
                secureTextEntry
                autoCapitalize="none"
                autoComplete="new-password"
                textContentType="newPassword"
                value={form.password}
                onChangeText={(value) => updateField('password', value)}
              />
              <Text style={s.hint}>Use at least 8 characters with one letter and one number.</Text>
              <Input
                label="Confirm password"
                placeholder="Repeat password"
                secureTextEntry
                autoCapitalize="none"
                autoComplete="new-password"
                textContentType="newPassword"
                value={form.password_confirmation}
                onChangeText={(value) => updateField('password_confirmation', value)}
              />
              <Button title="Create account" icon="arrow-forward" busy={busy} onPress={submit} />
              <Link href="/login" style={s.link}>
                Already have an account? Sign in
              </Link>
            </View>

            <View style={s.sessionRow}>
              <Ionicons name="shield-checkmark-outline" size={16} color={colors.forest} />
              <Text style={[s.meta, { flex: 1, color: colors.forest }]}>
                Your session stays signed in on this phone using Expo SecureStore.
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
