// import React from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { View, Image } from 'react-native';
// import { useNavigation } from '@react-navigation/native';

// // Import your existing tab screens
// import HomeScreen from '../screens/home/HomeScreen';
// import WalletScreen from '../screens/wallet/WalletScreen';
// import HelpSupportScreen from '../screens/support/HelpSupportScreen';
// import HelpSupportScreen2 from '../screens/support/HelpSupportScreen/HelpSupportScreen2';
// import BidsMainScreen from '../screens/mybids/BidsMainScreen';

// // Import icons
// import BidsIcon from '../assets/icons/gavel.png';
// import PassbookIcon from '../assets/icons/Passbook.png';
// import HomeIcon from '../assets/icons/Home.png';
// import FundsIcon from '../assets/icons/empty-wallet.png';
// import SupportIcon from '../assets/icons/bubble.left.and.text.bubble.right.fill (1).png';

// // Import the new AppHeader
// import AppHeader from '../components/common/AppHeader';


// const Tab = createBottomTabNavigator();

// const MainTabNavigator = () => {
//   // Wrapper component for screens with header
//   const ScreenWithHeader = ({ children, showMenuButton = false }: any) => {
//     const navigation = useNavigation();

//     return (
//       <View style={{ flex: 1, backgroundColor: '#F5F5F5' }}>
//         <View style={{ flex: 1 }}>{children}</View>
//       </View>
//     );
//   };

//   return (
//     <Tab.Navigator
//       initialRouteName="Home"
//       screenOptions={{
//         headerShown: false,
//         tabBarStyle: {
//           backgroundColor: '#FFFFFF',
//           borderTopWidth: 1,
//           borderTopColor: '#E0E0E0',
//           height: 70,
//           paddingVertical: 5,
//           shadowColor: '#000',
//           shadowOffset: { width: 0, height: -2 },
//           shadowOpacity: 0.1,
//           shadowRadius: 4,
//           elevation: 8,
//         },
//         tabBarLabelStyle: {
//           fontSize: 12,
//           fontWeight: '500',
//           marginTop: 4,
//         },
//         tabBarActiveTintColor: '#D70F2F',
//         tabBarInactiveTintColor: '#999',
//       }}
//     >
//       <Tab.Screen
//         name="My Bids"
//         options={{
//           tabBarIcon: ({ focused }) => (
//             <Image
//               source={BidsIcon}
//               style={{
//                 width: 24,
//                 height: 24,
//                 tintColor: focused ? '#D70F2F' : '#000',
//               }}
//               resizeMode="contain"
//             />
//           ),
//         }}
//       >
//         {({ navigation, route }) => (
//           <ScreenWithHeader>
//             <BidsMainScreen navigation={navigation} route={route} />
//           </ScreenWithHeader>
//         )}
//       </Tab.Screen>

//       <Tab.Screen
//         name="Passbook"
//         options={{
//           tabBarIcon: ({ focused }) => (
//             <Image
//               source={PassbookIcon}
//               style={{
//                 width: 24,
//                 height: 24,
//                 tintColor: focused ? '#D70F2F' : '#000',
//               }}
//               resizeMode="contain"
//             />
//           ),
//         }}
//       >
//         {props => (
//           <ScreenWithHeader>
//             <WalletScreen {...props} />
//           </ScreenWithHeader>
//         )}
//       </Tab.Screen>

//       <Tab.Screen
//         name="Home"
//         options={{
//           tabBarIcon: ({ focused }) => (
//             <View
//               style={{
//                 width: 40,
//                 height: 40,
//                 borderRadius: 20,
//                 backgroundColor: focused ? '#D32F2F' : 'transparent',
//                 justifyContent: 'center',
//                 alignItems: 'center',
//                 marginTop: -10,
//               }}
//             >
//               <Image
//                 source={HomeIcon}
//                 style={{
//                   width: 24,
//                   height: 24,
//                   tintColor: focused ? '#FFFFFF' : '#000',
//                 }}
//                 resizeMode="contain"
//               />
//             </View>
//           ),
//         }}
//       >
//         {() => (
//           <ScreenWithHeader showMenuButton={true}>
//             <HomeScreen />
//           </ScreenWithHeader>
//         )}
//       </Tab.Screen>

