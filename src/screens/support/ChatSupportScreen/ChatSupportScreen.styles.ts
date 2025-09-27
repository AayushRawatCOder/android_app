import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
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
  backgroundColor: '#39ff14', // Bright green color
  marginRight: 5,
},
supportName: {
  color: '#FFFFFF',
  fontSize: 14,
},
callButton: {
  padding: 8,
},
callIcon: {
  fontSize: 24,
  color: '#FFFFFF',
  fontWeight: 'bold',
  // Using a phone emoji as a placeholder for the icon
},
  // callButton: {
  //   padding: 8,
  // },
  // callIcon: {
  //   fontSize: 20,
  //   color: '#FFFFFF',
  // },
  statusBar: {
    backgroundColor: '#D70F2F',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingBottom: 12,
    paddingLeft:25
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
    fontSize: 14,
    fontWeight: '500',
  },
  dateHeader: {
    alignItems: 'center',
    paddingVertical: 12,
    backgroundColor: '#F5F5F5',
  },
  dateText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '500',
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: '#F5F5F5',
  },
  messageWrapper: {
    marginBottom: 16,
  },
  senderName: {
    fontSize: 12,
    color: '#666',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  messageContainer: {
    maxWidth: '85%',
    padding: 12,
    borderRadius: 16,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#6B7280',
    borderBottomRightRadius: 4,
  },
  supportMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#5CA3E21A',
    borderBottomLeftRadius: 4,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  userMessageText: {
    color: '#FFFFFF',
  },
  supportMessageText: {
    color: '#333',
  },
  messageTime: {
    fontSize: 11,
    color: '#999',
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  userMessageTime: {
    alignSelf: 'flex-end',
  },
  voiceMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 180,
    backgroundColor: '#6B7280',
    padding: 8,
    borderRadius: 16,
  },
  playButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  playIcon: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 2,
  },
  waveform: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  waveBar: {
    width: 2,
    height: 12,
    backgroundColor: '#FFFFFF',
    marginRight: 2,
    borderRadius: 1,
  },
  voiceDuration: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  categoryButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F5F5F5',
  },
  categoryButton: {
    backgroundColor: '#E5E7EB',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flex: 1,
    marginHorizontal: 2,
    alignItems: 'center',
  },
  categoryText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  emojiButton: {
    padding: 8,
  },
  emojiIcon: {
    fontSize: 20,
  },
  messageInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 8,
    maxHeight: 100,
    fontSize: 14,
    backgroundColor: '#F9FAFB',
  },
  attachmentButton: {
    marginRight: 8,
  },
  attachmentIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D70F2F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  attachmentIcon: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  micButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D70F2F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recordingButton: {
    backgroundColor: '#EF4444',
  },
  micIcon: {
    fontSize: 16,
    color: '#FFFFFF',
  },
});