import { View, Text, ImageBackground, StyleSheet, Image, Touchable, TouchableOpacity, ScrollView, FlatList, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { moderateScale } from '../../component/Metrics'
import Icon from 'react-native-vector-icons/FontAwesome';
import { CTBanner, TodayProgress } from '../../component/HomeComponent';
import WorkoutCard from '../../component/WorkoutCard';
import Ionicons from 'react-native-vector-icons/Ionicons'

import PostTile from '../../component/PostTile';
import PodcastTile from '../../component/PodcastTile';
import CustomTabBar from '../../component/CustomTabBar';
import { connect } from 'react-redux';
import { base_url1, height, width } from '../../component/config';
import CustomTextInput from '../../component/CustomTextInput';
import { Dropdown } from 'react-native-element-dropdown';
import CustomButton from '../../component/CustomButton';
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';
import ImagePickerModal from '../../component/ImagePickerModal';
import { PermissionsAndroid, Platform } from 'react-native';



function Security(props) {
  
  const [passwordOld, setPasswordOld] = useState('');
    const [secureOld, setSecureOld] = useState(true);
  
  const [password, setPassword] = useState('');
    const [secure, setSecure] = useState(true);
    
    const [passwordConfirm, setPasswordConfirm] = useState('');
    const [secureConfirm, setSecureConfirm] = useState(true);
     const submitUpdate = () => {
    let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    
      // props.reduxUpdateProfile(email, password, '0');
      props.reduxProfilePassword(props.user?.id,passwordOld,password,passwordConfirm)
  };
    //  alert(props?.user?.profile?.gender)
    
  return (
    <ImageBackground
      source={require('../../../assets/image/img-bg.jpg')}
      style={styles.container}
      resizeMode="cover"
    >


      <ScrollView style={{ width: "100%" }} showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={['rgba(0,0,0,0.85)', 'rgba(44,44,44,0.85)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.innerContainer}>
          <View style={{ flexDirection: 'row', width: '90%', justifyContent: 'space-between', alignItems: 'center' }}>
            <TouchableOpacity style={{ padding: moderateScale(5) }} onPress={() => { props.navigation.goBack() }}>
              <Ionicons name="chevron-back" size={moderateScale(30)} />
            </TouchableOpacity>
            <Text style={styles.heading}>Edit Profile</Text>
            <TouchableOpacity >
              {/* <Ionicons name="settings-outline" size={moderateScale(30)} color="#FFf" /> */}

            </TouchableOpacity>
          </View>
          <>
        
            <LinearGradient
              colors={['#FF6D03', '#F82B28']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ width: '90%', padding: moderateScale(1), marginTop: moderateScale(74), borderRadius: moderateScale(30) }}>
              <View style={{ width: '100%', backgroundColor: '#070707', paddingTop: moderateScale(69), borderRadius: moderateScale(30), paddingBottom: moderateScale(24) }}>
                

                {/* <Text style={{ color: '#fff', fontSize: moderateScale(24), fontFamily: 'PlusJakartaSans-SemiBold', alignItems: 'center', alignSelf: 'center' }}>{props.user.first_name}</Text> */}
                <View style={{ flexDirection: 'row',columnGap:5,paddingTop:20, width: '80%', alignSelf: 'center', alignItems: 'center', justifyContent: 'space-between' ,flexWrap:'wrap' }}>
                  <CustomTextInput
          placeholder="Enter Old Password"
          value={passwordOld}
          onChangeText={setPasswordOld}
          secureTextEntry={secureOld}
          showToggle
          onToggleSecure={() => setSecureOld(prev => !prev)}
        />


  <CustomTextInput
          placeholder="Enter New Password"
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
                    

                    {props.loader?
                    <View style={{width:'100%'}}>
                  <ActivityIndicator
                                            color={'#FF3D00'}
                                            size={30}
                                            style={{alignSelf:'center'}}
                                          />
                                          </View>
                  :
                 <CustomButton title="Update" onPress={() => {submitUpdate()}} />}
                </View>
              </View>
            </LinearGradient>
            {/* <View style={{paddingTop:moderateScale(40),width:'90%'}}> */}
            {/* <Text style={styles.sectionTitle}>Today’s Progress</Text> */}
            
            </>
        </LinearGradient>
      </ScrollView>
      <CustomTabBar onTabChange={(val) => { val == "Workout" || val == "Profile" || val == "Home" || val == "Cast" || val == "Analytics" ? props.navigation.navigate(val) : null }} currentRounte="Profile" />
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  progressCard: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: moderateScale(15),
    borderRadius: 12,
    width: '100%',
    justifyContent: 'space-between'
    // alignItems: 'center',
  },
  highlightCard: {
    backgroundColor: '#FF6D03',
  },
  progressValue: {
    fontSize: moderateScale(25),
    fontFamily: 'Montserrat-Medium',
    // fontWeight: 'bold',
    color: '#fff',
    // marginVertical: 6,
  },
  progressSubValue: {
    fontSize: moderateScale(14),
    fontFamily: 'Montserrat-Regular',
    // fontWeight: 'bold',
    color: '#fff',
    // marginVertical: 6,
  },
  progressLabel: {
    color: '#fff',
    fontFamily: 'Montserrat-Regular',
    fontSize: moderateScale(18),
    // marginTop:moderateScale(16)
  },
  innerContainer: {
    // flex: 1,
    width: '100%',
    height: height,
    alignItems: 'center',
    paddingTop: moderateScale(50),
    paddingBottom: moderateScale(100)
    // paddingHorizontal: 24,
    // borderRadius:moderateScale(35)
    // paddingTop: 100,
  },
  heading: {
    color: '#fff',
    fontFamily: 'Montserrat-Medium',
    fontSize: moderateScale(22)
  },
  sectionContainer: {
    marginTop: moderateScale(24),
    // paddingHorizontal: moderateScale,
    width: '90%'
  },
  sectionContainerLoop: {
    marginTop: moderateScale(24),
    // paddingHorizontal: moderateScale,
    width: '100%'
  },
  sectionTitle: {
    fontFamily: 'Montserrat-Medium',
    color: '#fff',
    alignSelf: 'flex-start',
    textAlign: 'left',
    fontSize: moderateScale(24)

  },
  viewAll: {
    fontFamily: 'PlusJakartaSans-Medium',
    color: 'rgba(255,255,255,0.5)',
    // alignSelf:'flex-start',
    // textAlign:'left',
    fontSize: moderateScale(14)

  }
})

 const Dropstyles = StyleSheet.create({
    container: {
      backgroundColor: 'white',
      padding: 16,
    },
    dropdown: {
      height: 50,
      width:'100%',
      borderColor: '#444',
      borderWidth: 1,
      borderRadius: 8,
      paddingHorizontal: 14,
    marginBottom: 16,

    },
    icon: {
      marginRight: 5,
    },
    label: {
      position: 'absolute',
      backgroundColor: 'white',
      left: 22,
      top: 8,
      zIndex: 999,
      paddingHorizontal: 8,
      fontSize: 14,
    },
    placeholderStyle: {
      color: '#fff',
    fontFamily:'PlusJakartaSans-Regular',
    fontSize: moderateScale(14),
    },
    selectedTextStyle: {
      color: '#fff',
    fontFamily:'PlusJakartaSans-Regular',
    fontSize: moderateScale(14),
    },
    iconStyle: {
      width: 20,
      height: 20,
    },
    inputSearchStyle: {
      height: 40,
      color: '#fff',
    fontFamily:'PlusJakartaSans-Regular',
    fontSize: moderateScale(14),
    },
  });


const mapStateToProps = state => {
  // Redux Store --> Component
  console.log(state.home.savedWorkout)
  return {
    user: state.user.user_data,
    loader: state.user.loader,
  };
};

// Map Dispatch To Props (Dispatch Actions To Reducers. Reducers Then Modify The Data And Assign It To Your Props)
const mapDispatchToProps = dispatch => {
  // Action
  return {
    // Increase Counter

    reduxUpdateProfile: (user_id,fullName,gender,age,weight_type,weight,height_type,heights,goal,level) =>
      dispatch({
        type: 'CUpdateProfile_sync',
        user_id: user_id,
        fullName: fullName,
        gender: gender,
      age: age,
      weight_type: weight_type,
      weight: weight,
      height_type: height_type,
      height: heights,
      goal: goal,
      level: level,
      }),
      reduxProfilePassword: (user_id,old_password,new_password,new_password_confirmation) =>
      dispatch({
        type: 'CUpdateProfilePassword_sync',
        user_id: user_id,
        old_password: old_password,
        new_password: new_password,
        new_password_confirmation: new_password_confirmation,
      }),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Security)