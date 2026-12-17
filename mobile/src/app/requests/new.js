import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { api } from '../../lib/api';
import { Button, ErrorBanner, Input, s } from '../../lib/ui';

export default function NewRequest() {
  const router = useRouter();
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true);
    setError('');
    try {
      await api('/requests', { method: 'POST', body: { subject, details } });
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
        <Text style={s.eyebrow}>New request</Text>
        <Text style={s.title}>What can Northgate help with?</Text>
        <Text style={s.text}>
          New requests start as Open. You can edit them or mark them resolved at any time.
        </Text>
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
        <Button title="Save request" icon="checkmark" busy={busy} onPress={save} />
      </View>
    </ScrollView>
  );
}
