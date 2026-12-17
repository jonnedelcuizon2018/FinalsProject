import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { api } from '../../lib/api';
import { Button, ErrorBanner, Input, s } from '../../lib/ui';

export default function EditRequest() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [subject, setSubject] = useState(params.subject ?? '');
  const [details, setDetails] = useState(params.details ?? '');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true);
    setError('');
    try {
      await api(`/requests/${params.id}`, {
        method: 'PATCH',
        body: { subject, details },
      });
      router.back();
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }

  return (
    <ScrollView
      style={s.screen}
      contentContainerStyle={s.content}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
    >
      <View style={s.card}>
        <Text style={s.eyebrow}>Request #{params.id}</Text>
        <Text style={s.title}>Update your request</Text>
        <Text style={s.text}>Change the subject or details, then save your changes.</Text>
      </View>

      <View style={s.card}>
        <ErrorBanner message={error} />
        <Input
          label="Subject"
          placeholder="e.g. Enable two-factor authentication"
          value={subject}
          onChangeText={setSubject}
        />
        <Input
          label="Details (optional)"
          placeholder="Add context, dates, or anything helpful."
          multiline
          value={details}
          onChangeText={setDetails}
        />
        <Button title="Save changes" icon="checkmark" busy={busy} onPress={save} />
      </View>
    </ScrollView>
  );
}
