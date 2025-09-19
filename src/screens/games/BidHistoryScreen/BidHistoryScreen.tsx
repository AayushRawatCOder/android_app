// src/screens/games/BidHistoryScreen/BidHistoryScreen.tsx
import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { styles } from './BidHistoryScreen.styles';
import { NavigationProps } from '../../../types';

const BidHistoryScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filters = [
    { id: 'all', name: 'All Bids' },
    { id: 'win', name: 'Won' },
    { id: 'loss', name: 'Lost' },
    { id: 'pending', name: 'Pending' },
  ];

  const bidHistory = [
    { id: 1, game: 'KALYAN MORNING', betType: 'Single Digit', numbers: '5', amount: 100, status: 'win', result: '5', date: '04/17/2025', time: '10:30 AM' },
    { id: 2, game: 'NANDINI MORNING', betType: 'Jodi', numbers: '45', amount: 500, status: 'loss', result: '67', date: '04/17/2025', time: '10:30 PM' },
    { id: 3, game: 'SHRIDEVI', betType: 'Single Pana', numbers: '123', amount: 200, status: 'pending', result: '---', date: '04/17/2025', time: '08:00 PM' },
    { id: 4, game: 'TIME BAZAR', betType: 'Single Digit', numbers: '7', amount: 150, status: 'win', result: '7', date: '04/16/2025', time: '02:00 PM' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'win': return '#4CAF50';
      case 'loss': return '#F44336';
      case 'pending': return '#FF9800';
      default: return '#757575';
    }
  };

  const getFilteredBids = () => {
    if (selectedFilter === 'all') return bidHistory;
    return bidHistory.filter(bid => bid.status === selectedFilter);
  };

  const renderBidItem = ({ item }: any) => (
    <View style={styles.bidCard}>
      <View style={styles.bidHeader}>
        <Text style={styles.gameName}>{item.game}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{item.status.toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.bidDetails}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Bet Type:</Text>
          <Text style={styles.detailValue}>{item.betType}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Numbers:</Text>
          <Text style={styles.detailValue}>{item.numbers}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Amount:</Text>
          <Text style={styles.detailValue}>₹{item.amount}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Result:</Text>
          <Text style={[styles.detailValue, { color: getStatusColor(item.status) }]}>{item.result}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Date & Time:</Text>
          <Text style={styles.detailValue}>{item.date} {item.time}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← My Bid History</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter.id}
              style={[styles.filterButton, selectedFilter === filter.id && styles.selectedFilter]}
              onPress={() => setSelectedFilter(filter.id)}
            >
              <Text style={[styles.filterText, selectedFilter === filter.id && styles.selectedFilterText]}>
                {filter.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={getFilteredBids()}
        renderItem={renderBidItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default BidHistoryScreen;