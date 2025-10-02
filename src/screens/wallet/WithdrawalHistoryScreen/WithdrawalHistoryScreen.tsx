import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { styles } from './WithdrawalHistoryScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import moneytickicon from '../../../assets/icons/money-tick.png';
import backarrow from '../../../assets/icons/backarrow.png'
import leftIcon from '../../../assets/icons/Arrow left.png';
import rightIcon from '../../../assets/icons/Arrow right.png';

interface WithdrawalHistoryItem {
  id: string;
  withdrawalId: string;
  amount: number;
  requestType: string;
  withdrawalMode: string;
  accountHolderName: string;
  accountNumber: string;
  bankName: string;
  ifscCode: string;
  status: 'success' | 'declined' | 'pending';
  dateTime: string;
}

const WithdrawalHistoryScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 67;

  const withdrawalHistory: WithdrawalHistoryItem[] = [
    {
      id: '1',
      withdrawalId: 'GNIQ948905308VvdtO',
      amount: 1000.0,
      requestType: 'Debit',
      withdrawalMode: 'Bank',
      accountHolderName: 'Karan Singh',
      accountNumber: '031810099799',
      bankName: 'India Post Payment Bank',
      ifscCode: 'IPOS0000001',
      status: 'success',
      dateTime: '19/06/2025 [ 11:18:10 PM ]',
    },
    {
      id: '2',
      withdrawalId: 'GNIQ948905308VvdtO',
      amount: 1000.0,
      requestType: 'Debit',
      withdrawalMode: 'Bank',
      accountHolderName: 'Karan Singh',
      accountNumber: '031810099799',
      bankName: 'India Post Payment Bank',
      ifscCode: 'IPOS0000001',
      status: 'declined',
      dateTime: '19/06/2025 [ 11:18:10 PM ]',
    },
    {
      id: '3',
      withdrawalId: 'GNIQ948905308VvdtO',
      amount: 1000.0,
      requestType: 'Debit',
      withdrawalMode: 'Bank',
      accountHolderName: 'Karan Singh',
      accountNumber: '031810099799',
      bankName: 'India Post Payment Bank',
      ifscCode: 'IPOS0000001',
      status: 'pending',
      dateTime: '19/06/2025 [ 11:18:10 PM ]',
    },
  ];

  const handleBack = () => {
    navigation.goBack();
  };

 const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < 67) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
  };

  const getPageNumbers = () => {
    const totalPages = 67;
    const maxPagesToShow = 5;
    const pages = [];

    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
      return pages;
    }

    const startPage = Math.max(2, currentPage - 2);
    const endPage = Math.min(totalPages - 1, currentPage + 2);

    pages.push(1);
    if (startPage > 2) {
      pages.push(0);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    if (endPage < totalPages - 1) {
      pages.push(0);
    }
    pages.push(totalPages);

    return pages;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return '#4CAF50';
      case 'declined':
        return '#F44336';
      case 'pending':
        return '#FF9800';
      default:
        return '#999';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'success':
        return 'SUCCESS';
      case 'declined':
        return 'DECLINED';
      case 'pending':
        return 'PENDING';
      default:
        return status.toUpperCase();
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return '✓';
      case 'declined':
        return '⊗';
      case 'pending':
        return '⧖';
      default:
        return '•';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
           <Image source={backarrow} style={styles.backIcon}/>
          <Text style={styles.backText}>WITHDRAWAL HISTORY</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {withdrawalHistory.map((withdrawal) => (
          <View key={withdrawal.id} style={styles.withdrawalCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.dateText}>{withdrawal.dateTime}</Text>
              <View style={styles.statusContainer}>
                <Text style={[styles.statusIcon, { color: getStatusColor(withdrawal.status) }]}>
                  {getStatusIcon(withdrawal.status)}
                </Text>
                <Text style={[styles.statusText, { color: getStatusColor(withdrawal.status) }]}>
                  {getStatusText(withdrawal.status)}
                </Text>
              </View>
            </View>

            <View style={styles.orderInfo}>
              <View style={styles.orderIcon}>
                <Image source={moneytickicon} style={styles.iconImage} />
              </View>
              <View style={styles.orderDetails}>
                <Text style={styles.orderIdLabel}>Withdrawal ID:</Text>
                <Text style={styles.orderIdValue}>{withdrawal.withdrawalId}</Text>
              </View>
              <Text style={styles.amountText}>₹ {withdrawal.amount.toFixed(1)}</Text>
            </View>

            <View style={styles.dividerDashed} />

            <View style={styles.transactionDetails}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Request Type:</Text>
                <Text style={styles.detailLabelRight}>Withdrawal Mode:</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailValue}>{withdrawal.requestType}</Text>
                <Text style={styles.detailValueRight}>{withdrawal.withdrawalMode}</Text>
              </View>
              <View style={styles.divider} />

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Account Holder Name:</Text>
                <Text style={styles.detailLabelRight}>Account Number:</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailValue}>{withdrawal.accountHolderName}</Text>
                <Text style={styles.detailValueRight}>{withdrawal.accountNumber}</Text>
              </View>
              <View style={styles.divider} />

              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Bank Name:</Text>
                <Text style={styles.detailLabelRight}>IFSC Code:</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailValue}>{withdrawal.bankName}</Text>
                <Text style={styles.detailValueRight}>{withdrawal.ifscCode}</Text>
              </View>
              <View style={styles.divider} />
            </View>
          </View>
        ))}

         <View style={styles.pagination}>
        <TouchableOpacity
          style={[styles.paginationButton, currentPage === 1 && styles.disabledButton]}
          onPress={handlePreviousPage}
          disabled={currentPage === 1}
        >
          <Image source={leftIcon} style={[styles.arrowIcon, currentPage === 1 && styles.disabledArrow]} />
          <Text style={[styles.paginationText, currentPage === 1 && styles.disabledText]}>Previous</Text>
        </TouchableOpacity>
        <View style={styles.pageNumbers}>
          {getPageNumbers().map((page, index) =>
            page === 0 ? (
              <Text key={`ellipsis-${index}`} style={styles.pageNumberText}>...</Text>
            ) : (
              <TouchableOpacity
                key={page}
                style={[styles.pageNumber, currentPage === page && styles.activePageNumber]}
                onPress={() => handlePageClick(page)}
              >
                <Text style={[styles.pageNumberText, currentPage === page && styles.activePageNumberText]}>
                  {page}
                </Text>
              </TouchableOpacity>
            )
          )}
        </View>
        <TouchableOpacity
          style={[styles.paginationButton, currentPage === 67 && styles.disabledButton]}
          onPress={handleNextPage}
          disabled={currentPage === 67}
        >
          <Text style={[styles.paginationText, currentPage === 67 && styles.disabledText]}>Next</Text>
          <Image source={rightIcon} style={[styles.arrowIcon, currentPage === 67 && styles.disabledArrow]} />
        </TouchableOpacity>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default WithdrawalHistoryScreen;