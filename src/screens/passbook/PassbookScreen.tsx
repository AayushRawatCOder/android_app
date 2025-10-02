import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StatusBar,
  Image,
  Keyboard,
} from 'react-native';
import { styles } from './passbookScreen.style';
import backIcon from '../../assets/icons/backarrow.png';
import searchIcon from '../../assets/icons/search.png';
import filterIcon from '../../assets/icons/filter.png';
import appsIcon from '../../assets/icons/fi-rr-apps.png';
import leftIcon from '../../assets/icons/Arrow left.png';
import rightIcon from '../../assets/icons/Arrow right.png';
import { SafeAreaView } from 'react-native-safe-area-context';
import AnimatedSidebar from '../profile/SidebarMenuScreen/AnimatedSidebar';
import SidebarMenuScreen from '../profile/SidebarMenuScreen';
import { NavigationProps } from '../../types';

interface Transaction {
  id: string;
  title: string;
  subtitle: string;
  amount: string;
  date: string;
  previousBalance: string;
  type: 'debit' | 'credit';
  icon: string;
  bidId?: string;
  jodiDigit?: string;
}

const PassbookScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [selectedTransaction, setSelectedTransaction] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardVisible(true);
    });
    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardVisible(false);
    });
    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const transactions: Transaction[] = [
    {
      id: '1',
      title: 'KALYAN',
      subtitle: 'BID · JODI',
      amount: '₹ 65.0',
      date: '19/06/2025 [ 11:18:10 PM ]',
      previousBalance: '₹ 75.0',
      type: 'debit',
      icon: '🎯',
      bidId: 'diwi13k1939dr',
      jodiDigit: '10',
    },
    {
      id: '2',
      title: 'KALYAN NIGHT',
      subtitle: 'BID · CLOSE DIGIT',
      amount: '₹ 10.0',
      date: '19/06/2025 [ 11:18:10 PM ]',
      previousBalance: '₹ 85.0',
      type: 'debit',
      icon: '🎯',
      bidId: 'diwi13k1939dr',
    },
    {
      id: '3',
      title: 'FUND WITHDRAWAL',
      subtitle: 'METHOD · ACCOUNT',
      amount: '₹ 500.0',
      date: '19/06/2025 [ 11:18:10 PM ]',
      previousBalance: '₹ 585.0',
      type: 'debit',
      icon: '💸',
      bidId: 'diwi13k1939dr',
    },
    {
      id: '4',
      title: 'RAJDHANI NIGHT',
      subtitle: 'BID · OPEN WIN',
      amount: '₹ 95.0',
      date: '19/06/2025 [ 11:18:10 PM ]',
      previousBalance: '₹ 490.0',
      type: 'credit',
      icon: '🏆',
      bidId: 'diwi13k1939dr',
    },
    {
      id: '5',
      title: 'RAJDHANI NIGHT',
      subtitle: 'BID · OPEN DIGIT',
      amount: '₹ 10.0',
      date: '19/06/2025 [ 11:18:10 PM ]',
      previousBalance: '₹ 500.0',
      type: 'debit',
      icon: '🎯',
      bidId: 'diwi13k1939dr',
    },
    {
      id: '6',
      title: 'FUND DEPOSITED',
      subtitle: 'UPI · GPAY',
      amount: '₹ 500.0',
      date: '19/06/2025 [ 11:18:10 PM ]',
      previousBalance: '₹ 0.0',
      type: 'credit',
      icon: '💰',
      bidId: 'diwi13k1939dr',
    },
  ];

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSidebarClose = () => {
    setIsSidebarOpen(false);
  };

  const handleMenuToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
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

  const renderTransactionItem = ({ item }: { item: Transaction }) => {
    const isSelected = selectedTransaction === item.id;
    return (
      <View>
        <TouchableOpacity
          style={styles.transactionCard}
          onPress={() => setSelectedTransaction(isSelected ? null : item.id)}
          activeOpacity={0.7}
        >
          <View style={styles.transactionLeft}>
            <View style={styles.iconContainer}>
              <Text style={styles.iconText}>{item.icon}</Text>
            </View>
            <View style={styles.transactionInfo}>
              <Text style={styles.transactionTitle}>{item.title}</Text>
              <Text style={styles.transactionSubtitle}>{item.subtitle}</Text>
            </View>
          </View>
          <View style={styles.transactionRight}>
            <View style={styles.amountRow}>
              <Text style={[styles.amount, item.type === 'credit' ? styles.creditAmount : styles.debitAmount]}>
                {item.amount}
              </Text>
              <View style={[styles.badge, item.type === 'credit' ? styles.creditBadge : styles.debitBadge]}>
                <Text style={styles.badgeText}>{item.type === 'credit' ? '+' : '-'}</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
        <View style={styles.transactionFooter}>
          <Text style={styles.footerText}>{item.date}</Text>
          <Text style={styles.footerText}>Previous Balance : {item.previousBalance}</Text>
        </View>
        {isSelected && item.bidId && (
          <View style={styles.detailsCard}>
            <Text style={styles.detailsTitle}>Transaction Details:</Text>
            <Text style={styles.detailsBidTitle}>BID {item.title}</Text>
            {item.jodiDigit && (
              <Text style={styles.detailsText}>Jodi Digit - [ {item.jodiDigit} ]</Text>
            )}
            <Text style={styles.detailsText}>BID ID = {item.bidId}</Text>
          </View>
        )}
        <View style={styles.divider} />
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#D2042D" />
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Image source={backIcon} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>PASSBOOK</Text>
        </View>
      </View>
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Text style={styles.searchIconText}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search By All"
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterIconText}>▼</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={transactions}
        renderItem={renderTransactionItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
      {!isKeyboardVisible && (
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
      )}
      {isSidebarOpen && (
        <SidebarMenuScreen
          navigation={navigation}
          onClose={handleSidebarClose}
        />
      )}
      <AnimatedSidebar
        visible={isSidebarOpen}
        onClose={handleSidebarClose}
        navigation={navigation}
        widthPct={0.84}
        backdropOpacity={0.45}
      />
    </SafeAreaView>
  );
};

export default PassbookScreen;
