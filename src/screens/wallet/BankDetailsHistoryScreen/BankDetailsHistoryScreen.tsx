import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { styles } from './BankDetailsHistoryScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView } from 'react-native-safe-area-context';

interface BankHistoryItem {
  id: string;
  accountHolderName: string;
  accountNumber: string;
  bankName: string;
  ifscCode: string;
  dateAdded: string;
  status: 'active' | 'disabled';
  isVerified: boolean;
}

const BankDetailsHistoryScreen: React.FC<NavigationProps> = ({
  navigation,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 67;

  const bankHistory: BankHistoryItem[] = [
    {
      id: '1',
      accountHolderName: 'Karan Singh',
      accountNumber: '031810099799',
      bankName: 'India Post Payment Bank',
      ifscCode: 'IPOS0000001',
      dateAdded: '19/06/2025 [ 11:18:10 PM ]',
      status: 'active',
      isVerified: true,
      isVerified: true,
    },
    {
      id: '2',
      accountHolderName: 'Karan Singh',
      accountNumber: '031810099799',
      bankName: 'India Post Payment Bank',
      ifscCode: 'IPOS0000001',
      dateAdded: '19/06/2025 [ 11:18:10 PM ]',
      status: 'disabled',
      isVerified: true,
    },
      isVerified: true,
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
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePageNumber = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.backText}>BANK DETAILS HISTORY</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {bankHistory.map(bank => (
          <View key={bank.id} style={styles.bankCard}>
            <View
              style={[
                styles.statusBanner,
                bank.status === 'active'
                  ? styles.activeStatus
                  : styles.disabledStatus,
              ]}
            >
              <Text style={styles.statusText}>
                {bank.status === 'active' ? 'Currently Active' : 'Currently Disabled'}
              </Text>
            </View>

            <View style={styles.bankInfo}>
              <Text style={styles.dateText}>{bank.dateAdded}</Text>
              {bank.isVerified && (
                <View style={styles.verifiedContainer}>
                  {/* <View style={styles.verifiedIcon}>
                    <Text style={styles.verifiedIconText}>✓</Text>
                  </View> */}
                  <View
                    style={[
                      styles.verifiedIcon,
                      {
                        backgroundColor:
                          bank.status === 'active' || bank.status === 'verified'
                            ? '#4CAF50' // Green for 'ACTIVE' and 'VERIFIED'
                            : '#FFC107', // Golden Yellow for not 'verified' (e.g., 'pending')
                      },
                    ]}
                  >
                    <Text style={styles.verifiedIconText}>✓</Text>
                  </View>
                  {/* <Text style={styles.verifiedText}>
                    {bank.status === 'active' ? 'ACTIVE' : 'VERIFIED'}
                  </Text> */}
                  <Text
                    style={[
                      styles.verifiedText,
                      {
                        color:
                          bank.status === 'active' || bank.status === 'verified'
                            ? '#4CAF50' // Bright Green for 'ACTIVE' and 'VERIFIED'
                            : '#FFC107', // Amber/Golden Yellow for any other status (Not Verified)
                      },
                    ]}
                  >
                    {bank.status === 'active' ? 'ACTIVE' : 'VERIFIED'}
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.dividerDashed} />

            <View style={styles.bankDetails}>
              <View style={styles.detailRow}>
                <View style={styles.detailColumn}>
                  <Text style={styles.detailLabel}>Account Holder Name:</Text>
                  <Text style={styles.detailValue}>{bank.accountHolderName}</Text>
                </View>
                <View style={styles.detailColumn}>
                  <Text style={styles.detailLabelRight}>Account Number:</Text>
                  <Text style={styles.detailValueRight}>{bank.accountNumber}</Text>
                </View>
              </View>
              <View style={styles.divider} />

              <View style={styles.detailRow}>
                <View style={styles.detailColumn}>
                  <Text style={styles.detailLabel}>Bank Name:</Text>
                  <Text style={styles.detailValue}>{bank.bankName}</Text>
                </View>
                <View style={styles.detailColumn}>
                  <Text style={styles.detailLabelRight}>IFSC Code:</Text>
                  <Text style={styles.detailValueRight}>{bank.ifscCode}</Text>
                </View>
              </View>
              <View style={styles.divider} />
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.pagination}>
        <TouchableOpacity
          style={[
            styles.paginationButton,
            currentPage === 1 && styles.disabledButton,
          ]}
          onPress={handlePreviousPage}
          disabled={currentPage === 1}
        >
          <Text
            style={[
              styles.paginationText,
              currentPage === 1 && styles.disabledText,
            ]}
          >
            ← Previous
          </Text>
        </TouchableOpacity>

        <View style={styles.pageNumbers}>
          <TouchableOpacity
            style={[
              styles.pageButton,
              currentPage === 1 && styles.activePageButton,
            ]}
            onPress={() => handlePageNumber(1)}
          >
            <Text
              style={[
                styles.pageText,
                currentPage === 1 && styles.activePageText,
              ]}
            >
              1
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.pageButton,
              currentPage === 2 && styles.activePageButton,
            ]}
            onPress={() => handlePageNumber(2)}
          >
            <Text
              style={[
                styles.pageText,
                currentPage === 2 && styles.activePageText,
              ]}
            >
              2
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.pageButton,
              currentPage === 3 && styles.activePageButton,
            ]}
            onPress={() => handlePageNumber(3)}
          >
            <Text
              style={[
                styles.pageText,
                currentPage === 3 && styles.activePageText,
              ]}
            >
              3
            </Text>
          </TouchableOpacity>

          <Text style={styles.ellipsis}>...</Text>

          <TouchableOpacity
            style={styles.pageButton}
            onPress={() => handlePageNumber(totalPages)}
          >
            <Text style={styles.pageText}>{totalPages}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[
            styles.paginationButton,
            currentPage === totalPages && styles.disabledButton,
          ]}
          onPress={handleNextPage}
          disabled={currentPage === totalPages}
        >
          <Text
            style={[
              styles.paginationText,
              currentPage === totalPages && styles.disabledText,
            ]}
          >
            Next →
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default BankDetailsHistoryScreen;
