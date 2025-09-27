import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8ECEF',
  },
  header: {
  backgroundColor: '#D70F2F',
  paddingVertical: 16,
  paddingHorizontal: 16,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  height: 80,
},
backButton: {
  flexDirection: 'row',
  alignItems: 'center',
  flex: 1,
},
backIcon: {
  color: '#FFFFFF',
  fontSize: 24,
  marginRight: 10,
  fontWeight: 'bold', 
},
chatSupportText: {
  color: '#FFFFFF',
  fontSize: 16,
  fontWeight: 'bold',
},
supportInfo: {
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: 2, 
},
  onlineIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
    marginRight: 8,
  },
  supportName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  callButton: {
    padding: 5,
  },
  callIcon: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  welcomeMessage: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    marginBottom: 10,
  },
  supportAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D70F2F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  messageContent: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 16,
    color: '#333',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  welcomeSubtext: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },

attachmentSectionwrp: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  attachmentSection: {
    margin: 0,
    borderRadius: 8,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    width: '100%',
  },
  attachmentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    backgroundColor: '#D70F2F',
    height:40,
    borderTopLeftRadius:8,
    borderTopRightRadius:8
  },
  attachmentGrid: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  attachmentOption: {
    width: '100%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 1,
    backgroundColor: '#FFFFFF',
  },
  attachmentIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  attachmentLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  cancelButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 0,
    paddingVertical: 10,
    alignItems: 'center',
    width: '100%',
  },
  cancelText: {
    fontSize: 16,
    color: '#333',
    fontWeight: 'bold',
  },
  helpText: {
    paddingHorizontal: 20,
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
  },
  helpMessage: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  emojiButton: {
    padding: 8,
  },
  emojiIcon: {
    fontSize: 20,
  },
  messageInputPlaceholder: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginHorizontal: 5,
  },
  placeholderText: {
    fontSize: 16,
    color: '#999',
  },
  attachmentButton: {
    padding: 8,
  },
  attachmentIcon: {
    fontSize: 20,
    color: '#D70F2F',
  },
  voiceButton: {
    padding: 8,
  },
  voiceIcon: {
    fontSize: 20,
    color: '#D70F2F',
  },
});