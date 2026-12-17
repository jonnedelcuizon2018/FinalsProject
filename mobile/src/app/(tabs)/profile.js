import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useAuth } from '../../lib/auth';
import { Button, ErrorBanner, colors, s } from '../../lib/ui';

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean).slice(0, 2);
  if (parts.length === 0) return 'NG';
  return parts.map((part) => part[0]).join('').toUpperCase();
}

export default function Profile() {
  const { user, logout } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleLogout() {
    setBusy(true);
    setError('');
    try {
      await logout();
    } catch (e) {
      setError(e.message || 'Could not sign out.');
      setBusy(false);
    }
  }

  const accountId = String(user?.id ?? '').padStart(4, '0');

  return (
    <ScrollView style={s.screen} contentContainerStyle={s.content}>
      <View style={s.profileHero}>
        <View style={s.heroGlow} />
        <View style={s.profileTop}>
          <View style={s.avatar}>
            <Text style={s.avatarText}>{getInitials(user?.name)}</Text>
          </View>
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={s.eyebrowLight}>Northgate member</Text>
            <Text style={s.profileName}>{user?.name}</Text>
            <Text style={s.profileEmail}>{user?.email}</Text>
          </View>
        </View>
        <View style={s.verifiedPill}>
          <Ionicons name="shield-checkmark" size={14} color={colors.lime} />
          <Text style={s.verifiedText}>Protected session active</Text>
        </View>
      </View>

      <View style={s.card}>
        <Text style={s.eyebrow}>Account details</Text>
        <View style={s.detailRow}>
          <Text style={s.detailLabel}>Full name</Text>
          <Text style={s.detailValue}>{user?.name}</Text>
        </View>
        <View style={s.divider} />
        <View style={s.detailRow}>
          <Text style={s.detailLabel}>Email address</Text>
          <Text style={s.detailValue}>{user?.email}</Text>
        </View>
        <View style={s.divider} />
        <View style={s.detailRow}>
          <Text style={s.detailLabel}>Account ID</Text>
          <Text style={s.detailValue}>#{accountId}</Text>
        </View>
      </View>

      <View style={s.card}>
        <Text style={s.eyebrow}>Session security</Text>
        <Text style={s.text}>
          Your personal access token is kept in Expo SecureStore on this phone and is revoked
          on the server when you sign out.
        </Text>
        <View style={s.sessionRow}>
          <Ionicons name="key-outline" size={16} color={colors.forest} />
          <Text style={[s.textStrong, { color: colors.forest }]}>Laravel Sanctum token</Text>
        </View>
      </View>

      <ErrorBanner message={error} />
      <Button
        title="Sign out"
        icon="log-out-outline"
        variant="danger"
        busy={busy}
        onPress={handleLogout}
      />
      <Text style={s.footerNote}>Northgate · account access · Laravel Sanctum + Expo</Text>
    </ScrollView>
  );
}
