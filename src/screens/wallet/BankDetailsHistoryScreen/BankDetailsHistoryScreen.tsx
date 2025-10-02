import React, { useMemo, useRef, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import { styles } from './BankDetailsHistoryScreen.styles';
import { NavigationProps } from '../../../types';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png';
import leftIcon from '../../../assets/icons/Arrow left.png';
import rightIcon from '../../../assets/icons/Arrow right.png';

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

const BankDetailsHistoryScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const insets = useSafeAreaInsets();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copyTimer = useRef<NodeJS.Timeout | null>(null);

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

  const onCopy = (id: string, label: string, value: string) => {
    Clipboard.setString(value);
    const key = `${id}:${label}`;
    setCopiedKey(key);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopiedKey(null), 1200);
  };

  const isCopied = (id: string, label: string) => copiedKey === `${id}:${label}`;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Image source={backarrow} style={styles.backIcon} />
          <Text style={styles.backText}>BANK DETAILS HISTORY</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: Math.max(60, insets.bottom + 40) }}
        showsVerticalScrollIndicator={false}
      >
        {bankHistory.map((bank) => (
          <View key={bank.id} style={styles.bankCard}>
            <View
              style={[
                styles.statusBanner,
                bank.status === 'active' ? styles.activeStatus : styles.disabledStatus,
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
                  <View
                    style={[
                      styles.verifiedIcon,
                      {
                        backgroundColor:
                          bank.status === 'active' || bank.status === 'verified'
                            ? '#4CAF50'
                            : '#FFC107',
                      },
                    ]}
                  >
                    <Text style={styles.verifiedIconText}>✓</Text>
                  </View>
                  <Text
                    style={[
                      styles.verifiedText,
                      {
                        color:
                          bank.status === 'active' || bank.status === 'verified'
                            ? '#4CAF50'
                            : '#FFC107',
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
                  <TouchableOpacity onPress={() => onCopy(bank.id, 'holder', bank.accountHolderName)}>
                    <Text style={styles.detailValue}>
                      {isCopied(bank.id, 'holder') ? 'Copied' : bank.accountHolderName}
                    </Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.detailColumn}>
                  <Text style={styles.detailLabelRight}>Account Number:</Text>
                  <TouchableOpacity onPress={() => onCopy(bank.id, 'account', bank.accountNumber)}>
                    <Text style={styles.detailValueRight}>
                      {isCopied(bank.id, 'account') ? 'Copied' : bank.accountNumber}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.divider} />

              <View style={styles.detailRow}>
                <View style={styles.detailColumn}>
                  <Text style={styles.detailLabel}>Bank Name:</Text>
                  <TouchableOpacity onPress={() => onCopy(bank.id, 'bank', bank.bankName)}>
                    <Text style={styles.detailValue}>
                      {isCopied(bank.id, 'bank') ? 'Copied' : bank.bankName}
                    </Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.detailColumn}>
                  <Text style={styles.detailLabelRight}>IFSC Code:</Text>
                  <TouchableOpacity onPress={() => onCopy(bank.id, 'ifsc', bank.ifscCode)}>
                    <Text style={styles.detailValueRight}>
                      {isCopied(bank.id, 'ifsc') ? 'Copied' : bank.ifscCode}
                    </Text>
                  </TouchableOpacity>
                </View>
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

export default BankDetailsHistoryScreen;
