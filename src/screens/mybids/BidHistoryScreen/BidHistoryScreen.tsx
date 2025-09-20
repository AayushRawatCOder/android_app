// src/screens/games/BidHistoryScreen/BidHistoryScreen.tsx
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Modal,
  StatusBar
} from 'react-native';
import { styles } from './BidHistoryScreen.styles';
import { NavigationProps } from '../../../types';

interface BidHistoryItem {
  id: number;
  game: string;
  gameType: string;
  points: number;
  digit: string;
  date: string;
  time: string;
  playType: 'Open' | 'Close';
  bidId: string;
  status: 'win' | 'loss' | 'pending' | 'hold';
  statusText: string;
  backgroundColor: string;
}

interface FilterState {
  gameType: { open: boolean; close: boolean };
  winningStatus: { placed: boolean; win: boolean; loss: boolean; hold: boolean };
  games: { [key: string]: boolean };
}

const BidHistoryScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<FilterState>({
    gameType: { open: false, close: false },
    winningStatus: { placed: false, win: false, loss: false, hold: false },
    games: {
      krantiMorning: true,
      kalyaniMorning: false,
      nandiniMorning: false,
      sridevi: false,
      timeBazar: false,
      madhurDay: false,
      nandiniDay: false,
      milanDay: false,
      kalyan: false,
      srideviNight: false,
      madhurNight: false,
      milanNight: false,
      rajdhaniNight: false,
    }
  });

  const allBidHistory: BidHistoryItem[] = [
    {
      id: 1,
      game: 'KRANTI MORNING',
      gameType: 'Double Pana',
      points: 100,
      digit: '223',
      date: '19/06/2025',
      time: '11:18:10 PM',
      playType: 'Open',
      bidId: 'Sow4guceBrrmgejap',
      status: 'win',
      statusText: 'Congratulations ! 50000.0 ! You Win 🎉',
      backgroundColor: '#4CAF50'
    },
    {
      id: 2,
      game: 'SRIDEVI',
      gameType: 'Single Digit',
      points: 10,
      digit: '1',
      date: '19/06/2025',
      time: '11:18:10 PM',
      playType: 'Close',
      bidId: 'Sow4guceBrrmgejap',
      status: 'pending',
      statusText: 'Best Of Luck 🏆',
      backgroundColor: '#E91E63'
    },
    {
      id: 3,
      game: 'KALYANI MORNING',
      gameType: 'Half Sangam',
      points: 100,
      digit: '2-127',
      date: '19/06/2025',
      time: '11:18:10 PM',
      playType: 'Close',
      bidId: 'Sow4guceBrrmgejap',
      status: 'loss',
      statusText: 'Better Luck Next Time 🤞',
      backgroundColor: '#F44336'
    },
    {
      id: 4,
      game: 'NANDINI MORNING',
      gameType: 'Single Pana',
      points: 50,
      digit: '456',
      date: '18/06/2025',
      time: '10:30 AM',
      playType: 'Open',
      bidId: 'Abc123DefGhi456',
      status: 'win',
      statusText: 'Congratulations ! 2500.0 ! You Win 🎉',
      backgroundColor: '#4CAF50'
    },
    {
      id: 5,
      game: 'TIME BAZAR',
      gameType: 'Jodi',
      points: 200,
      digit: '67',
      date: '18/06/2025',
      time: '02:00 PM',
      playType: 'Close',
      bidId: 'TimeBzr789Xyz',
      status: 'hold',
      statusText: 'Result on Hold ⏳',
      backgroundColor: '#FF9800'
    },
    {
      id: 6,
      game: 'MILAN DAY',
      gameType: 'Single Digit',
      points: 25,
      digit: '8',
      date: '17/06/2025',
      time: '01:45 PM',
      playType: 'Open',
      bidId: 'MilanDay456Abc',
      status: 'loss',
      statusText: 'Better Luck Next Time 🤞',
      backgroundColor: '#F44336'
    }
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Game name mapping for filter
  const gameNameMapping: { [key: string]: string } = {
    krantiMorning: 'KRANTI MORNING',
    kalyaniMorning: 'KALYANI MORNING',
    nandiniMorning: 'NANDINI MORNING',
    sridevi: 'SRIDEVI',
    timeBazar: 'TIME BAZAR',
    madhurDay: 'MADHUR DAY',
    nandiniDay: 'NANDINI DAY',
    milanDay: 'MILAN DAY',
    kalyan: 'KALYAN',
    srideviNight: 'SRIDEVI NIGHT',
    madhurNight: 'MADHUR NIGHT',
    milanNight: 'MILAN NIGHT',
    rajdhaniNight: 'RAJDHANI NIGHT',
  };

  // Apply filters to bid history
  const filteredBidHistory = useMemo(() => {
    let filtered = allBidHistory;

    // Filter by game type
    if (selectedFilters.gameType.open || selectedFilters.gameType.close) {
      filtered = filtered.filter(bid => {
        if (selectedFilters.gameType.open && bid.playType === 'Open') return true;
        if (selectedFilters.gameType.close && bid.playType === 'Close') return true;
        return false;
      });
    }

    // Filter by winning status
    const statusFilters = selectedFilters.winningStatus;
    if (statusFilters.placed || statusFilters.win || statusFilters.loss || statusFilters.hold) {
      filtered = filtered.filter(bid => {
        if (statusFilters.win && bid.status === 'win') return true;
        if (statusFilters.loss && bid.status === 'loss') return true;
        if (statusFilters.hold && bid.status === 'hold') return true;
        if (statusFilters.placed && bid.status === 'pending') return true;
        return false;
      });
    }

    // Filter by games
    const selectedGames = Object.entries(selectedFilters.games)
      .filter(([_, selected]) => selected)
      .map(([key, _]) => gameNameMapping[key])
      .filter(Boolean);

    if (selectedGames.length > 0) {
      filtered = filtered.filter(bid => selectedGames.includes(bid.game));
    }

    return filtered;
  }, [allBidHistory, selectedFilters]);

  const toggleGameFilter = (game: string) => {
    setSelectedFilters(prev => ({
      ...prev,
      games: {
        ...prev.games,
        [game]: !prev.games[game]
      }
    }));
  };

  const toggleGameTypeFilter = (type: 'open' | 'close') => {
    setSelectedFilters(prev => ({
      ...prev,
      gameType: {
        ...prev.gameType,
        [type]: !prev.gameType[type]
      }
    }));
  };

  const toggleWinningStatusFilter = (status: 'placed' | 'win' | 'loss' | 'hold') => {
    setSelectedFilters(prev => ({
      ...prev,
      winningStatus: {
        ...prev.winningStatus,
        [status]: !prev.winningStatus[status]
      }
    }));
  };

  const resetFilters = () => {
    setSelectedFilters({
      gameType: { open: false, close: false },
      winningStatus: { placed: false, win: false, loss: false, hold: false },
      games: Object.keys(selectedFilters.games).reduce((acc, key) => ({
        ...acc,
        [key]: false
      }), {} as { [key: string]: boolean })
    });
  };

  const applyFilters = () => {
    setFilterModalVisible(false);
    setCurrentPage(1); // Reset to first page when filters are applied
  };

  const renderBidCard = ({ item }: { item: BidHistoryItem }) => (
    <View style={styles.bidCard}>
      <View style={[styles.bidHeader, { backgroundColor: item.backgroundColor }]}>
        <Text style={styles.gameName}>{item.game}</Text>
      </View>

      <View style={styles.bidContent}>
        <View style={styles.bidInfoRow}>
          <Text style={styles.dateText}>{item.date} | {item.time}</Text>
          <Text style={styles.playTypeText}>Play Type: {item.playType}</Text>
        </View>

        <View style={styles.gameDetailsRow}>
          <View style={styles.gameDetail}>
            <Text style={styles.detailLabel}>Game Type</Text>
            <Text style={styles.detailValue}>{item.gameType}</Text>
          </View>
          <View style={styles.gameDetail}>
            <Text style={styles.detailLabel}>Points</Text>
            <Text style={styles.detailValue}>{item.points}</Text>
          </View>
          <View style={styles.gameDetail}>
            <Text style={styles.detailLabel}>Digit</Text>
            <Text style={styles.detailValue}>{item.digit}</Text>
          </View>
        </View>

        <Text style={styles.bidId}>BID ID: {item.bidId}</Text>
        <Text style={[styles.statusMessage, { color: item.backgroundColor }]}>
          {item.statusText}
        </Text>
      </View>
    </View>
  );

  const renderFilterModal = () => (
    <Modal
      visible={filterModalVisible}
      transparent={true}
      animationType="slide"
      onRequestClose={() => setFilterModalVisible(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.filterModal}>
          <View style={styles.filterHeader}>
            <Text style={styles.filterTitle}>FILTER TYPE</Text>
          </View>

          <ScrollView style={styles.filterContent}>
            {/* Game Type Filter */}
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>By Game Type</Text>
              <View style={styles.checkboxRow}>
                <TouchableOpacity
                  style={styles.checkbox}
                  onPress={() => toggleGameTypeFilter('open')}
                >
                  <View style={[styles.checkboxInner, selectedFilters.gameType.open && styles.checked]} />
                  <Text style={styles.checkboxLabel}>Open</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.checkbox}
                  onPress={() => toggleGameTypeFilter('close')}
                >
                  <View style={[styles.checkboxInner, selectedFilters.gameType.close && styles.checked]} />
                  <Text style={styles.checkboxLabel}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Winning Status Filter */}
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>By Winning Status</Text>
              <View style={styles.checkboxGrid}>
                <TouchableOpacity
                  style={styles.checkbox}
                  onPress={() => toggleWinningStatusFilter('placed')}
                >
                  <View style={[styles.checkboxInner, selectedFilters.winningStatus.placed && styles.checked]} />
                  <Text style={styles.checkboxLabel}>Placed</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.checkbox}
                  onPress={() => toggleWinningStatusFilter('win')}
                >
                  <View style={[styles.checkboxInner, selectedFilters.winningStatus.win && styles.checked]} />
                  <Text style={styles.checkboxLabel}>Win</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.checkbox}
                  onPress={() => toggleWinningStatusFilter('loss')}
                >
                  <View style={[styles.checkboxInner, selectedFilters.winningStatus.loss && styles.checked]} />
                  <Text style={styles.checkboxLabel}>Loss</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.checkbox}
                  onPress={() => toggleWinningStatusFilter('hold')}
                >
                  <View style={[styles.checkboxInner, selectedFilters.winningStatus.hold && styles.checked]} />
                  <Text style={styles.checkboxLabel}>Hold</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Games Filter */}
            <View style={styles.filterSection}>
              <Text style={styles.filterSectionTitle}>By Games</Text>
              <View style={styles.gamesGrid}>
                {Object.entries(selectedFilters.games).map(([key, value]) => (
                  <TouchableOpacity
                    key={key}
                    style={styles.gameCheckbox}
                    onPress={() => toggleGameFilter(key)}
                  >
                    <View style={[styles.checkboxInner, value && styles.checked]} />
                    <Text style={styles.gameCheckboxLabel}>
                      {gameNameMapping[key] || key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>

          <View style={styles.filterActions}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setFilterModalVisible(false)}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.setFilterButton}
              onPress={applyFilters}
            >
              <Text style={styles.setFilterButtonText}>Set Filter</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  const renderPagination = () => {
    const totalItems = filteredBidHistory.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    if (totalPages <= 1) return null;

    return (
      <View style={styles.paginationContainer}>
        <TouchableOpacity
          style={styles.paginationButton}
          onPress={() => setCurrentPage(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
        >
          <Text style={[styles.paginationText, currentPage === 1 && styles.disabledText]}>
            ← Previous
          </Text>
        </TouchableOpacity>

        <View style={styles.pageNumbers}>
          <TouchableOpacity style={[styles.pageNumber, styles.activePage]}>
            <Text style={styles.activePageText}>{currentPage}</Text>
          </TouchableOpacity>
          {currentPage < totalPages && (
            <>
              <TouchableOpacity
                style={styles.pageNumber}
                onPress={() => setCurrentPage(currentPage + 1)}
              >
                <Text style={styles.pageNumberText}>{currentPage + 1}</Text>
              </TouchableOpacity>
              {currentPage + 1 < totalPages && (
                <TouchableOpacity
                  style={styles.pageNumber}
                  onPress={() => setCurrentPage(currentPage + 2)}
                >
                  <Text style={styles.pageNumberText}>{currentPage + 2}</Text>
                </TouchableOpacity>
              )}
              {totalPages > currentPage + 2 && (
                <>
                  <Text style={styles.pageNumberText}>...</Text>
                  <TouchableOpacity
                    style={styles.pageNumber}
                    onPress={() => setCurrentPage(totalPages)}
                  >
                    <Text style={styles.pageNumberText}>{totalPages}</Text>
                  </TouchableOpacity>
                </>
              )}
            </>
          )}
        </View>

        <TouchableOpacity
          style={styles.paginationButton}
          onPress={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
        >
          <Text style={[styles.paginationText, currentPage === totalPages && styles.disabledText]}>
            Next →
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#E91E63" barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerLeft}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.headerTitle}>Bid HISTORY</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setFilterModalVisible(true)}
        >
          <Text style={styles.filterIcon}>⚏</Text>
        </TouchableOpacity>
      </View>

      {/* Results Summary */}
      <View style={styles.summaryContainer}>
        <Text style={styles.summaryText}>
          Showing {filteredBidHistory.length} results
          {filteredBidHistory.length !== allBidHistory.length && (
            <Text style={styles.filteredText}> (filtered from {allBidHistory.length})</Text>
          )}
        </Text>
        {(selectedFilters.gameType.open || selectedFilters.gameType.close ||
          Object.values(selectedFilters.winningStatus).some(Boolean) ||
          Object.values(selectedFilters.games).some(Boolean)) && (
          <TouchableOpacity onPress={resetFilters}>
            <Text style={styles.clearFiltersText}>Clear All Filters</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={filteredBidHistory.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)}
        renderItem={renderBidCard}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={renderPagination}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No bid history found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your filters</Text>
          </View>
        )}
      />

      {renderFilterModal()}
    </SafeAreaView>
  );
};

export default BidHistoryScreen;