//       <Tab.Screen
//         name="Funds"
//         options={{
//           tabBarIcon: ({ focused }) => (
//             <Image
//               source={FundsIcon}
//               style={{
//                 width: 24,
//                 height: 24,
//                 tintColor: focused ? '#D70F2F' : '#000',
//               }}
//               resizeMode="contain"
//             />
//           ),
//         }}
//       >
//         {(props) => (
//           <WalletScreen {...props} />
//         )}
//       </Tab.Screen>

//       <Tab.Screen
//         name="Support"
//         options={{
//           tabBarIcon: ({ focused }) => (
//             <Image
//               source={SupportIcon}
//               style={{
//                 width: 24,
//                 height: 24,
//                 tintColor: focused ? '#D70F2F' : '#000',
//               }}
//               resizeMode="contain"
//             />
//           ),
//         }}
//       >
//         {(props) => (
//           <HelpSupportScreen {...props} />
//         )}
//       </Tab.Screen>
//     </Tab.Navigator>
//   );
// };

// export default MainTabNavigator;

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Import your screens
import HomeScreen from '../screens/home/HomeScreen';
import WalletScreen from '../screens/wallet/WalletScreen';
import HelpSupportScreen from '../screens/support/HelpSupportScreen';
import BidsMainScreen from '../screens/mybids/BidsMainScreen';

// Import icons
import BidsIcon from '../assets/icons/gavel.png';
import PassbookIcon from '../assets/icons/Passbook.png';
import HomeIcon from '../assets/icons/Home.png';
import FundsIcon from '../assets/icons/empty-wallet.png';
import SupportIcon from '../assets/icons/bubble.left.and.text.bubble.right.fill (1).png';

const Tab = createBottomTabNavigator();

const MainTabNavigator = () => {
  const insets = useSafeAreaInsets();

  // Wrapper component
  const ScreenWithHeader = ({ children }: any) => {
    const navigation = useNavigation();
    return (
      <View style={{ flex: 1, backgroundColor: '#F5F5F5' }}>
        <View style={{ flex: 1 }}>{children}</View>
      </View>
    );
  };

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E0E0E0',
          height: 70 + insets.bottom, // 👈 dynamic height
          paddingBottom: insets.bottom > 0 ? insets.bottom : 10, // 👈 safe padding
          paddingTop: 5,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          marginTop: 4,
        },
        tabBarActiveTintColor: '#D70F2F',
        tabBarInactiveTintColor: '#999',
      }}
    >
      <Tab.Screen
        name="My Bids"
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={BidsIcon}
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? '#D70F2F' : '#000',
              }}
              resizeMode="contain"
            />
          ),
        }}
      >
        {({ navigation, route }) => (
          <ScreenWithHeader>
            <BidsMainScreen navigation={navigation} route={route} />
          </ScreenWithHeader>
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Passbook"
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={PassbookIcon}
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? '#D70F2F' : '#000',
              }}
              resizeMode="contain"
            />
          ),
        }}
      >
        {props => (
          <ScreenWithHeader>
            <PassbookScreen {...props} />
          </ScreenWithHeader>
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Home"
        options={{
          tabBarIcon: ({ focused }) => (
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: focused ? '#D32F2F' : 'transparent',
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: -10,
              }}
            >
              <Image
                source={HomeIcon}
                style={{
                  width: 24,
                  height: 24,
                  tintColor: focused ? '#FFFFFF' : '#000',
                }}
                resizeMode="contain"
              />
            </View>
          ),
        }}
      >
        {() => (
          <ScreenWithHeader>
            <HomeScreen />
          </ScreenWithHeader>
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Funds"
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={FundsIcon}
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? '#D70F2F' : '#000',
              }}
              resizeMode="contain"
            />
          ),
        }}
      >
        {(props) => (
          <WalletScreen {...props} />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Support"
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={SupportIcon}
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? '#D70F2F' : '#000',
              }}
              resizeMode="contain"
              defaultSource={require('../assets/icons/bubble.left.and.text.bubble.right.fill (1).png')}
            />
          ),
        }}
      >
        {(props) => (
          <HelpSupportScreen {...props} />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
