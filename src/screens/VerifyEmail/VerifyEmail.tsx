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
import CountdownTimer from '../../component/CountdownTimer';
import OtpInput from '../../component/OtpInput';

export default function VerifyEmail(props) {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [secure, setSecure] = useState(true);
  
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [secureConfirm, setSecureConfirm] = useState(true);
  const [remember, setRemember] = useState(false);

  const [otp, setOtp] = useState('');

  const handleResend = () => {
    setOtp('');
    // trigger resend OTP
  };
// Handler when user enters all digits
const handleOtpComplete = (code) => {
  console.log('OTP Completed:', code);
  // You can call API or navigate here
};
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
          <Text style={styles.title}>Verification</Text>
          <Text style={styles.detail}><Text style={{fontSize:moderateScale(18)}}>Enter Verification Code</Text>{'\n'}A verification code has been sent to{'\n'}your email.</Text>
          <CountdownTimer duration={120} />
          <OtpInput code={otp} setCode={setOtp} digits={4}   onComplete={handleOtpComplete} />
          <Text style={[styles.detail,{fontSize:moderateScale(15)}]}>This session will end in <Text style={{fontFamily:'PlusJakartaSans-SemiBold'}}>02 minutes</Text></Text>

          {/* <CustomTextInput
            placeholder="Enter Registered Email"
            value={email}
            onChangeText={setEmail}
          /> */}
        </View>
        

        
        <View>
        <CustomButton title="Verify" onPress={() => {props.navigation.navigate('ResetPassword')}} />

          {/* <Text style={[styles.detail2,{fontSize:moderateScale(15)}]}>Didn’t receive any code?</Text>
          <TouchableOpacity onPress={()=>{}}><Text style={[styles.detail2,{fontSize:moderateScale(15),fontFamily:'PlusJakartaSans-SemiBold'}]}>Send again</Text></TouchableOpacity> */}
        </View>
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
    marginTop:moderateScale(50)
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
  detail2: {
    color: '#fff',
    fontFamily:"PlusJakartaSans-Regular",
    fontSize: moderateScale(15),
    lineHeight:moderateScale(22),
    textAlign:'center',
    // fontWeight: '600',
    // marginBottom: moderateScale(25),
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
