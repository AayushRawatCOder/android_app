import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './HowToPlayScreen.styles.ts';
import { NavigationProps } from '../../../types';
import backarrow from '../../../assets/icons/backarrow.png'

const HowToPlayScreen: React.FC<NavigationProps> = ({ navigation }) => {
  // Mock data for tutorial videos
  const tutorials = [
    {
      id: '1',
      title: 'How to deposit',
      description: 'By clicking on the video you can see how to deposit money in the application',
      thumbnail: require('../../../assets/images/deposit-thumbnail.png'), // You'll need to add this image
      youtubeUrl: 'https://youtube.com/your-deposit-video', // Replace with actual URL
    },
    {
      id: '2',
      title: 'How to withdraw',
      description: 'By clicking on the video you can see how to withdraw money in the application',
      thumbnail: require('../../../assets/images/deposit-thumbnail.png'), // You'll need to add this image
      youtubeUrl: 'https://youtube.com/your-withdraw-video', // Replace with actual URL
    },
  ];


// Update the handleVideoPress function
// const handleVideoPress = async (youtubeUrl: string) => {
//   try {
//     const supported = await Linking.canOpenURL(youtubeUrl);
    
//     if (supported) {
//       await Linking.openURL(youtubeUrl);
//     } else {
//       console.log("Don't know how to open this URL: " + youtubeUrl);
//     }
//   } catch (error) {
//     console.log('Error opening URL:', error);
//   }
// };
  const handleVideoPress = (youtubeUrl: string) => {
    // In a real app, you would open the YouTube URL or an in-app video player
    console.log('Opening video:', youtubeUrl);
    // You could use Linking.openURL(youtubeUrl) or a WebView
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Image source={backarrow} style={styles.backIcon}/>
        </TouchableOpacity>
        <Text style={styles.title}>HOW TO PLAY</Text>
        <View style={styles.languageSelector}>
          <Text style={styles.languageText}>EN</Text>
        </View>
      </View>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.tutorialsContainer}>
          {tutorials.map((tutorial) => (
            <TouchableOpacity
              key={tutorial.id}
              style={styles.tutorialCard}
              onPress={() => handleVideoPress(tutorial.youtubeUrl)}
              activeOpacity={0.7}
            >
              <View style={styles.thumbnailContainer}>
                <Image
                  source={tutorial.thumbnail}
                  style={styles.thumbnail}
                  resizeMode="cover"
                />
                <View style={styles.youtubeOverlay}>
                  <Text style={styles.youtubeIcon}>▶</Text>
                </View>
                <View style={styles.videoLabel}>
                  <Text style={styles.videoLabelText}>YOUTUBE TUTORIAL</Text>
                </View>
              </View>
              
              <View style={styles.tutorialInfo}>
                <Text style={styles.tutorialTitle}>{tutorial.title}</Text>
                <Text style={styles.tutorialDescription}>{tutorial.description}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HowToPlayScreen;