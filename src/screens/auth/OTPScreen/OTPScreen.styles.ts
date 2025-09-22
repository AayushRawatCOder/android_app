import { Platform, StyleSheet } from 'react-native';

const CRIMSON = '#D70F2F';
const TEXT_DARK = '#1C1B1F';
const TEXT_MUTED = '#6B6B6B';
const BG = '#FFFFFF';
const CARD_BG = '#FFFFFF';
const LINE_DARK = '#14121E';
const LINE_MUTED = '#C9C9CF';
const TIMER = '#E77833';
const ERROR = '#FF3B30';
const footer= '#9E9E9E';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  header: {
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  titleIcon: {
    width: 28,
    height: 28,
    borderRadius: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: CRIMSON,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  subtitle: {
    marginTop:40,
    fontSize: 14,
    color: TEXT_DARK,
    lineHeight: 20,
    fontWeight: '600',
  },
  formContainer: {
    marginTop: 30,
    width: '100%',
    backgroundColor: CARD_BG,
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4, 
  },
  inputLabel: {
    fontSize: 12,
    color: TEXT_MUTED,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inputLabelError: {
    color: ERROR,
  },
  errorText: {
    fontSize: 12,
    color: ERROR,
    marginBottom: 8,
    textAlign: 'center',
  },
  otpWrapper: {
    width: '100%',
    backgroundColor: '#F7F7F9',
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 14,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2, 
    marginBottom: 12,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  slot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  slotActive: {
    backgroundColor: '#FFE6E8',
  },
  slotError: {
    backgroundColor: '#FFF1F0',
    borderColor: ERROR,
    borderWidth: 1,
  },
  baseline: {
    width: '80%',
    height: 2,
    borderRadius: 1,
    backgroundColor: LINE_DARK,
  },
  baselineMuted: {
    backgroundColor: LINE_MUTED,
  },
  baselineFilled: {
    backgroundColor: LINE_DARK,
  },
  baselineActive: {
    backgroundColor: CRIMSON,
    transform: [{ scaleX: 1.1 }],
  },
  baselineError: {
    backgroundColor: ERROR,
  },
  digit: {
    fontSize: 22,
    fontWeight: '700',
    color: LINE_DARK,
    transform: [{ translateY: -2 }],
  },
  digitActive: {
    color: CRIMSON,
  },
  digitError: {
    color: ERROR,
  },
  digitFilled: {
    color: LINE_DARK,
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  resendRow: {
    marginTop: 6,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  resendText: {
    fontSize: 13,
    color: TEXT_MUTED,
  },
  resendLink: {
    fontSize: 13,
    color: CRIMSON,
    fontWeight: '700',
  },
  resendLinkDisabled: {
    color: TEXT_MUTED,
    opacity: 0.6,
  },
  timer: {
    fontSize: 13,
    color: TIMER,
    marginLeft: 6,
    fontWeight: '600',
  },
  button: {
    marginTop: 18,
    height: 54,
    borderRadius: 27,
    backgroundColor: CRIMSON,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#D70F2F',
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  buttonDisabled: {
    backgroundColor: '#E5E5EA',
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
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
    color: footer,
    textAlign: 'center',
  },
});