import { StyleSheet, Platform } from 'react-native';

const COLORS = {
  appBg: '#F6F7F9',
  CRIMSON : '#D70F2F',
  accent: '#D70F2F',
  textDark: '#1F1F1F',
  textMuted: '#616161',
  inputBg: '#FFFFFF',
  inputBorder: '#E6E6E6',
  footer: '#9E9E9E',
  shadow: '#000000',
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.appBg,
  },
  flex: { flex: 1 },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 18,
  },
  header: {
    paddingTop: 4,
    paddingBottom: 18,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  illusImage: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
  headerGlyph: {
    fontSize: 16,
    marginRight: 8,
    color: COLORS.accent,
  },
  headerText: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.accent,
    letterSpacing: 0.8,
    marginLeft: 18,
  },
  subtitle: {
    marginTop: 8,
    marginBottom: 28,
    fontSize: 14,
    color: COLORS.textMuted,
    fontWeight: '400',
  },
  inputWrapper: {
    position: 'relative',
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    paddingLeft: 44,
    paddingRight: 16,
    justifyContent: 'center',
    marginBottom: 22,
  },
  inputIcon: {
    position: 'absolute',
    left: 16,
    top: '50%',
    transform: [{ translateY: -10 }],
    fontSize: 16,
    color: '#757575',
  },
  input: {
    fontSize: 15,
    color: COLORS.textDark,
    paddingVertical: 0,
  },
  ctaButton: {
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.accent,
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
  },
  ctaDisabled: {
    opacity: 0.7,
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: 18,
    paddingBottom: Platform.select({ ios: 8, android: 16 }),
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.footer,
    textAlign: 'center',
  },
    errorText: {
    fontSize: 12,
    color: COLORS.accent,
    marginBottom: 16,
    textAlign: 'center',
  },
  // phoneIcon: {
  //   width: 20, // Adjust based on your image size
  //   height: 20, // Adjust based on your image size
  // },
});