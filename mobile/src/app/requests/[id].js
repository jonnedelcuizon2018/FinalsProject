import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  RefreshControl,
  ScrollView,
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

export default function RequestDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [request, setRequest] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setRequest((await api(`/requests/${id}`)).request);
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  // Reload when coming back from the edit screen.
  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  async function toggleStatus() {
    if (!request) return;

    setSaving(true);
    try {
      const status = request.status === 'resolved' ? 'open' : 'resolved';
      setRequest((await api(`/requests/${id}`, { method: 'PATCH', body: { status } })).request);
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  function confirmDelete() {
    Alert.alert('Delete request', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          setDeleting(true);
          try {
            await api(`/requests/${id}`, { method: 'DELETE' });
            router.back();
          } catch (e) {
            setError(e.message);
            setDeleting(false);
          }
        },
      },
    ]);
  }

  if (loading && !request) {
    return (
      <View style={[s.screen, s.center]}>
        <ActivityIndicator size="large" color={colors.forest} />
        <Text style={s.loadingText}>Loading request…</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={s.screen}
      contentContainerStyle={s.content}
      refreshControl={
        <RefreshControl
          refreshing={loading}
          onRefresh={load}
          tintColor={colors.forest}
          colors={[colors.forest]}
        />
      }
    >
      <ErrorBanner message={error} />

      {request ? (
        <>
          <View style={s.card}>
            <View style={s.metaRow}>
              <Text style={s.eyebrow}>Request #{request.id}</Text>
              <StatusPill status={request.status} />
            </View>
            <Text style={s.detailTitle}>{request.subject}</Text>
            <View style={s.divider} />
            <Text style={s.eyebrow}>Details</Text>
            <Text style={s.detailBody}>
              {request.details || 'No additional details were added to this request.'}
            </Text>
          </View>

          <Button
            title={request.status === 'resolved' ? 'Reopen request' : 'Mark as resolved'}
            icon={request.status === 'resolved' ? 'refresh' : 'checkmark-circle-outline'}
            busy={saving}
            disabled={deleting}
            onPress={toggleStatus}
          />
          <Button
            title="Edit request"
            icon="create-outline"
            variant="secondary"
            disabled={saving || deleting}
            onPress={() =>
              router.push({
                pathname: '/requests/edit',
                params: {
                  id: request.id,
                  subject: request.subject,
                  details: request.details ?? '',
                },
              })
            }
          />
          <Button
            title="Delete request"
            icon="trash-outline"
            variant="danger"
            busy={deleting}
            disabled={saving}
            onPress={confirmDelete}
          />
        </>
      ) : (
        <>
          <EmptyState
            icon="alert-circle-outline"
            title="Request unavailable"
            body="Pull down to refresh, or tap below to try loading this request again."
          />
          <Button title="Try again" variant="secondary" onPress={load} />
        </>
      )}
    </ScrollView>
  );
}
