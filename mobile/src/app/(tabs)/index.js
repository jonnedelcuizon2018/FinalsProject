import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  Text,
  View,
} from 'react-native';
import { api } from '../../lib/api';
import {
  Button,
  EmptyState,
  ErrorBanner,
  StatusPill,
  colors,
  s,
} from '../../lib/ui';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'open', label: 'Open' },
  { key: 'resolved', label: 'Resolved' },
];

const EMPTY_COPY = {
  all: {
    title: 'No requests yet',
    body: 'Tap New request to send your first Northgate request.',
  },
  open: {
    title: 'Nothing open',
    body: 'Every request has been resolved. Create a new one any time.',
  },
  resolved: {
    title: 'No resolved requests',
    body: 'Requests you mark as resolved will appear here.',
  },
};

export default function Requests() {
  const router = useRouter();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  const load = useCallback(async () => {
    try {
      const data = await api('/requests');
      setRequests(data.requests ?? []);
      setError('');
    } catch (e) {
      setError(e.message || 'Could not load requests.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Reload every time this screen is shown again.
  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  async function refresh() {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }

  const shown = useMemo(
    () => (filter === 'all' ? requests : requests.filter((item) => item.status === filter)),
    [filter, requests],
  );
  const openCount = requests.filter((item) => item.status === 'open').length;
  const resolvedCount = requests.length - openCount;
  const emptyCopy = EMPTY_COPY[filter];

  if (loading) {
    return (
      <View style={[s.screen, s.center]}>
        <ActivityIndicator size="large" color={colors.forest} />
        <Text style={s.loadingText}>Loading requests…</Text>
      </View>
    );
  }

  return (
    <View style={s.screen}>
      <FlatList
        data={shown}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={s.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={colors.forest}
            colors={[colors.forest]}
          />
        }
        ListHeaderComponent={
          <View style={{ gap: 14 }}>
            <View style={s.heroPanel}>
              <View style={s.heroGlow} />
              <View style={s.heroGlowSmall} />
              <Text style={s.eyebrowLight}>Northgate requests</Text>
              <Text style={s.heroTitle}>Keep every follow-up in one protected place.</Text>
              <Text style={s.heroSubtitle}>
                Create a request, track its status, and mark it resolved when it is handled.
              </Text>
              <View style={s.heroStatsRow}>
                <View style={s.heroStat}>
                  <Text style={s.heroStatValue}>{openCount}</Text>
                  <Text style={s.heroStatLabel}>Open</Text>
                </View>
                <View style={s.heroStatDivider} />
                <View style={s.heroStat}>
                  <Text style={s.heroStatValue}>{resolvedCount}</Text>
                  <Text style={s.heroStatLabel}>Resolved</Text>
                </View>
              </View>
            </View>

            <Button title="New request" icon="add" onPress={() => router.push('/requests/new')} />

            <View style={s.filterRow}>
              {FILTERS.map((item) => {
                const active = filter === item.key;
                return (
                  <Pressable
                    key={item.key}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    onPress={() => setFilter(item.key)}
                    style={[s.chip, active && s.chipActive]}
                  >
                    <Text style={[s.chipText, active && s.chipTextActive]}>{item.label}</Text>
                  </Pressable>
                );
              })}
            </View>

            <ErrorBanner message={error ? `${error} Pull down to retry.` : ''} />
          </View>
        }
        ListEmptyComponent={
          error ? null : (
            <EmptyState icon="file-tray-outline" title={emptyCopy.title} body={emptyCopy.body} />
          )
        }
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push(`/requests/${item.id}`)}
            style={({ pressed }) => [
              s.card,
              s.requestCard,
              pressed && { opacity: 0.86 },
            ]}
          >
            <View style={s.requestCardTop}>
              <View style={s.requestCardBody}>
                <Text style={s.title}>{item.subject}</Text>
                {item.details ? (
                  <Text style={s.text} numberOfLines={2}>
                    {item.details}
                  </Text>
                ) : null}
              </View>
              <StatusPill status={item.status} />
            </View>
            <View style={s.requestCardFooter}>
              <Text style={s.meta}>Request #{item.id}</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.mutedLight} />
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}
