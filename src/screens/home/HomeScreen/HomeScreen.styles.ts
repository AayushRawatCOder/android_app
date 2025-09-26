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
const cardShadow = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
  },
  android: { elevation: 6, shadowColor: '#000' },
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
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    width: width * 0.9,
    maxWidth: 420,
    borderRadius: 20,
    padding: 20,
    paddingTop: 28,
    ...cardShadow,
  },
  modalClose: {
    position: 'absolute',
    top: 14,
    right: 14,
    padding: 6,
    width:40,
    height:40
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#16212B',
    textAlign: 'center',
    marginBottom: 8,
  },
  modalDate: {
    fontSize: 14,
    textAlign: 'center',
    color: '#000',
    backgroundColor: '#F3F6F8',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginBottom: 14,
  },
    modalStatus: {
    fontSize: 14,
    textAlign: 'center',
    color: '#FF6B4F',
    backgroundColor: '#F3F6F8',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginBottom: 14,
  },

  // Section wrappers — only bottom corners rounded (like 0 0 8 8)
  modalOpenSection: {
    backgroundColor: '#F7F8FA',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    overflow: 'hidden',
    marginBottom: 14,
  },
  modalCloseSection: {
    backgroundColor: '#F7F8FA',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    overflow: 'hidden',
    marginBottom: 18,
  },

  // Top bars — only top corners rounded
  modalSectionOpenTitle: {
    height: 44,
    textAlignVertical: 'center',
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '800',
    color: '#0E5E2B',
    backgroundColor: '#62F262',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  modalSectionCloseTitle: {
    height: 44,
    textAlignVertical: 'center',
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '800',
    color: '#7A1010',
    backgroundColor: '#FF6B4F',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },

  // Row with divider look
  modalTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    height: 48,
    borderTopWidth: 2,
    borderTopColor: '#EAEFF3',
  },
  modalTimeLabel: { fontSize: 14, color: '#27323C', fontWeight: '600' },
  modalTimeValue: { fontSize: 14, color: '#27AE60', fontWeight: '800' },

  // Pill OK button
  modalOkButton: {
    backgroundColor: '#D70F2F',
    borderRadius: 28,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 4,
    ...Platform.select({
      ios: {
        shadowColor: '#D70F2F',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.22,
        shadowRadius: 10,
      },
      android: { elevation: 4, shadowColor: '#D70F2F' },
    }),
  },
  modalOkButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },

});