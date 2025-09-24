// src/screens/auth/ChangeMPINScreen/ChangeMPINScreen.styles.ts
import { Platform, StyleSheet } from 'react-native';

const CRIMSON = '#D70F2F';
const TEXT = '#1E1E24';
const MUTED = '#6C6C74';
const FIELD_BG = '#F8F9FB';
const BORDER = '#E8E8EF';
const FOOTER = '#9E9E9E';
const WHITE = '#FFFFFF';
const SUCCESS = '#21A35B';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: WHITE },
  content: { flex: 1 },

  header: {
    backgroundColor: '#D70F2F',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems:'flex-end',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    height:90,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
    backButton: {
    marginRight: 12,
  },

  backIcon: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    color: MUTED,
    lineHeight: 20,
    marginTop: 10,
    marginLeft:15
  },

  formContainer: { paddingHorizontal: 20, paddingTop: 18 },
  fieldContainer: { marginBottom: 16 },
  fieldLabel: {
    fontSize: 12,
    color: MUTED,
    marginBottom: 8,
    letterSpacing: 0.6,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    height: 54,
    paddingHorizontal: 14,
    backgroundColor: FIELD_BG,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: '#000',
    shadowOpacity: Platform.select({ ios: 0.06, android: 0 }),
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 1,
  },
  inputContainerFocused: {
    borderColor: CRIMSON,
    backgroundColor: '#FFF7F8',
    elevation: 2,
    shadowOpacity: Platform.select({ ios: 0.08, android: 0 }),
  },
  inputIcon: { marginRight: 10 },
   inputIconImg: { 
    width: 20,
    height: 20,
    resizeMode: 'contain', },
  input: {
    flex: 1,
    fontSize: 16,
    color: TEXT,
    letterSpacing: 6,
    paddingVertical: Platform.select({ ios: 10, android: 8 }),
  },
  eyeIcon: { paddingLeft: 8, paddingVertical: 8 },

  buttonContainer: { marginTop: 8 },
  buttonWrap: { marginTop: 18 },
  button: {
    height: 56,
    borderRadius: 28,
    backgroundColor: CRIMSON,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: CRIMSON,
    shadowOpacity: 0.22,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  buttonText: {
    color: WHITE,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.6,
  },

  footer: {
    marginTop: 'auto',
    paddingTop: 16,
    paddingBottom: Platform.select({ ios: 8, android: 16 }),
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    lineHeight: 16,
    color: FOOTER,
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
    backgroundColor: WHITE,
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
  modalMsgSuccess: { color: SUCCESS },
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
  modalBtnText: { color: WHITE, fontSize: 15, fontWeight: '800' },
});
