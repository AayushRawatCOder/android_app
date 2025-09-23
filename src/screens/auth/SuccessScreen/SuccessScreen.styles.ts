import { StyleSheet } from 'react-native';

const CRIMSON = '#D70F2F';
const TEXT = '#1E1E24';
const MUTED = '#6C6C74';
const GREEN = '#21A35B';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  blurBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', 
    justifyContent: 'center',
  },
  content: { flex: 1, paddingHorizontal: 20, paddingVertical: 24 },
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: {
    width: '88%', 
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
  illusWrap: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  illusImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  title: { fontSize: 18, fontWeight: '800', color: TEXT, marginTop: 6, marginBottom: 6 },
  titleSuccess: { color: TEXT },
  titleOffline: { color: TEXT },
  titleError: { color: TEXT },
  message: { fontSize: 13, color: MUTED, textAlign: 'center', marginBottom: 18 },
  messageSuccess: { color: GREEN },
  button: {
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
  buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
});