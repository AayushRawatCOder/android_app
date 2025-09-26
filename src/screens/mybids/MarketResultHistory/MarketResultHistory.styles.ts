import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  
  header: {
    backgroundColor: '#D70F2F',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  
  backButton: {
    marginRight: 12,
    padding: 4,
  },

  backIcon: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  
  selectDateLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    marginRight:10
  },
  
  dateButton: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ddd',
    minWidth: 120,
    alignItems: 'center',
  },
  
  dateButtonText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  
  resultsContainer: {
    flex: 1,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#333232ff',
    borderRadius:20
  },
  
  resultsList: {
    flex: 1,
  },
  
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: '#333232ff',
  },
  
  marketName: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
    flex: 1,
  },
  
  marketNumber: {
    fontSize: 15,
    color: '#D70F2F',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  
  hiddenNumber: {
    color: '#ff1744',
  },
  
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    maxWidth: width - 40,
    width: '100%',
  },
  
  calendarHeader: {
    backgroundColor: '#D70F2F',
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  
  calendarTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  
  calendarNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fafafa',
  },
  
  navButton: {
    padding: 8,
    borderRadius: 4,
  },
  
  navArrow: {
    fontSize: 20,
    color: '#666',
    fontWeight: 'bold',
  },
  
  monthYear: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  
  weekDaysHeader: {
    flexDirection: 'row',
    backgroundColor: '#f8f8f8',
    paddingVertical: 12,
  },
  
  weekDay: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  calendarDay: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center', 
    borderRadius: 30, 
    backgroundColor: '#fff', 
  },
  
  selectedDay: {
    borderWidth: 3, 
    borderColor: '#D70F2F', 
    borderRadius: 30,
    backgroundColor: '#D70F2F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  todayDay: {
    borderWidth: 2,
    borderColor: '#D70F2F',
    borderRadius: 30,
    backgroundColor: '#fff',
  },
  
  calendarDayText: {
    fontSize: 16,
    color: '#333',
  },
  
  selectedDayText: {
    color: 'white',
    fontWeight: '600',
  },
  
  todayDayText: {
    color: '#D70F2F',
    fontWeight: '600',
  },
  
  emptyDayText: {
    color: 'transparent',
  },
  
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fafafa',
    gap: 16,
  },
  
  cancelButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  
  cancelButtonText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  
  okButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  
  okButtonText: {
    color: '#D70F2F',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});