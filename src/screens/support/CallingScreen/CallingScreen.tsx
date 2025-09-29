// src/screens/support/CallingScreen/CallingScreen.tsx
import React, { useEffect, useState } from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './CallingScreen.styles'
import { NavigationProps } from '../../../types'
import MicIcon from '../../../assets/icons/div (1).png';
import AllIcon from '../../../assets/icons/All Icons (2).png';
import callIcon from '../../../assets/icons/call (1).png';
import backarrow from '../../../assets/icons/backarrow.png'

interface CallingScreenProps extends NavigationProps {
  route?: {
    params?: {
      phoneNumber: string
      language: string
      callType: string
    }
  }
}

const CallingScreen: React.FC<CallingScreenProps> = ({ navigation }) => {
  const [status, setStatus] = useState<'ringing' | 'connected' | 'ended'>('ringing')
  const [muted, setMuted] = useState(false)
  const [speaker, setSpeaker] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setStatus('connected'), 3000)
    return () => clearTimeout(t)
  }, [])

  const endCall = () => {
    setStatus('ended')
    setTimeout(() => navigation.goBack(), 1200)
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
           <Image source={backarrow} style={styles.backIcon}/>
        </TouchableOpacity>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerName}>Karan</Text>
          <Text style={styles.headerStatus}>{status === 'ringing' ? 'Ringing ...' : status === 'connected' ? 'Connected' : 'Ended'}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.topSpacer} />
        <View style={styles.logoContainer}>
          <View style={styles.logoRing}>
            <Image source={require('../../../assets/images/Logo.png')} style={styles.logo} />
          </View>
        </View>
        <View style={styles.bottomBarWrap}>
          <View style={styles.bottomBar}>
            <TouchableOpacity style={[styles.ctl, speaker && { opacity: 0.85 }]} onPress={() => setSpeaker(v => !v)}>
              <Image source={AllIcon} style={styles.ctlIcon}/>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.micCtl, muted && { opacity: 0.85 }]} onPress={() => setMuted(v => !v)}>
              <Image source={MicIcon} style={styles.micIcon}/>
            </TouchableOpacity>
            <TouchableOpacity style={styles.endCtl} onPress={endCall}>
              <View style={styles.endIconWrap}>
                <Image source={callIcon} style={styles.endIcon}/>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default CallingScreen
