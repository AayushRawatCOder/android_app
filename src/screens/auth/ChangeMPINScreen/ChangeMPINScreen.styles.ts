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
  content: { flex: 1, paddingBottom: 20 },

  header: {
    backgroundColor: CRIMSON,
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'flex-end',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
    height: 90,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  title: {
    color: WHITE,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginLeft: 10,
  },
  backButton: {
    padding: 8,
  },
  backIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  subtitle: {
    fontSize: 16,
    color: "#000",
    lineHeight: 22,
    marginTop: 12,
    marginLeft: 28,
    // marginRight: -30,
    // textAlign: 'center',
    fontWeight:'500'
  },

  illusImage: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
  },
  headerIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  formContainer: { paddingHorizontal: 24, paddingTop: 24 },
  fieldContainer: { marginBottom: 20 },
  fieldLabel: {
    fontSize: 14,
    color: MUTED,
    marginBottom: 10,
    letterSpacing: 0.7,
    fontWeight: '500',
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    height: 60,
    paddingHorizontal: 16,
    backgroundColor: FIELD_BG,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: '#000',
    shadowOpacity: Platform.select({ ios: 0.08, android: 0 }),
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2,
  },
  inputContainerFocused: {
    borderColor: CRIMSON,
    backgroundColor: '#FFFDFD',
    shadowOpacity: Platform.select({ ios: 0.12, android: 0 }),
    elevation: 4,
  },
  inputIcon: { marginRight: 12 },
  inputIconImg: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
  input: {
    flex: 1,
    fontSize: 12,
    color: TEXT,
    letterSpacing: 0.5,
    paddingVertical: Platform.select({ ios: 12, android: 10 }),
  },
  eyeIcon: { padding: 10 },
  eyeIconText: { fontSize: 18, color: MUTED },

  buttonWrap: { marginTop: 24, marginBottom: 16 },
  button: {
    height: 60,
    borderRadius: 30,
    backgroundColor: CRIMSON,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: CRIMSON,
    shadowOpacity: 0.3,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  buttonText: {
    color: WHITE,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.8,
  },

  footer: {
    paddingHorizontal: 24,
    paddingBottom: Platform.select({ ios: 20, android: 24 }),
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    lineHeight: 18,
    color: FOOTER,
    textAlign: 'center',
    paddingHorizontal: 20,
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    width: '90%',
    backgroundColor: WHITE,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
  },
  modalEmoji: { fontSize: 60, marginBottom: 16 },
  modalTitle: { fontSize: 20, fontWeight: '800', color: TEXT, marginBottom: 8 },
  modalMsg: {
    fontSize: 15,
    color: MUTED,
    textAlign: 'center',
    marginBottom: 20,
  },
  modalMsgSuccess: { color: SUCCESS },
  modalBtn: {
    width: '100%',
    height: 50,
    borderRadius: 25,
    backgroundColor: CRIMSON,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: CRIMSON,
    shadowOpacity: 0.35,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 10 },
    elevation: 7,
  },
  modalBtnText: { color: WHITE, fontSize: 16, fontWeight: '700' },
});