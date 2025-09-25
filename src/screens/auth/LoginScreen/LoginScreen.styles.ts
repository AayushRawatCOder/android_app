import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  header: {
    alignItems: 'flex-start',
    marginBottom: 80,
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    fontSize: 16,
    color: '#E91E63',
    marginRight: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E91E63',
    letterSpacing: 0.5,
  },
  formContainer: {
    flex: 1,
    paddingTop: 40,
  },
  subtitle: {
    fontSize: 16,
    color: '#424242',
    marginBottom: 40,
    fontWeight: '400',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    height: 50,
    marginBottom: 24,
  },
  phoneIconContainer: {
    marginRight: 12,
  },
  phoneIcon: {
    fontSize: 16,
    color: '#757575',
     width: 20, // Adjust based on your image size
    height: 20, // Adjust based on your image size
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#212121',
    paddingVertical: 0,
  },
  footerContainer: {
    position: 'absolute',
    bottom: 40,
    left: 24,
    right: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#9E9E9E',
    textAlign: 'center',
    lineHeight: 16,
  },
  
});
