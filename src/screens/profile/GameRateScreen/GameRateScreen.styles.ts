import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6F0EB',
  },
  header: {
    flexDirection: "row",
    alignItems: 'flex-end',
    backgroundColor: "#D32F2F",
    paddingVertical: 14,
    paddingHorizontal: 12,
    height:90
  },
  backButton: {
    marginRight: 8,
  },
  backIcon: {
    fontSize: 20,
    color: '#fff',
    fontWeight:'bold'
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textTransform: 'uppercase',
  },
  content: {
    flex: 1,
    padding: 12,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 8,
  },
  rateCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 4,
    elevation: 8,
    height:80
  },
  rateIconContainer: {
    marginRight: 12,
  },
  rateIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D32F2F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rupeeImage: {
    width: 24,
    height: 24,
    tintColor: '#fff',
  },
  rateContent: {
    flex: 1,
    paddingRight: 12,
  },
  rateTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  rateDescription: {
    fontSize: 12,
    color: '#6B7280',
  },
arrowContainer: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#14011C33',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rateArrow: {
    fontSize: 20,
    color: '#000',
  },
});