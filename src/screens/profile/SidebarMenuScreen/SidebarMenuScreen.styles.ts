// src/screens/profile/SidebarMenuScreen/SidebarMenuScreen.styles.ts
import { StyleSheet, Dimensions, Platform } from 'react-native';
const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFFFF',
  },
  header: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E6E8EB',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: { fontSize: 20, color: '#1C1F24' },
  headerTitle: {
    flex: 1,
    flexDirection: 'column',
  },
  profileImageContainer: { marginRight: 12 },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#E9F1FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileImageText: { fontSize: 16, color: '#2D75F3', fontWeight: '700' },
  profileName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  profilePhone: { fontSize: 12, color: '#6B7280' },

  menuSection: {
    marginTop: 12,
    backgroundColor: '#FFFFFF',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#EEF2F6',
  },
  lastMenuItem: { borderBottomWidth: 0 },
  menuItemLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  menuIcon: { fontSize: 18, width: 24, textAlign: 'center', color: '#2D75F3' },
  menuText: {
    marginLeft: 12,
    fontSize: 15,
    color: '#0F172A',
    fontWeight: '500',
    flex: 1,
  },
  menuArrow: { fontSize: 20, color: '#9AA4B2' },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#EEF2F6',
    backgroundColor: '#FFFFFF',
  },
  toggleText: {
    fontSize: 15,
    color: '#0F172A',
    fontWeight: '500',
    flex: 1,
  },
  toggleSwitch: {
    transform: [{ scaleX: 0.7 }, { scaleY: 0.7 }],
  },
});