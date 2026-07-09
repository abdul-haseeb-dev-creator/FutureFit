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
import GenderSelector from '../../component/GenderSelector';
import WeightPicker from '../../component/WeightPicker';
import ToggleSwitch from '../../component/ToggleSwitch';
import { useRoute } from '@react-navigation/native';

export default function SetupProfileGoals(props) {
  const [goal,setGoal] = useState('')
    const route = useRoute();
               const { email,fullName,password,gender,age,weight_type,weight,height_type,height } = route.params;
 const handleGenderChange = (gender) => {
    console.log('Selected:', gender);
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
        <View style={{flexDirection:'row',alignItems:'center'}}>
            <View style={{width:'25%'}}>
              <TouchableOpacity style={{padding:moderateScale(5)}} onPress={()=>{props.navigation.goBack()}}>
                <Ionicons name="chevron-back" size={moderateScale(30)} />
              </TouchableOpacity>
            </View>
            <View >
              <Text style={styles.title}>Setup Profile</Text>
            </View>
          </View>
        <View style={{alignItems:'center'}}>
          
          <View style={{paddingTop:moderateScale(30),paddingBottom:moderateScale(20)}} >
              <Text style={[styles.title,{fontSize:moderateScale(22),textAlign:'center'}]}>What Is Your Goal?</Text>
          </View>
          <Text style={[styles.detail,{width:'70%',alignSelf:'center',marginBottom:moderateScale(30)}]}>This help us to create your personalized exercise.</Text>
          
          {/* <GenderSelector onSelect={handleGenderChange} /> */}
          <View >
              <TouchableOpacity onPress={()=>{setGoal('Lose Weight')}} style={{flexDirection:'row',alignItems:'center'}}>
                <View style={{width:moderateScale(15) ,height:moderateScale(15),borderRadius:moderateScale(50),backgroundColor:goal == 'Lose Weight'?'#F82B28':'#333333',borderWidth:1,borderColor:goal == 'Lose Weight'?'#F82B28':'#fff',alignItems:"center",justifyContent:"center",marginRight:moderateScale(10)}}>
                    {goal == 'Lose Weight' && <Ionicons name="checkmark" color="#FFFFFF" size={moderateScale(10)}/>}
                </View>
                <Text style={styles.rememberText}> Lose Weight</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={()=>{setGoal('Gain Weight')}} style={{flexDirection:'row',alignItems:'center'}}>
                <View style={{width:moderateScale(15) ,height:moderateScale(15),borderRadius:moderateScale(50),backgroundColor:goal == 'Gain Weight'?'#F82B28':'#333333',borderWidth:1,borderColor:goal == 'Gain Weight'?'#F82B28':'#fff',alignItems:"center",justifyContent:"center",marginRight:moderateScale(10)}}>
                    {goal == 'Gain Weight' && <Ionicons name="checkmark" color="#FFFFFF" size={moderateScale(10)}/>}
                </View>
                <Text style={styles.rememberText}> Gain Weight</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={()=>{setGoal('Muscle mass Gain')}} style={{flexDirection:'row',alignItems:'center'}}>
                <View style={{width:moderateScale(15) ,height:moderateScale(15),borderRadius:moderateScale(50),backgroundColor:goal == 'Muscle mass Gain'?'#F82B28':'#333333',borderWidth:1,borderColor:goal == 'Muscle mass Gain'?'#F82B28':'#fff',alignItems:"center",justifyContent:"center",marginRight:moderateScale(10)}}>
                    {goal == 'Muscle mass Gain' && <Ionicons name="checkmark" color="#FFFFFF" size={moderateScale(10)}/>}
                </View>
                <Text style={styles.rememberText}> Muscle mass Gain</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={()=>{setGoal('Shape Body')}} style={{flexDirection:'row',alignItems:'center'}}>
                <View style={{width:moderateScale(15) ,height:moderateScale(15),borderRadius:moderateScale(50),backgroundColor:goal == 'Shape Body'?'#F82B28':'#333333',borderWidth:1,borderColor:goal == 'Shape Body'?'#F82B28':'#fff',alignItems:"center",justifyContent:"center",marginRight:moderateScale(10)}}>
                    {goal == 'Shape Body' && <Ionicons name="checkmark" color="#FFFFFF" size={moderateScale(10)}/>}
                </View>
                <Text style={styles.rememberText}> Shape Body</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={()=>{setGoal('Others')}} style={{flexDirection:'row',alignItems:'center'}}>
                <View style={{width:moderateScale(15) ,height:moderateScale(15),borderRadius:moderateScale(50),backgroundColor:goal == 'Others'?'#F82B28':'#333333',borderWidth:1,borderColor:goal == 'Others'?'#F82B28':'#fff',alignItems:"center",justifyContent:"center",marginRight:moderateScale(10)}}>
                    {goal == 'Others' && <Ionicons name="checkmark" color="#FFFFFF" size={moderateScale(10)}/>}
                </View>
                <Text style={styles.rememberText}> Others</Text>
              </TouchableOpacity>
          </View>
          {/* <CustomTextInput
            placeholder="Enter Registered Email"
            value={email}
            onChangeText={setEmail}
          /> */}
        </View>
        

        
        <View>
        <CustomButton title="Next" onPress={() => {props.navigation.navigate('SetupProfilePhy',{ email,fullName,password,gender,age,weight_type,weight,height_type,height,goal })}} />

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
    fontSize: moderateScale(24),
    // lineHeight:moderateScale(40),
    // textAlign:'center',
    // fontWeight: '600',
    // marginBottom: moderateScale(25),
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
    fontFamily:'Montserrat-Medium',
    fontSize:moderateScale(18)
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
   buttonText: {
    color: '#fff',
    // fontWeight: 'bold',
    textAlign:'center',
    fontFamily:'PlusJakartaSans-Regular',
    fontSize: moderateScale(18),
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
