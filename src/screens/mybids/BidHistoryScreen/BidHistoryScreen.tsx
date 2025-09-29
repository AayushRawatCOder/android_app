import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Modal,
  StatusBar,
  Image,
  ScrollView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './BidHistoryScreen.styles';
import filterIcon from '../../../assets/icons/filter-f 1.png'
import backarrow from '../../../assets/icons/backarrow.png'
import { useNavigation } from '@react-navigation/native';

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

const defaultFilters: FilterState = {
  gameType: { open: false, close: false },
  winningStatus: { placed: false, win: true, loss: false, hold: false },
  games: Object.keys(gameNameMapping).reduce((acc, k) => ({ ...acc, [k]: k === 'krantiMorning' }), {} as Record<string, boolean>),
};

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
      statusText: 'Better Luck Next Time 👎🏻',
      backgroundColor: '#F44336',
    },
  ];

const BidHistoryScreen: React.FC = () => {
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<FilterState>(defaultFilters);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const navigation = useNavigation();

  const allBidHistory = fallbackItems;

  const filteredBidHistory = useMemo(() => {
    let filtered = allBidHistory;

    if (selectedFilters.gameType.open || selectedFilters.gameType.close) {
      filtered = filtered.filter(bid =>
        (selectedFilters.gameType.open && bid.playType === 'Open') ||
        (selectedFilters.gameType.close && bid.playType === 'Close'),
      );
    }

    const s = selectedFilters.winningStatus;
    if (s.placed || s.win || s.loss || s.hold) {
      filtered = filtered.filter(bid =>
        (s.win && bid.status === 'win') ||
        (s.loss && bid.status === 'loss') ||
        (s.hold && bid.status === 'hold') ||
        (s.placed && bid.status === 'pending'),
      );
    }

    const selectedGames = Object.entries(selectedFilters.games)
      .filter(([, v]) => v)
      .map(([k]) => gameNameMapping[k])
      .filter(Boolean);

    if (selectedGames.length) {
      filtered = filtered.filter(bid => selectedGames.includes(bid.game));
    }

    return filtered;
  }, [allBidHistory, selectedFilters]);

  const resetFilters = () => {
    setSelectedFilters({
      gameType: { open: false, close: false },
      winningStatus: { placed: false, win: false, loss: false, hold: false },
      games: Object.keys(selectedFilters.games).reduce((acc, key) => ({ ...acc, [key]: false }), {} as Record<string, boolean>),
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
      .filter(([, v]) => v)
      .forEach(([k]) => filters.push(k.charAt(0).toUpperCase() + k.slice(1)));
    Object.entries(selectedFilters.games)
      .filter(([, v]) => v)
      .forEach(([k]) => filters.push(gameNameMapping[k]));
    return filters.length ? filters.join(', ') : 'No filters applied';
  };

  const toggleGameType = (k: 'open' | 'close') =>
    setSelectedFilters(p => ({ ...p, gameType: { ...p.gameType, [k]: !p.gameType[k] } }));
  const toggleWinStatus = (k: 'placed' | 'win' | 'loss' | 'hold') =>
    setSelectedFilters(p => ({ ...p, winningStatus: { ...p.winningStatus, [k]: !p.winningStatus[k] } }));
  const toggleGame = (key: string) =>
    setSelectedFilters(p => ({ ...p, games: { ...p.games, [key]: !p.games[key] } }));

  const pagedData = filteredBidHistory.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const renderBidCard = ({ item }: { item: BidHistoryItem }) => {
  return (
    <View style={[styles.bidCard, { borderRadius: 18 }]}>
      <View style={[styles.bidHeader, { backgroundColor: item.backgroundColor }]}>
        <Text style={[styles.gameName, {fontWeight: '900', color: '#f8f9faff' }]}>
          {item.game}
        </Text>
      </View>

      <View style={[styles.bidContent, { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 16 }]}>
        <View style={[styles.bidInfoRow, { alignItems: 'flex-start', paddingTop: 0, paddingBottom: 12 }]}>
          <Text style={{color: '#0A0F1A', fontWeight: '800' }}>
            {item.date} [ {item.time} ]
          </Text>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{color: '#9AA3AE', fontWeight: '900' }}>Play Type</Text>
            <Text style={{color: '#0A0F1A', fontWeight: '900' }}>{item.playType}</Text>
          </View>
        </View>

        <View style={[styles.dottedDivider, { marginBottom: 16 }]} />

        <View style={[styles.gameDetailsRow, { borderBottomWidth: 0, marginBottom: 0, paddingBottom: 0 }]}>
          <View style={styles.gameDetail}>
            <Text style={[styles.detailLabel]}>{'Game Type'}</Text>
            <Text style={[styles.detailValue, {fontWeight: '900' }]}>{item.gameType}</Text>
          </View>
          <View style={styles.gameDetail}>
            <Text style={[styles.detailLabel]}>{'Points'}</Text>
            <Text style={[styles.detailValue, {fontWeight: '900' }]}>{item.points}</Text>
          </View>
          <View style={styles.gameDetail}>
            <Text style={[styles.detailLabel]}>{'Digit'}</Text>
            <Text style={[styles.detailValue, {fontWeight: '900' }]}>{item.digit}</Text>
          </View>
        </View>

        <View style={{ height: 1.5, backgroundColor: '#D7DDE4', marginTop: 12 }} />

        <Text style={[styles.bidId, { textAlign: 'center', marginTop: 10, fontSize: 16, fontWeight: '900' }]}>
          BID ID : <Text style={{ color: '#2B3440' }}>{item.bidId}</Text>
        </Text>

        <View style={{ height: 1.5, backgroundColor: '#D7DDE4', marginTop: 12 }} />

        <Text style={[styles.statusMessage, { color: item.backgroundColor,fontWeight: '900', marginTop: 14 }]}>
          {item.statusText}
        </Text>
      </View>
    </View>
  );
};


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
          <Text style={[styles.paginationText, currentPage === 1 && styles.disabledText]}>Previous</Text>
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
          <Text style={[styles.paginationText, currentPage === totalPages && styles.disabledText]}>Next</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderFilterModal = () => (
  <Modal visible={filterModalVisible} transparent animationType="slide" onRequestClose={() => setFilterModalVisible(false)}>
    <View style={styles.modalOverlay}>
      <View style={styles.filterModal}>
        <View style={styles.filterHeader}>
          <Text style={styles.filterTitle}>FILTER TYPE</Text>
        </View>

        <ScrollView style={styles.filterContent}>
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>By Game Type</Text>
            <View style={styles.checkboxRow}>
              <TouchableOpacity style={styles.checkbox} onPress={() => toggleGameType('open')}>
                <View 
                  style={[
                    styles.checkboxInner, 
                    selectedFilters.gameType.open && styles.checked
                  ]} 
                >
                  {selectedFilters.gameType.open && (
                    <Text style={styles.checkIcon}>✔</Text>
                  )}
                </View>
                <Text style={styles.checkboxLabel}>Open</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.checkbox} onPress={() => toggleGameType('close')}>
                <View 
                  style={[
                    styles.checkboxInner, 
                    selectedFilters.gameType.close && styles.checked
                  ]} 
                >
                  {selectedFilters.gameType.close && (
                    <Text style={styles.checkIcon}>✔</Text>
                  )}
                </View>
                <Text style={styles.checkboxLabel}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>By Winning Status</Text>
            <View style={styles.checkboxGrid}>
              <TouchableOpacity style={styles.checkbox} onPress={() => toggleWinStatus('placed')}>
                <View style={[styles.checkboxInner, selectedFilters.winningStatus.placed && styles.checked]}>
                  {selectedFilters.winningStatus.placed && (
                    <Text style={styles.checkIcon}>✔</Text>
                  )}
                </View>
                <Text style={styles.checkboxLabel}>Placed</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.checkbox} onPress={() => toggleWinStatus('win')}>
                <View style={[styles.checkboxInner, selectedFilters.winningStatus.win && styles.checked]}>
                  {selectedFilters.winningStatus.win && (
                    <Text style={styles.checkIcon}>✔</Text>
                  )}
                </View>
                <Text style={styles.checkboxLabel}>Win</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.checkbox} onPress={() => toggleWinStatus('loss')}>
                <View style={[styles.checkboxInner, selectedFilters.winningStatus.loss && styles.checked]}>
                  {selectedFilters.winningStatus.loss && (
                    <Text style={styles.checkIcon}>✔</Text>
                  )}
                </View>
                <Text style={styles.checkboxLabel}>Loss</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.checkbox} onPress={() => toggleWinStatus('hold')}>
                <View style={[styles.checkboxInner, selectedFilters.winningStatus.hold && styles.checked]}>
                  {selectedFilters.winningStatus.hold && (
                    <Text style={styles.checkIcon}>✔</Text>
                  )}
                </View>
                <Text style={styles.checkboxLabel}>Hold</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>By Games</Text>
            <View style={styles.gamesGrid}>
              {Object.entries(selectedFilters.games).map(([key, value]) => (
                <TouchableOpacity key={key} style={styles.gameCheckbox} onPress={() => toggleGame(key)}>
                  <View style={[styles.checkboxInner, value && styles.checked]}>
                    {value && (
                      <Text style={styles.checkIcon}>✔</Text>
                    )}
                  </View>
                  <Text style={styles.gameCheckboxLabel}>{gameNameMapping[key]}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>

        <View style={styles.filterActions}>
          <TouchableOpacity style={styles.cancelButton} onPress={() => setFilterModalVisible(false)}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.setFilterButton} onPress={applyFilters}>
            <Text style={styles.setFilterButtonText}>Set Filter</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </Modal>
);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={Platform.OS === 'android' ? '#D70F2F' : undefined} barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity style={styles.headerLeft} onPress={() => navigation.goBack()}>
          <Image source={backarrow} style={styles.backIcon}/>
          <Text style={styles.headerTitle}>Bid HISTORY</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.filterButton} onPress={() => setFilterModalVisible(true)}>
          <Image source={filterIcon} style={styles.inputIconImg} />
        </TouchableOpacity>
      </View>

      <View style={styles.summaryContainer}>
        <Text style={styles.summaryText}>{filteredBidHistory.length} x 886</Text>
        <TouchableOpacity onPress={resetFilters} style={styles.clearFiltersButton}>
          <Text style={styles.clearFiltersText}>Clear Filter</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.appliedFiltersContainer}>
        <Text style={styles.appliedFiltersText}>Applied Filters: {getAppliedFiltersSummary()}</Text>
      </View>

      <FlatList
        data={pagedData}
        keyExtractor={item => item.id.toString()}
        renderItem={renderBidCard}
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
