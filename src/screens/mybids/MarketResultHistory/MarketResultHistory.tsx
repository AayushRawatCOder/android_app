import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList, Image } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { styles } from './MarketResultHistory.styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png'

interface MarketResult {
  id: string;
  name: string;
  number: string;
  isHidden?: boolean;
}

const MarketResultHistory: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation();

  const { title, subtitle, icon, backgroundColor } = route.params as { 
    id: string;
    title: string;
    subtitle: string;
    icon: string;
    backgroundColor: string;
  };

  const [selectedDate, setSelectedDate] = useState('04/07/2025');
  const [marketResults] = useState<MarketResult[]>([
    { id: '1', name: 'KRANTI MORNING', number: '123-65-456' },
    { id: '2', name: 'KALYANI MORNING', number: '123-65-456' },
    { id: '3', name: 'NANDINI MORNING', number: '123-65-456' },
    { id: '4', name: 'SRIDEVI', number: '123-65-456' },
    { id: '5', name: 'TIME BAZAR', number: '123-65-456' },
    { id: '6', name: 'MADHUR DAY', number: '123-6*-***', isHidden: true },
    { id: '7', name: 'NANDINI DAY', number: '***-**-***', isHidden: true },
    { id: '8', name: 'MILAN DAY', number: '***-**-***', isHidden: true },
    { id: '9', name: 'KALYAN', number: '***-**-***', isHidden: true },
    { id: '10', name: 'SRIDEVI NIGHT', number: '***-**-***', isHidden: true },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date(2025, 7, 3));
  const [selectedDay, setSelectedDay] = useState(3);

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }

    return days;
  };

  const formatMonth = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const handleDateSelect = (day: number) => {
    if (day) {
      setSelectedDay(day);
      const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      const formattedDate = `${String(day).padStart(2, '0')}/${String(currentDate.getMonth() + 1).padStart(2, '0')}/${currentDate.getFullYear()}`;
      setSelectedDate(formattedDate);
    }
  };

  const renderMarketResult = ({ item }: { item: MarketResult }) => (
    <View style={styles.resultRow}>
      <Text style={styles.marketName}>{item.name}</Text>
      <Text style={[styles.marketNumber, item.isHidden && styles.hiddenNumber]}>
        {item.number}
      </Text>
    </View>
  );

  const renderCalendarDay = (day: number | null, index: number) => {
    const isSelected = day === selectedDay;
    const isToday = day === 5;

    return (
      <TouchableOpacity
        key={index}
        style={[
          styles.calendarDay,
          isSelected && styles.selectedDay,
          isToday && styles.todayDay
        ]}
        disabled={!day}
        onPress={() => handleDateSelect(day)}
      >
        <Text style={[
          styles.calendarDayText,
          isSelected && styles.selectedDayText,
          isToday && styles.todayDayText,
          !day && styles.emptyDayText
        ]}>
          {day || ''}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Image source={backarrow} style={styles.backIcon}/>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>

      <View style={styles.dateSelector}>
        <Text style={styles.selectDateLabel}>Select Date :</Text>
        <TouchableOpacity 
          style={styles.dateButton}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.dateButtonText}>{selectedDate}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.resultsContainer}>
        <FlatList
          data={marketResults}
          renderItem={renderMarketResult}
          keyExtractor={(item) => item.id}
          style={styles.resultsList}
          showsVerticalScrollIndicator={false}
        />
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.calendarHeader}>
              <Text style={styles.calendarTitle}>Mon, Aug {selectedDay}</Text>
            </View>
            
            <View style={styles.calendarNavigation}>
              <TouchableOpacity 
                style={styles.navButton}
                onPress={() => navigateMonth('prev')}
              >
                <Text style={styles.navArrow}>‹</Text>
              </TouchableOpacity>
              
              <Text style={styles.monthYear}>{formatMonth(currentDate)}</Text>
              
              <TouchableOpacity 
                style={styles.navButton}
                onPress={() => navigateMonth('next')}
              >
                <Text style={styles.navArrow}>›</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.weekDaysHeader}>
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                <Text key={index} style={styles.weekDay}>{day}</Text>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {generateCalendarDays().map((day, index) => 
                renderCalendarDay(day, index)
              )}
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>CANCEL</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.okButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.okButtonText}>OK</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default MarketResultHistory;