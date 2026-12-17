import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export const colors = {
  ink: '#0c1a14',
  inkSoft: '#14271f',
  forest: '#1d4936',
  forestLight: '#2d654d',
  lime: '#c9f299',
  limeStrong: '#a9e16d',
  limeSoft: '#eaf6dd',
  paper: '#f6f5ef',
  paperStrong: '#fffefa',
  line: '#e5e4db',
  lineStrong: '#d6d8cf',
  muted: '#747d76',
  mutedLight: '#9aa29b',
  error: '#b53b32',
  errorDark: '#8e2a24',
  errorBg: '#fdf2f0',
  success: '#2c6548',
  white: '#ffffff',
  glow: 'rgba(201, 242, 153, 0.12)',
};

const displayFont = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia' });

export function Brand({ light = false, compact = false, style }) {
  return (
    <View style={[s.brand, style]}>
      <View
        style={[
          s.brandMark,
          compact && s.brandMarkCompact,
          { backgroundColor: light ? colors.lime : colors.forest },
        ]}
      >
        <Ionicons
          name="shield-checkmark-outline"
          size={compact ? 17 : 21}
          color={light ? colors.forest : colors.lime}
        />
      </View>
      <View style={s.brandType}>
        <Text
          style={[
            s.brandName,
            compact && { fontSize: 18 },
            light && { color: colors.paperStrong },
          ]}
        >
          northgate
        </Text>
        {!compact ? (
          <Text style={[s.brandTagline, light && { color: colors.lime }]}>account access</Text>
        ) : null}
      </View>
    </View>
  );
}

const buttonVariants = {
  primary: { backgroundColor: colors.forest, borderColor: colors.forest, color: colors.paperStrong },
  secondary: { backgroundColor: colors.paperStrong, borderColor: colors.lineStrong, color: colors.ink },
  danger: { backgroundColor: colors.errorBg, borderColor: '#efcdc9', color: colors.errorDark },
};

export function Button({ title, onPress, busy, disabled, variant = 'primary', icon }) {
  const palette = buttonVariants[variant] ?? buttonVariants.primary;
  const inactive = Boolean(busy || disabled);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: inactive, busy: Boolean(busy) }}
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [
        s.button,
        { backgroundColor: palette.backgroundColor, borderColor: palette.borderColor },
        pressed && !inactive && { opacity: 0.86 },
        inactive && { opacity: 0.6 },
      ]}
    >
      {busy ? (
        <ActivityIndicator color={palette.color} />
      ) : (
        <>
          {icon ? <Ionicons name={icon} size={18} color={palette.color} /> : null}
          <Text style={[s.buttonText, { color: palette.color }]}>{title}</Text>
        </>
      )}
    </Pressable>
  );
}

export function Input({ label, error, style, onFocus, onBlur, ...props }) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={s.field}>
      {label ? <Text style={s.inputLabel}>{label}</Text> : null}
      <TextInput
        placeholderTextColor={colors.mutedLight}
        selectionColor={colors.forest}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        style={[
          s.input,
          focused && s.inputFocused,
          error && s.inputError,
          props.multiline && s.inputMultiline,
          style,
        ]}
        {...props}
      />
      {error ? <Text style={s.fieldError}>{error}</Text> : null}
    </View>
  );
}

export function ErrorBanner({ message }) {
  if (!message) return null;

  return (
    <View style={s.errorBanner} accessibilityRole="alert">
      <Ionicons name="alert-circle" size={18} color={colors.error} />
      <Text style={s.errorBannerText}>{message}</Text>
    </View>
  );
}

export function StatusPill({ status }) {
  const resolved = status === 'resolved';

  return (
    <View style={[s.statusPill, resolved ? s.statusPillResolved : s.statusPillOpen]}>
      <View style={[s.statusDot, { backgroundColor: resolved ? colors.lime : colors.forest }]} />
      <Text style={[s.statusText, { color: resolved ? colors.lime : colors.forest }]}>
        {resolved ? 'Resolved' : 'Open'}
      </Text>
    </View>
  );
}

