import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Modal,
  StatusBar,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation } from '@react-navigation/native';
import { styles } from './BidHistoryScreen.styles';
import FilterIcon from '../../../assets/icons/filter-f 1.png';

type PlayType = 'Open' | 'Close';
type BidStatus = 'win' | 'loss' | 'pending' | 'hold';

interface BidHistoryItem {
  id: number;
  game: string;
  gameType: string;
  points: number;
  digit: string;
  date: string;
  time: string;
  playType: PlayType;
  bidId: string;
  status: BidStatus;
  statusText: string;
  backgroundColor: string;
}

interface FilterState {
  gameType: { open: boolean; close: boolean };
  winningStatus: { placed: boolean; win: boolean; loss: boolean; hold: boolean };
  games: { [key: string]: boolean };
}

type BidHistoryRouteParams = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  backgroundColor: string;
  // Optional: allow screen caller to seed filters or items
  initialFilters?: Partial<FilterState>;
  items?: BidHistoryItem[];
};

const BidHistoryScreen: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const {
    title,
    subtitle,
    icon,
    backgroundColor,
    initialFilters,
    items,
  } = route.params as BidHistoryRouteParams;

  const defaultFilters: FilterState = {
    gameType: { open: false, close: false },
    winningStatus: { placed: false, win: true, loss: false, hold: false },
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
    },
  };

  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<FilterState>({
    ...defaultFilters,
    ...initialFilters,
    gameType: { ...defaultFilters.gameType, ...(initialFilters?.gameType || {}) },
    winningStatus: { ...defaultFilters.winningStatus, ...(initialFilters?.winningStatus || {}) },
    games: { ...defaultFilters.games, ...(initialFilters?.games || {}) },
  });

  const fallbackItems: BidHistoryItem[] = [
    {
      id: 1,
      game: 'KRANTI MORNING',
      gameType: 'Double Pana',
      points: 100,
      digit: '223',
      date: '19/06/2025',
      time: '11:18:10 PM',
      playType: 'Open',
      bidId: 'Sow4guce8Binnrjcjeje',
      status: 'win',
      statusText: 'Congratulations ! 30000.0 ! You Win 🎉',
      backgroundColor: '#4CAF50',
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
      bidId: 'Sow4guce8Binnrjcjeje',
      status: 'pending',
      statusText: 'Best Of Luck 🏆',
      backgroundColor: '#E91E63',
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
      bidId: 'Sow4guce8Binnrjcjeje',
      status: 'loss',
      statusText: 'Better Luck Next Time 🤞',
      backgroundColor: '#F44336',
    },
  ];

  const allBidHistory: BidHistoryItem[] = items && items.length ? items : fallbackItems;

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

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

  const filteredBidHistory = useMemo(() => {
    let filtered = allBidHistory;

    if (selectedFilters.gameType.open || selectedFilters.gameType.close) {
      filtered = filtered.filter(bid => {
        if (selectedFilters.gameType.open && bid.playType === 'Open') return true;
        if (selectedFilters.gameType.close && bid.playType === 'Close') return true;
        return false;
      });
    }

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
      games: { ...prev.games, [game]: !prev.games[game] },
    }));
  };

  const toggleGameTypeFilter = (type: 'open' | 'close') => {
    setSelectedFilters(prev => ({
      ...prev,
      gameType: { ...prev.gameType, [type]: !prev.gameType[type] },
    }));
  };

  const toggleWinningStatusFilter = (status: 'placed' | 'win' | 'loss' | 'hold') => {
    setSelectedFilters(prev => ({
      ...prev,
      winningStatus: { ...prev.winningStatus, [status]: !prev.winningStatus[status] },
    }));
  };

  const resetFilters = () => {
    setSelectedFilters({
      gameType: { open: false, close: false },
      winningStatus: { placed: false, win: false, loss: false, hold: false },
      games: Object.keys(selectedFilters.games).reduce((acc, key) => {
        acc[key] = false;
        return acc;
      }, {} as Record<string, boolean>),
    });
  };

  const applyFilters = () => {
    setFilterModalVisible(false);
    setCurrentPage(1);
  };

  const getAppliedFiltersSummary = () => {
    const filters: string[] = [];
    if (selectedFilters.gameType.open) filters.push('Open');
    if (selectedFilters.gameType.close) filters.push('Close');
    Object.entries(selectedFilters.winningStatus)
      .filter(([_, value]) => value)
      .forEach(([key]) => filters.push(key.charAt(0).toUpperCase() + key.slice(1)));
    Object.entries(selectedFilters.games)
      .filter(([_, value]) => value)
      .forEach(([key]) => filters.push(gameNameMapping[key]));
    return filters.length > 0 ? filters.join(', ') : 'No filters applied';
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
      transparent
      animationType="slide"
      onRequestClose={() => setFilterModalVisible(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.filterModal}>
          <View style={styles.filterHeader}>
            <Text style={styles.filterTitle}>FILTER TYPE</Text>
          </View>
          <ScrollView style={styles.filterContent}>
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
                    <Text style={styles.gameCheckboxLabel}>{gameNameMapping[key]}</Text>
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
            Previous
          </Text>
        </TouchableOpacity>

        <View style={styles.pageNumbers}>
          <Text style={styles.pageNumberText}>{currentPage}</Text>
          {currentPage < totalPages && <Text style={styles.pageNumberText}>...</Text>}
          <Text style={styles.pageNumberText}>{totalPages}</Text>
        </View>

        <TouchableOpacity
          style={styles.paginationButton}
          onPress={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
        >
          <Text style={[styles.paginationText, currentPage === totalPages && styles.disabledText]}>
            Next
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  const pagedData = filteredBidHistory.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={backgroundColor || '#D70F2F'} barStyle="light-content" />
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerLeft}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
          <Text style={styles.headerTitle}>{title || 'Bid HISTORY'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setFilterModalVisible(true)}
        >
          <Image source={FilterIcon} style={styles.illusImage} />
        </TouchableOpacity>
      </View>
      <View style={styles.summaryContainer}>
        <Text style={styles.summaryText}>
          {filteredBidHistory.length} x 886
        </Text>
        <TouchableOpacity onPress={resetFilters} style={styles.clearFiltersButton}>
          <Text style={styles.clearFiltersText}>Clear Filter</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.appliedFiltersContainer}>
        <Text style={styles.appliedFiltersText}>
          Applied Filters: {getAppliedFiltersSummary()}
        </Text>
      </View>

      <FlatList
        data={pagedData}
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
