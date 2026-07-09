import { View, Text, ImageBackground, StyleSheet, Image, Touchable, TouchableOpacity, ScrollView, FlatList, Dimensions } from 'react-native'
import React, { useState } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { moderateScale } from '../../component/Metrics'
import Icon from 'react-native-vector-icons/FontAwesome';
import { CTBanner, TodayProgress } from '../../component/HomeComponent';
import WorkoutCard from '../../component/WorkoutCard';
import  Ionicons  from  'react-native-vector-icons/Ionicons'
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import AntDesign from 'react-native-vector-icons/AntDesign';
import CustomTabBar from '../../component/CustomTabBar';
import LogoutModal from '../../component/LogoutModal';
import { connect } from 'react-redux';

const SETTINGS_ITEMS = [
  {
    label: 'Edit Profile',
    icon: <Feather name="edit" size={20} color="#fff" />,
  },
  {
    label: 'Settings',
    icon: <MaterialCommunityIcons name="hexagon-outline" size={20} color="#fff" />,
  },
  {
    label: 'Security',
    icon: <Feather name="lock" size={20} color="#fff" />,
  },
  {
    label: 'Logout',
    icon: <AntDesign name="logout" size={20} color="#fff" />,
  },
];



function Settings(props) {

  const SETTINGS_ITEMS = [
  {
    label: 'Edit Profile',
    icon: <Feather name="edit" size={20} color="#fff" />,
    onPress : ()=>{props.navigation.navigate('EditProfile')}
  },
  // {
  //   label: 'Settings',
  //   icon: <MaterialCommunityIcons name="hexagon-outline" size={20} color="#fff" />,
  //   onPress : ()=>{}
  // },
  {
    label: 'Security',
    icon: <Feather name="lock" size={20} color="#fff" />,
    onPress : ()=>{props.navigation.navigate('Security')}
  },
  {
    label: 'Logout',
    icon: <AntDesign name="logout" size={20} color="#fff" />,
    onPress : ()=>{setLogoutVisible(true)}
  },
];
const handleLogout = () => {
    setLogoutVisible(false);
    props.reduxLogout()
    // Clear tokens, Redux, storage, etc.
    // navigation.replace('LoginScreen');
  };
const [logoutVisible, setLogoutVisible] = useState(false);
  return (
    <ImageBackground
          source={require('../../../assets/image/img-bg.jpg')}
          style={styles.container}
          resizeMode="cover"
        >
        
                
                <ScrollView style={{width:"100%"}} showsVerticalScrollIndicator={false}>
                    <LinearGradient 
              colors={['rgba(0,0,0,0.85)', 'rgba(44,44,44,0.85)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.innerContainer}>
        <View style={{flexDirection:'row',width:'90%',justifyContent:'space-between',alignItems:'center'}}>
                <TouchableOpacity style={{padding:moderateScale(5)}} onPress={()=>{props.navigation.goBack()}}>
                                                  <Ionicons name="chevron-back" size={moderateScale(30)} />
                                                </TouchableOpacity>
                <Text style={styles.heading}>Settings</Text>
                <TouchableOpacity>
                  {/* <Ionicons name="settings-outline" size={moderateScale(30)} color="#FFf" /> */}

        </TouchableOpacity>
        </View>
        <LogoutModal  visible={logoutVisible}
        onConfirm={handleLogout}
        onCancel={() => setLogoutVisible(false)} />
        <View style={styles.sectionContainer}>
            {SETTINGS_ITEMS.map((item, index) => (
          <TouchableOpacity onPress={item.onPress} style={styles.item} key={index}>
            <View style={styles.iconWrapper}>
              {item.icon}
            </View>
            <Text style={styles.label}>{item.label}</Text>
            <Feather name="chevron-right" size={20} color="#aaa" style={{ marginLeft: 'auto' }} />
          </TouchableOpacity>
        ))}
        </View>
 
      </LinearGradient>
        </ScrollView>
        <CustomTabBar onTabChange={(val)=>{ val == "Workout" || val == "Profile" || val == "Home" || val == "Cast" || val == "Analytics" ?props.navigation.navigate(val):null}} currentRounte="Profile" />
    </ImageBackground>
  )
}
const{height}= Dimensions.get('screen')

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent:'center',
    alignItems:'center'
  },
   item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: moderateScale(15),
    borderRadius:moderateScale(15),
    padding:moderateScale(10),
    backgroundColor:'rgba(0,0,0,0.8)'
  },
  iconWrapper: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: moderateScale(14),
    borderRadius: moderateScale(12),
    marginRight: moderateScale(12),
  },
  label: {
    fontSize: moderateScale(18),
    color: '#fff',
            fontFamily: 'PlusJakartaSans-Light',

    // fontWeight: '400',
  },
    progressCard: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: moderateScale(15),
    borderRadius: 12,
    width: '100%',
    justifyContent:'space-between'
    // alignItems: 'center',
  },
  highlightCard: {
    backgroundColor: '#FF6D03',
  },
  progressValue: {
    fontSize: moderateScale(25),
    fontFamily:'Montserrat-Medium',
    // fontWeight: 'bold',
    color: '#fff',
    // marginVertical: 6,
  },
  progressSubValue: {
    fontSize: moderateScale(14),
    fontFamily:'Montserrat-Regular',
    // fontWeight: 'bold',
    color: '#fff',
    // marginVertical: 6,
  },
  progressLabel: {
    color: '#fff',
    fontFamily:'Montserrat-Regular',
    fontSize: moderateScale(18),
    // marginTop:moderateScale(16)
  },
  innerContainer: {
    // flex: 1,
    width:'100%',
    height:height,
    alignItems:'center',
    paddingTop:moderateScale(50),
    paddingBottom:moderateScale(100)
    // paddingHorizontal: 24,
    // borderRadius:moderateScale(35)
    // paddingTop: 100,
  },
  heading:{
    color:'#fff',
    fontFamily:'Montserrat-Medium',
    fontSize:moderateScale(22)
  },
  sectionContainer: {
    marginTop: moderateScale(24),
    // paddingHorizontal: moderateScale,
    width:'90%'
  },
  sectionContainerLoop: {
    marginTop: moderateScale(24),
    // paddingHorizontal: moderateScale,
    width:'100%'
  },
  sectionTitle:{
    fontFamily:'Montserrat-Medium',
    color:'#fff',
    alignSelf:'flex-start',
    textAlign:'left',
    fontSize:moderateScale(24)

  },
  viewAll:{
            fontFamily: 'PlusJakartaSans-Medium',
color:'rgba(255,255,255,0.5)',
    // alignSelf:'flex-start',
    // textAlign:'left',
    fontSize:moderateScale(14)

  }
})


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

    
      reduxLogout: () =>
      dispatch({
        type: 'CLogout_sync',
      }),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Settings)