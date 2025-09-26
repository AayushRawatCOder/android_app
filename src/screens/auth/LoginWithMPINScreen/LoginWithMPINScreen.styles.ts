// src/screens/auth/LoginWithMPINScreen/LoginWithMPINScreen.styles.ts
import { StyleSheet } from 'react-native';

const RED = '#D81B3A';
const RED_DARK = '#B1142E';
const CANVAS = '#FFFF';
const CARD = '#FFFFFF';
const TEXT_DARK = '#3A3A3A';
const TEXT_MID = '#6B6B6B';
const BOX_BG = '#FFFFFF';
const BOX_BORDER = '#E7E7E7';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CANVAS,
  },
  content: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width:40,
    height:40
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: RED,
    letterSpacing: 0.4,
    marginLeft:15
  },

  welcomeBanner: {
    marginTop: 25,
    paddingVertical: 22,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  bannerContent: {
    width: '100%',
    alignItems: 'center',
  },
  bannericon: {
    height:250,
    width:250
  },
  characterContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 16,
  },
  character: {
    fontSize: 70,
  },

  formContainer: {
    marginTop: 8,
    alignItems: 'center',
  },
  mpinLabel: {
    width: '100%',
    paddingHorizontal: 6,
    fontSize: 14,
    fontWeight: '700',
    color: TEXT_MID,
    marginBottom: 14,
  },
  mpinContainer: {
    width: '100%',
    paddingHorizontal: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 26,
  },
  mpinBox: {
    width: 56,
    height: 56,
    borderRadius: 10,
    backgroundColor: BOX_BG,
    borderWidth: 1,
    borderColor: BOX_BORDER,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  mpinBoxText: {
    fontSize: 22,
    fontWeight: '800',
    color: TEXT_DARK,
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },

  buttonContainer: {
    width: '100%',
    paddingHorizontal: 6,
    marginTop: 4,
    marginBottom: 14,
  },

  primaryButtonWrap: {
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 6,
  },
  primaryButton: {
    backgroundColor: RED,
    height: 54,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.8,
  },

  forgotContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  forgotText: {
    fontSize: 13,
    color: RED,
    fontWeight: '600',
  },

  fingerprintContainer: {
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 14,
  },
  fingerprintButton: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: CARD,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fingerprintIcon: {
    fontSize: 34,
    color: TEXT_DARK,
  },

  footerContainer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 10.5,
    color: '#9A9A9A',
    textAlign: 'center',
  },
});
