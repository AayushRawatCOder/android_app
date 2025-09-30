import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

const cardShadow = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
  },
  android: { elevation: 4, shadowColor: '#000' },
});

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E9EEF2' },

  header: {
    backgroundColor: '#D2042D',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 90,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: { elevation: 3 },
    }),
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  backIcon: {
    fontSize: 20,
    color: '#FFFFFF',
    marginRight: 12,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  filterButton: {
    width: 36,
    height: 36,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputIconImg: { 
    width: 30,
    height: 30,
    resizeMode: 'contain', },

  listContainer: { padding: 16, paddingBottom: 100 },

  bidCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginBottom: 18,
    overflow: 'hidden',
    ...cardShadow,
  },

  bidHeader: {
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },

  gameName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0E1420',
    letterSpacing: 0.4,
  },

  bidContent: {
    paddingHorizontal: 16,
    paddingBottom: 14,
    backgroundColor: '#FFFFFF',
  },

  bidInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 14,
    paddingBottom: 10,
  },

  dateText: { fontSize: 13, color: '#515A66' },

  playTypeText: { fontSize: 13, color: '#515A66' },

  dottedDivider: {
    height: 1,
    borderBottomWidth: 1,
    borderStyle: 'dotted',
    borderColor: '#C9D2DD',
    marginBottom: 12,
  },

  gameDetailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },
  gameDetail: { alignItems: 'center', flex: 1 },
  detailLabel: {
    fontSize: 12,
    color: '#9AA3AE',
    marginBottom: 4,
    fontWeight: '700',
  },
  detailValue: { fontSize: 15, fontWeight: '800', color: '#2B3440' },

  bidIdRow: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },

  bidId: { fontSize: 12, color: '#9AA3AE' },

  statusMessage: {
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 10,
  },

  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E6EC',
    ...cardShadow,
    marginBottom:20
  },
  paginationButton: { paddingHorizontal: 12, paddingVertical: 8 },
  paginationText: { fontSize: 14, color: '#D2042D', fontWeight: '700' },
  pageNumbers: { flexDirection: 'row', alignItems: 'center' },
  pageNumberText: { fontSize: 14, color: '#6A7683', marginHorizontal: 8 },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  filterModal: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: height * 0.7,
  },
  filterHeader: {
    backgroundColor: '#D2042D',
    paddingVertical: 16,
    alignItems: 'center',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  filterTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  filterContent: { flex: 1, paddingHorizontal: 20, paddingVertical: 16 },
  filterSection: { marginBottom: 24 },
  filterSectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2B3440',
    marginBottom: 12,
  },
  checkboxRow: {
    flexDirection: 'row',
    justifyContent: 'space-around'
  },
  checkboxGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  checkbox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    flex: 1,
  },
  checkboxInner: {
    width: 18,
    height: 18,
    borderWidth: 2,
    borderColor: '#E0E6EC',
    backgroundColor: '#FFFFFF',
    borderRadius: 3,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checked: {
    borderColor: '#D2042D',
    backgroundColor: '#D2042D',
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#2B3440'
  },
  checkIcon: {
  fontSize: 14,
  color: '#FFFFFF',
  lineHeight: 14, 
  textAlignVertical: 'center', 
  includeFontPadding: false,
  },
  gamesGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  gameCheckbox: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    marginBottom: 12,
  },
  gameCheckboxLabel: { fontSize: 12, color: '#2B3440', flex: 1 },
  filterActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F3F6',
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    marginRight: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E6EC',
  },
  cancelButtonText: { fontSize: 16, color: '#6A7683', fontWeight: '700' },
  setFilterButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    marginLeft: 8,
    borderRadius: 8,
    backgroundColor: '#D2042D',
  },
  setFilterButtonText: { fontSize: 16, color: '#FFFFFF', fontWeight: '800' },

  summaryContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },
  summaryText: { fontSize: 14, color: '#6A7683' },
  clearFiltersButton: { paddingHorizontal: 12, paddingVertical: 6 },
  clearFiltersText: {
    fontSize: 14,
    color: '#D2042D',
    fontWeight: '800',
    textDecorationLine: 'underline',
  },
  appliedFiltersContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF2F6',
  },
  appliedFiltersText: { fontSize: 12, color: '#6A7683' },
  emptyContainer: { alignItems: 'center', paddingVertical: 40 },
  emptyText: {
    fontSize: 16,
    color: '#6A7683',
    fontWeight: '700',
    marginBottom: 8,
  },
  emptySubtext: { fontSize: 14, color: '#9AA3AE' },
  disabledText: { opacity: 0.45 },
});
