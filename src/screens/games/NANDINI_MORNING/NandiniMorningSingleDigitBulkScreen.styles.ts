import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  // HEADER
  header: {
    backgroundColor: '#D70F2F',
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },
  wallet: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#B20C26',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  walletText: {
    color: '#fff',
    fontSize: 12,
    marginLeft: 4,
  },

  // CONTENT
  content: {
    padding: 16,
  },
  inputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flex: 1,
    marginRight: 10,
  },
  dropdownText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#000',
  },

  // DIGIT GRID
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  digitBtn: {
    width: '30%',
    backgroundColor: '#D70F2F',
    marginBottom: 12,
    paddingVertical: 18,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  digitBtnActive: {
    backgroundColor: '#A50C20',
  },
  digitText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  digitTextActive: {
    color: '#fff',
  },
  pointsText: {
    color: '#fff',
    fontSize: 12,
    position: 'absolute',
    top: 4,
    right: 6,
    fontWeight: '600',
  },

  // FOOTER
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingHorizontal: 4,
  },
  footerText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },

  // SUBMIT BUTTON
  submitBtn: {
    marginTop: 20,
    backgroundColor: '#D70F2F',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
  },
  submitBtnDisabled: {
    opacity: 0.5,
  },
  submitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
    // MODAL
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#D70F2F',
    borderRadius: 10,
    padding: 20,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
    textAlign: 'center',
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#B20C26',
  },
  modalOptionSelected: {
    backgroundColor: '#9A0A1E',
  },
  modalOptionText: {
    color: '#fff',
    fontSize: 14,
    marginLeft: 10,
    fontWeight: '500',
  },

});
