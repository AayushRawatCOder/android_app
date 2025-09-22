// src/screens/support/HelpTypeSelectionModal/HelpTypeSelectionModal.styles.ts
import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#D70F2F',
    paddingTop: 10,
    paddingBottom: 15,
    paddingHorizontal: 15,
    height:80,
    justifyContent:'flex-end'
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 20,
    marginRight: 8,
    fontWeight: 'bold',
  },
  backText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
  },
  illustrationContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  illustrationPlaceholder: {
    width: 200,
    height: 150,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    position: 'relative',
  },
  illustrationIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  illustrationText: {
    fontSize: 30,
    position: 'absolute',
    top: 20,
    right: 30,
  },
  illustrationPerson: {
    fontSize: 50,
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    marginVertical: 20,
  },
  modalHeader: {
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  closeButton: {
    padding: 5,
  },
  closeIcon: {
    fontSize: 20,
    color: '#999',
    fontWeight: 'bold',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  typeOptions: {
    marginBottom: 30,
  },
  typeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  typeIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  typeLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  liveChatSection: {
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 20,
  },
  liveChatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCE4EC',
    borderRadius: 8,
    padding: 15,
    borderWidth: 1,
    borderColor: '#D70F2F',
  },
  liveChatIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  liveChatContent: {
    flex: 1,
  },
  liveChatTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D70F2F',
    marginBottom: 4,
  },
  liveChatSubtitle: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
});