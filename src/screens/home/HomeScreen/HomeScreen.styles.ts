import { Dimensions, Platform, StyleSheet } from "react-native";
const { width } = Dimensions.get('window');
const pillShadow = Platform.select({
  ios: {
    shadowColor: '#D70F2F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
  },
  android: { elevation: 2, shadowColor: '#D70F2F' },
});

export const styles = StyleSheet.create({
  homeContainer: {
    flex: 1,
    backgroundColor: '#F3F6F8',
  },
  actionButtons: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 12,
  },
  pillButton: {
    flex: 1,
    height: 44,
    borderRadius: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    ...pillShadow,
  },
  pillIconLeft: { marginRight: 8 },
  actionButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  gamesContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  gameCard: {
    backgroundColor: '#FFFFFF',
    marginBottom: 14,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EEF2F5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 2,
  },
  gameCardDisabled: {
    opacity: 0.6,
  },
  gameHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  gameInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  gameName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#16212B',
    letterSpacing: 0.2,
  },
  playButton: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    height: 34,
    borderRadius: 18,
    alignItems: 'center',
    gap: 6,
  },
  playButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  gameResult: {
    fontSize: 18,
    fontWeight: '900',
    color: '#D70F2F',
    marginBottom: 12,
    letterSpacing: 1,
  },
  gameFooter: {
    borderTopWidth: 1,
    borderTopColor: '#F0F3F6',
    paddingTop: 10,
  },
  gameStatus: {
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 6,
  },
  gameTimings: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  gameTime: {
    fontSize: 12,
    color: '#6A7785',
    fontWeight: '600',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    width: width * 0.9,
    maxWidth: 400,
  },
  modalClose: {
    position: 'absolute',
    top: 8,
    right: 8,
    padding: 4,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#16212B',
    textAlign: 'center',
    marginBottom: 8,
  },
  modalDate: {
    fontSize: 14,
    color: '#FF6B6B',
    textAlign: 'center',
    marginBottom: 12,
  },
  modalOpenSection: {
    backgroundColor: '#E8F5E9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  modalCloseSection: {
    backgroundColor: '#FFEDEE',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  modalSectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#16212B',
    textAlign: 'center',
    marginBottom: 8,
  },
  modalTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  modalTimeLabel: {
    fontSize: 14,
    color: '#6A7785',
  },
  modalTimeValue: {
    fontSize: 14,
    color: '#16212B',
    fontWeight: '600',
  },
  modalOkButton: {
    backgroundColor: '#D70F2F',
    borderRadius: 24,
    padding: 12,
    alignItems: 'center',
  },
  modalOkButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});