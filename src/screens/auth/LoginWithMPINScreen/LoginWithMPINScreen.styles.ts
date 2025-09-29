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
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 32,
    height: 32,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: RED,
    letterSpacing: 0.5,
    marginLeft: 12,
  },
  welcomeBanner: {
    marginTop: 30,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  bannerContent: {
    width: '100%',
    alignItems: 'center',
  },
  bannericon: {
    height: 200,
    width: 200,
  },
  formContainer: {
    marginTop: 12,
    alignItems: 'center',
  },
  mpinLabel: {
    width: '100%',
    paddingHorizontal: 8,
    fontSize: 15,
    fontWeight: '700',
    color: TEXT_MID,
    marginBottom: 16,
  },
  mpinContainer: {
    width: '100%',
    paddingHorizontal: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  mpinBox: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: BOX_BG,
    borderWidth: 1,
    borderColor: BOX_BORDER,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  mpinBoxText: {
    fontSize: 24,
    fontWeight: '800',
    color: TEXT_DARK,
  },
  hiddenInput: {
    height: 0,
    width: 0,
    opacity: 0,
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: 8,
    marginTop: 8,
    marginBottom: 16,
  },
  primaryButtonWrap: {
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  primaryButton: {
    backgroundColor: RED,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  forgotContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  forgotText: {
    fontSize: 14,
    color: RED,
    fontWeight: '600',
    padding: 10,
  },
  fingerprintContainer: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  fingerprintButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: CARD,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerContainer: {
    alignItems: 'center',
    paddingBottom: 16,
  },
  footerText: {
    fontSize: 11,
    color: '#9A9A9A',
    textAlign: 'center',
  },
});