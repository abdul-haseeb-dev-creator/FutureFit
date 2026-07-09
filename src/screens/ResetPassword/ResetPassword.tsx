import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import CustomTextInput from '../../component/CustomTextInput';
import CustomButton from '../../component/CustomButton';
import LinearGradient from 'react-native-linear-gradient';
import { moderateScale } from '../../component/Metrics';
import  Ionicons  from  'react-native-vector-icons/Ionicons'

export default function ResetPassword(props) {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [secure, setSecure] = useState(true);
  
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [secureConfirm, setSecureConfirm] = useState(true);
  const [remember, setRemember] = useState(false);

  return (
    <ImageBackground
      source={require('../../../assets/image/img-bg.jpg')}
      style={styles.container}
      resizeMode="cover"
    >
      <StatusBar
                  translucent
                  backgroundColor={'transparent'}
                  barStyle={'light-content'}
                  // showHideTransition={'slide'}
                  // animated
                  hidden={false}
                />
      {/* <StatusBar translucent backgroundColor="transparent" barStyle="light-content" /> */}
      <LinearGradient 
      colors={['rgba(0,0,0,0.85)', 'rgba(44,44,44,0.85)']}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 0 }}
      style={styles.innerContainer}>
        <Image source={require('../../../assets/image/logo.png')} style={styles.logo} />
        <View>
          <Text style={styles.title}>Reset{'\n'}Password</Text>
          <Text style={styles.detail}>Your new password should be different {'\n'}from your previously used passwords.</Text>

          
        <CustomTextInput
          placeholder="Enter Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={secure}
          showToggle
          onToggleSecure={() => setSecure(prev => !prev)}
        />

        <CustomTextInput
          placeholder="Confirm Password"
          value={passwordConfirm}
          onChangeText={setPasswordConfirm}
          secureTextEntry={secureConfirm}
          showToggle
          onToggleSecure={() => setSecureConfirm(prev => !prev)}
        />

        </View>
        

        
        <CustomButton title="Reset Password"  />
       
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent:'center',
    alignItems:'center'
  },
  innerContainer: {
    // flex: 1,
    width:'95%',
    justifyContent:'space-between',
    height:'80%',
    paddingHorizontal: moderateScale(24),
    paddingVertical: moderateScale(24),
    borderRadius:moderateScale(35)
    // paddingTop: 100,
  },
  logo: {
    width: 160,
    height: 40,
    resizeMode: 'contain',
    marginBottom: moderateScale(35),
    marginTop:moderateScale(45)
  },
  title: {
    color: '#fff',
    fontFamily:"Montserrat-Medium",
    fontSize: moderateScale(32),
    lineHeight:moderateScale(40),
    textAlign:'center',
    // fontWeight: '600',
    marginBottom: moderateScale(25),
  },
  detail: {
    color: '#fff',
    fontFamily:"PlusJakartaSans-Regular",
    fontSize: moderateScale(12),
    lineHeight:moderateScale(22),
    textAlign:'center',
    // fontWeight: '600',
    marginBottom: moderateScale(25),
  },
  rememberRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    alignItems:'center'
  },
  rememberText: {
    color: '#fff',
    fontFamily:'PlusJakartaSans-Light',
    fontSize:moderateScale(12)
  },
  forgotText: {
    color: '#aaa',
    fontFamily:'PlusJakartaSans-Light',
    fontSize:moderateScale(12)
  },
  orText: {
    color: '#F5F5F5',
    // textAlign: 'center',
    fontFamily:'Montserrat-Medium',
    fontSize:moderateScale(18),
    marginBottom: moderateScale(20),
    marginTop: moderateScale(20),
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // marginBottom: moderateScale(30),
  },
  socialIcon: {
    backgroundColor: '#222',
    paddingVertical: moderateScale(12),
    borderRadius: 30,
    width: '30%',
    alignItems: 'center',
  },
  footerText: {
    color: '#ccc',
    fontFamily:'PlusJakartaSans-Light',
    fontSize:moderateScale(14)
    // textAlign: 'center',
  },
  signup: {
    fontFamily:'PlusJakartaSans-Medium',
    color: '#ff3d00',
  },
});
