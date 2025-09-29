import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList, Image } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { styles } from './DigitOneResultHistory.style';
import { SafeAreaView } from 'react-native-safe-area-context';
import backarrow from '../../../assets/icons/backarrow.png'

interface TimeResult {
  id: string;
  time: string;
  result: string;
  isHidden?: boolean;
}

const DigitOneResultHistory: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation();

  const { title, subtitle, icon, backgroundColor } = route.params as {
    id: string;
    title: string;
    subtitle: string;
    icon: string;
    backgroundColor: string;
  };

  const [initialSelectedDate] = useState('04/07/2025');
  const [results] = useState<TimeResult[]>([
    { id: '1', time: '10:00 AM', result: '123-6' },
    { id: '2', time: '11:00 AM', result: '123-6' },
    { id: '3', time: '12:00 PM', result: '123-6' },
    { id: '4', time: '01:00 PM', result: '123-6' },
    { id: '5', time: '02:00 PM', result: '123-6' },
    { id: '6', time: '03:00 PM', result: '123-6' },
    { id: '7', time: '04:00 PM', result: '***-*', isHidden: true },
    { id: '8', time: '05:00 PM', result: '***-*', isHidden: true },
    { id: '9', time: '07:00 PM', result: '***-*', isHidden: true },
    { id: '10', time: '08:00 PM', result: '***-*', isHidden: true },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date(2025, 7, 3));
  const [selectedDate, setSelectedDate] = useState(initialSelectedDate);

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

  const handleDayPress = (day: number) => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(newDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).replace(/,/, ''));
    setModalVisible(false);
  };

  const renderTimeResult = ({ item }: { item: TimeResult }) => (
    <View style={styles.resultRow}>
      <Text style={styles.timeText}>{item.time}</Text>
      <Text style={[styles.resultText, item.isHidden && styles.hiddenResult]}>
        {item.result}
      </Text>
    </View>
  );

  const renderCalendarDay = (day: number | null, index: number) => {
    const isSelected = day === new Date(2025, 7, 3).getDate() && new Date().getMonth() === currentDate.getMonth() && new Date().getFullYear() === currentDate.getFullYear();
    const isToday = day === new Date().getDate() && new Date().getMonth() === currentDate.getMonth() && new Date().getFullYear() === currentDate.getFullYear();

    return (
      <TouchableOpacity
        key={index}
        style={[
          styles.calendarDay,
          isSelected && styles.selectedDay,
          isToday && styles.todayDay
        ]}
        disabled={!day}
        onPress={() => day && handleDayPress(day)}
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
        data={results}
        renderItem={renderTimeResult}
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
              <Text style={styles.calendarTitle}>{formatMonth(currentDate)}</Text>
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

export default DigitOneResultHistory;