export function EmptyState({ icon = 'file-tray-outline', title, body }) {
  return (
    <View style={[s.card, s.emptyState]}>
      <View style={s.emptyIcon}>
        <Ionicons name={icon} size={26} color={colors.forest} />
      </View>
      <Text style={s.emptyTitle}>{title}</Text>
      <Text style={[s.text, { textAlign: 'center' }]}>{body}</Text>
    </View>
  );
}

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  content: { padding: 18, paddingBottom: 34, gap: 14 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },

  // Brand
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandMark: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  brandMarkCompact: { width: 32, height: 32, borderRadius: 10 },
  brandType: { gap: 1 },
  brandName: { fontSize: 22, fontWeight: '800', letterSpacing: -0.6, color: colors.ink },
  brandTagline: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: colors.muted,
  },

  // Auth
  authSafe: { flex: 1, backgroundColor: colors.forest },
  authScroll: { paddingBottom: 28 },
  authHero: {
    backgroundColor: colors.forest,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
    gap: 8,
  },
  authHeroTitle: {
    fontFamily: displayFont,
    fontSize: 32,
    lineHeight: 38,
    color: colors.paperStrong,
    fontWeight: '600',
  },
  heroAccent: { color: colors.lime, fontStyle: 'italic' },
  authBody: { paddingHorizontal: 18, paddingTop: 18, paddingBottom: 28, gap: 14 },
  demoCard: { backgroundColor: colors.limeSoft, borderColor: '#d9ebc6', padding: 12, gap: 0 },
  demoHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  demoIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: colors.paperStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  demoButton: {
    backgroundColor: colors.forest,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  demoButtonText: { color: colors.paperStrong, fontSize: 12.5, fontWeight: '800' },

  // Hero panels
  heroPanel: { backgroundColor: colors.forest, borderRadius: 20, padding: 18, overflow: 'hidden', gap: 10 },
  heroGlow: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: colors.glow,
    right: -70,
    top: -90,
  },
  heroGlowSmall: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(201, 242, 153, 0.07)',
    left: -45,
    bottom: -70,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.forestLight,
  },
  eyebrowLight: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.lime,
  },
  heroTitle: {
    fontFamily: displayFont,
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '600',
    color: colors.paperStrong,
  },
  heroSubtitle: { fontSize: 14.5, lineHeight: 21, color: 'rgba(255, 254, 250, 0.78)' },
  heroStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 254, 250, 0.14)',
  },
  heroStat: { flex: 1 },
  heroStatValue: { fontFamily: displayFont, fontSize: 24, fontWeight: '700', color: colors.lime },
  heroStatLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: 'rgba(255, 254, 250, 0.7)',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  heroStatDivider: {
    width: 1,
    height: 34,
    backgroundColor: 'rgba(255, 254, 250, 0.14)',
    marginHorizontal: 14,
  },

  // Cards & text
  card: {
    backgroundColor: colors.paperStrong,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 16,
    gap: 10,
  },
  title: { fontSize: 19, fontWeight: '700', color: colors.ink, lineHeight: 25 },
  detailTitle: {
    fontFamily: displayFont,
    fontSize: 25,
    lineHeight: 31,
    fontWeight: '600',
    color: colors.ink,
  },
  text: { fontSize: 15, lineHeight: 21, color: colors.muted },
  textStrong: { fontSize: 15, lineHeight: 21, color: colors.ink, fontWeight: '700' },
  meta: { fontSize: 12.5, lineHeight: 17, color: colors.mutedLight, fontWeight: '600' },
  detailBody: { fontSize: 15.5, lineHeight: 23, color: colors.inkSoft },
  link: {
    fontSize: 14.5,
    lineHeight: 20,
    color: colors.forest,
    fontWeight: '700',
    textAlign: 'center',
    paddingVertical: 6,
  },
  footerNote: { fontSize: 12.5, lineHeight: 18, color: colors.mutedLight, textAlign: 'center' },
  divider: { height: 1, backgroundColor: colors.line },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },

  // Forms
  field: { gap: 6 },
  inputLabel: { fontSize: 13, fontWeight: '700', color: colors.inkSoft },
  input: {
    backgroundColor: colors.white,
    color: colors.ink,
    borderWidth: 1,
    borderColor: colors.lineStrong,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  inputFocused: { borderColor: colors.forest, borderWidth: 1.5 },
  inputError: { borderColor: colors.error },
  inputMultiline: { minHeight: 120, textAlignVertical: 'top' },
  fieldError: { fontSize: 13, color: colors.error },
  hint: { fontSize: 12.5, lineHeight: 18, color: colors.muted },
  button: {
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonText: { fontSize: 15.5, fontWeight: '700' },

  // Errors
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: colors.errorBg,
    borderWidth: 1,
    borderColor: '#f1d3cf',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  errorBannerText: { flex: 1, color: colors.errorDark, fontSize: 14, lineHeight: 20, fontWeight: '600' },
  error: { color: colors.error, fontSize: 14.5, lineHeight: 20 },

  // Filters
  filterRow: { flexDirection: 'row', gap: 8 },
  chip: {
    flex: 1,
    paddingVertical: 9,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: colors.paperStrong,
    borderWidth: 1,
    borderColor: colors.lineStrong,
    alignItems: 'center',
  },
  chipActive: { backgroundColor: colors.forest, borderColor: colors.forest },
  chipText: { fontSize: 13.5, fontWeight: '700', color: colors.ink },
  chipTextActive: { color: colors.paperStrong },

  // Request list
  requestCard: { gap: 10 },
  requestCardTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  requestCardBody: { flex: 1, gap: 4 },
  requestCardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 10,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: 999,
  },
  statusPillOpen: { backgroundColor: colors.limeSoft },
  statusPillResolved: { backgroundColor: colors.forest },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  statusText: { fontSize: 11.5, fontWeight: '800', letterSpacing: 0.3 },

  // Details & profile
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
    paddingVertical: 2,
  },
  detailLabel: { fontSize: 13.5, color: colors.muted },
  detailValue: {
    flexShrink: 1,
    fontSize: 14.5,
    color: colors.ink,
    fontWeight: '700',
    textAlign: 'right',
  },
  profileHero: {
    backgroundColor: colors.forest,
    borderRadius: 20,
    padding: 18,
    overflow: 'hidden',
    gap: 14,
  },
  profileTop: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: colors.lime,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: displayFont, fontSize: 22, fontWeight: '700', color: colors.forest },
  profileName: { fontSize: 21, lineHeight: 27, fontWeight: '700', color: colors.paperStrong },
  profileEmail: { fontSize: 13.5, color: 'rgba(255, 254, 250, 0.72)' },
  verifiedPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 254, 250, 0.1)',
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  verifiedText: { fontSize: 12, fontWeight: '700', color: colors.lime },
  sessionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.limeSoft,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginTop: 2,
  },

  // Empty state
  emptyState: { alignItems: 'center', paddingVertical: 30, gap: 8, marginTop: 4 },
  emptyIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: colors.limeSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  emptyTitle: { fontSize: 17, fontWeight: '700', color: colors.ink, textAlign: 'center' },
  loadingText: { fontSize: 14, color: colors.muted, fontWeight: '600' },
});
