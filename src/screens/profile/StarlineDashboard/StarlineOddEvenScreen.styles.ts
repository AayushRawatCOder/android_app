// src/screens/profile/OddEvenScreen/OddEvenScreen.styles.ts
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  // Header Styles
  header: {
    backgroundColor: '#dc3545',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: 20,
  },

  backIcon: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },

  headerTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
  },

  balance: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 15,
  },

  // Content Styles
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
  },

  // Points Section
  pointsSection: {
    marginBottom: 30,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },

  pointsInput: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#fff',
  },

  // Selection Section
  selectionSection: {
    flex: 1,
  },

  radioGroup: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },

  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ddd',
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  radioSelected: {
    borderColor: '#dc3545',
  },

  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#dc3545',
  },

  radioText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },

  addMoreButton: {
    backgroundColor: '#dc3545',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    marginHorizontal: 20,
  },

  addMoreText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },

  // Bottom Section Styles
  bottomSection: {
    backgroundColor: '#fff',
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },

  // Tabs Styles
  tabs: {
    flexDirection: 'row',
    marginBottom: 16,
  },

  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    marginHorizontal: 4,
    borderRadius: 6,
  },

  activeTab: {
    backgroundColor: '#dc3545',
  },

  tabText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },

  activeTabText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  // Submit Button Styles
  submitButton: {
    backgroundColor: '#dc3545',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },

  submitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});