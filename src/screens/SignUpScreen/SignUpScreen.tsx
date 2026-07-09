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
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';

export default function SignUpScreen(props) {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [secure, setSecure] = useState(true);
  
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [secureConfirm, setSecureConfirm] = useState(true);
  const [remember, setRemember] = useState(false);
const submitLogin = () => {
    let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (fullName == '') {
     
      Toast.show({
          type: ALERT_TYPE.DANGER,
          title: 'Error',
          textBody: 'Email field must be filled out',
        })
    } else if (email == '') {
     
      Toast.show({
          type: ALERT_TYPE.DANGER,
          title: 'Error',
          textBody: 'Email field must be filled out',
        })
    } else if (!reg.test(email)) {
      // showMessage({
      //   message: 'Error',
      //   description: 'Email is not in correct format',
      //   type: 'danger',
      // });
      Toast.show({
          type: ALERT_TYPE.DANGER,
          title: 'Error',
          textBody: 'Email is not in correct format',
        })
    } else if (password == '') {
      // showMessage({
      //   message: 'Error',
      //   description: 'Password field must be filled out',
      //   type: 'danger',
      // });
      Toast.show({
          type: ALERT_TYPE.DANGER,
          title: 'Error',
          textBody: 'Password field must be filled out',
        })
    } else if (password != passwordConfirm) {
      // showMessage({
      //   message: 'Error',
      //   description: 'Password field must be filled out',
      //   type: 'danger',
      // });
      Toast.show({
          type: ALERT_TYPE.DANGER,
          title: 'Error',
          textBody: 'Confirm Password and Password field must be Same',
        })
    } else {
      props.navigation.navigate('SetupProfileGender',{email:email,fullName,password})
      // props.reduxLogin(email, password, '0');
    }
  }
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
        <Text style={styles.title}>Sign Up</Text>

        <CustomTextInput
          placeholder="Full Name"
          value={fullName}
          onChangeText={setFullName}
        />
        <CustomTextInput
          placeholder="Email Address"
          value={email}
          onChangeText={setEmail}
        />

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

        

        <CustomButton title="Sign Up" onPress={() => {submitLogin()}} />

        {/* <Text style={styles.orText}>Or log in with:</Text>
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialIcon}>
            <Image source={require('../../../assets/image/google.png')} style={{height:moderateScale(15),width:moderateScale(15)}} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialIcon}>
            <Image source={require('../../../assets/image/facebook.png')} style={{height:moderateScale(15),width:moderateScale(15)}} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialIcon}>
            <Image source={require('../../../assets/image/apple.png')} style={{height:moderateScale(15),width:moderateScale(15*0.84)}} />
          </TouchableOpacity>
        </View> */}

        <TouchableOpacity style={{marginTop:moderateScale(50),marginBottom:moderateScale(18)}}>
          <Text style={styles.footerText}>
            Already  have an account ?  <Text style={styles.signup}>Sign In</Text>
          </Text>
        </TouchableOpacity>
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
    paddingHorizontal: 24,
    borderRadius:moderateScale(35)
    // paddingTop: 100,
  },
  logo: {
    width: 160,
    height: 40,
    resizeMode: 'contain',
    marginBottom: moderateScale(35),
    marginTop:moderateScale(60)
  },
  title: {
    color: '#fff',
    fontFamily:"Montserrat-Medium",
    fontSize: moderateScale(32),
    lineHeight:moderateScale(40),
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
