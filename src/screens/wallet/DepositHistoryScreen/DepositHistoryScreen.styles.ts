import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#D70F2F',
    paddingTop: 10,
    paddingBottom: 15,
    paddingHorizontal: 20,
    height: 90,
    justifyContent: 'flex-end',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 24,
    marginRight: 12,
    fontWeight: 'bold',
  },
  backText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  depositCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 15,
  },
  dateText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIcon: {
    fontSize: 16,
    marginRight: 6,
    fontWeight: 'bold',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  orderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  orderIcon: {
    width: 45,
    height: 45,
    borderRadius: 22,
    backgroundColor: '#D70F2F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  orderIconText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  orderDetails: {
    flex: 1,
  },
  orderIdLabel: {
    fontSize: 13,
    color: '#666',
    marginBottom: 3,
  },
  orderIdValue: {
    fontSize: 15,
    color: '#333',
    fontWeight: '600',
  },
  amountText: {
    fontSize: 18,
    color: '#2196F3',
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 20,
    marginBottom: 15,
  },
    dividerdashed: {
    borderBottomWidth: 1, 
    borderBottomColor: '#000', 
    borderStyle: 'dashed', 
    marginHorizontal: 15,
    height: 0, 
    backgroundColor: 'transparent',
},
  transactionDetails: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    columnGap:80,
    marginTop:10
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  detailLabel: {
    fontSize: 13,
    color: '#000',
    flex: 1,
  },
    detailLabelRight: {
    fontSize: 13,
    color: '#000',
    flex: 1,
    textAlign: 'right',
  },
  detailValue: {
    fontSize: 13,
    color: '#333',
    fontWeight: '600',
    flex: 1,
    textAlign: 'left',
  },
  detailValueRight: {
  fontSize: 13,
  color: '#333',
  fontWeight: '600',
  textAlign: 'right',
},
pagination: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#333333',
    borderRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 12,
    margin: 20,
    marginBottom: 100,
    width:'100%',
    alignSelf:'center'
  },
  paginationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  paginationArrow: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 5,
  },
  paginationText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  disabledButton: {
    opacity: 0.5,
  },
  disabledText: {
    color: '#999999',
  },
  pageNumbers: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pageButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 2,
  },
  activePageButton: {
    backgroundColor: '#D70F2F',
  },
  pageText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  activePageText: {
    color: '#FFFFFF',
  },
  ellipsis: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginHorizontal: 8,
  },
});