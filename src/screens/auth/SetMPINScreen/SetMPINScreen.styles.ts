import { Platform, StyleSheet } from 'react-native';

const CRIMSON = '#D70F2F';
const TEXT = '#1E1E24';
const MUTED = '#6C6C74';
const FIELD_BG = '#F7F7F9';
const BORDER = '#E6E6EB';
const footer= '#9E9E9E';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { flex: 1, paddingHorizontal: 20, paddingVertical: 24 },
  header: { marginTop: 8, marginBottom: 18 },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  illusImage: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
  headerIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIconText: { fontSize: 16, color: CRIMSON },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: CRIMSON,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  subtitle: {
    fontSize: 15,
    color: TEXT,
    lineHeight: 18,
    marginTop: 40,
    fontWeight: 800,
  },

  formContainer: { marginTop: 8 },
  fieldContainer: { marginBottom: 16 },
  fieldLabel: {
    fontSize: 12,
    color: MUTED,
    marginBottom: 8,
    textTransform: 'uppercase',
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 26,
    height: 52,
    paddingHorizontal: 14,
    backgroundColor: FIELD_BG,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  inputIcon: { marginRight: 10 },
  inputIconImg: { 
    width: 20,
    height: 20,
    resizeMode: 'contain', },
  input: { flex: 1, fontSize: 15, color: TEXT, letterSpacing: 4 },

  eyeIcon: { paddingLeft: 12, paddingVertical: 8 },
  eyeIconText: { fontSize: 16, color: MUTED },

  buttonWrap: { marginTop: 18 },
  button: {
    height: 54,
    borderRadius: 28,
    backgroundColor: CRIMSON,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: CRIMSON,
    shadowOpacity: 0.25,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    textTransform: 'uppercase',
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
      color: footer,
      textAlign: 'center',
    },

  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 22,
    paddingVertical: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  modalEmoji: { fontSize: 56, marginBottom: 12 },
  modalTitle: { fontSize: 18, fontWeight: '800', color: TEXT, marginBottom: 6 },
  modalMsg: {
    fontSize: 13,
    color: MUTED,
    textAlign: 'center',
    marginBottom: 18,
  },
  modalMsgSuccess: { color: '#21A35B' },
  modalBtn: {
    alignSelf: 'stretch',
    height: 48,
    borderRadius: 24,
    backgroundColor: CRIMSON,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: CRIMSON,
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  modalBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
});
