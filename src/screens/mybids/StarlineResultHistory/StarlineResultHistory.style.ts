import { StyleSheet } from 'react-native';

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
    paddingVertical: 16,
    paddingTop: 50,
  },
  
  backButton: {
    marginRight: 12,
  },

  backIcon: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  
  dateSelector: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  
  selectDateLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  
  dateButton: {
    backgroundColor: '#f8f8f8',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  
  dateButtonText: {
    fontSize: 14,
    color: '#333',
  },
  
  resultsList: {
    flex: 1,
    backgroundColor: 'white',
  },
  
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  
  timeText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    flex: 1,
  },
  
  resultText: {
    fontSize: 16,
    color: '#D70F2F',
    fontWeight: '600',
  },
  
  hiddenResult: {
    color: '#ff1744',
  },
  
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  modalContent: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },

  // Updated Calendar Styles
  calendarHeader: {
    backgroundColor: '#D70F2F',
    paddingVertical: 16,
    paddingHorizontal: 20,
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
    paddingVertical: 10,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#D70F2F',
    borderStyle: 'dashed',
    marginBottom: 8,
  },

  navButton: {
    padding: 8,
  },

  navArrow: {
    fontSize: 24,
    color: '#666',
    fontWeight: 'bold',
  },
  
  monthYear: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },

  dayLabelsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 8,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#D70F2F',
    borderStyle: 'dashed',
  },

  dayLabel: {
    width: '14.28%',
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },

  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: 'white',
    paddingHorizontal: 20,
  },

  calendarDay: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  calendarDayText: {
    fontSize: 16,
    color: '#333',
  },

  selectedDayContainer: {
    backgroundColor: '#D70F2F',
    borderRadius: 999,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },

  selectedDayText: {
    color: 'white',
    fontWeight: '600',
  },

  borderedDayContainer: {
    borderColor: '#D70F2F',
    borderWidth: 1.5,
    borderRadius: 999,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },

  borderedDayText: {
    color: '#D70F2F',
  },

  calendarFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#D70F2F',
    borderStyle: 'dashed',
    marginTop: 10,
  },

  footerButtonText: {
    color: '#D70F2F',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 24,
  },

  // Keeping these for backward compatibility (you can remove if not used)
  weekDaysHeader: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    paddingVertical: 12,
  },
  
  weekDay: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  
  selectedDay: {
    backgroundColor: '#D70F2F',
    borderRadius: 999,
  },
  
  todayDay: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#D70F2F',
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
    paddingVertical: 12,
    backgroundColor: '#fafafa',
    gap: 8,
  },
  
  cancelButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  
  cancelButtonText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '600',
  },
  
  okButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  
  okButtonText: {
    color: '#D70F2F',
    fontSize: 14,
    fontWeight: '600',
  },
});