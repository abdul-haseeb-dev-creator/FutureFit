import { View, Text, ImageBackground, StyleSheet, Image, Touchable, TouchableOpacity, ScrollView, FlatList, Dimensions } from 'react-native'
import React, { useState } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { moderateScale } from '../../component/Metrics'
import Icon from 'react-native-vector-icons/FontAwesome';
import  Ionicons  from  'react-native-vector-icons/Ionicons'
import CustomTabBar from '../../component/CustomTabBar';
import StepsChart from '../../component/StepsChart';
import { connect } from 'react-redux';

const {height} = Dimensions.get('screen')

 function Analytics(props) {
   const [activity,setActivity] = useState('')
     const [searchText, setSearchText] = useState('');
   
   const handleGenderChange = (gender) => {
      console.log('Selected:', gender);
    };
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
                <View>
                   <TouchableOpacity style={{padding:moderateScale(5)}} onPress={()=>{props.navigation.goBack()}}>
                                  <Ionicons name="chevron-back" size={moderateScale(30)} />
                                </TouchableOpacity>
                </View>
                <Text style={styles.heading}>Progress</Text>
                <TouchableOpacity>
                  {/* <Icon name="bell-o" size={moderateScale(30)} color="#FFf" /> */}

        </TouchableOpacity>
        </View>
        <View style={{width:'90%',marginTop:moderateScale(20)}}>
      <StepsChart />       

      <View style={styles.sectionContainerLoop}>
                  <View style={[{flexDirection:'row',justifyContent:"space-between",alignItems:'center',width:'90%',alignSelf:'center'}]}>
                  <Text style={styles.sectionTitle}>Today’s Progress</Text>
                      <TouchableOpacity>
                          {/* <Text style={styles.viewAll}>View All</Text> */}
                      </TouchableOpacity>
                  </View>
        </View>
        <View style={[{flexDirection:'row',gap:moderateScale(10),marginTop:20,justifyContent:"space-between",alignItems:'center',width:'90%',alignSelf:'center'}]}>
            <View style={{width:'50%'}}>
                <View
                          style={[styles.progressCard, styles.highlightCard,{flex:1}]}
                        >
                          <View style={{flexDirection:'row',alignItems:'center',gap:moderateScale(6)}}>
                            <Ionicons name={'flame'} size={24} color="#fff" />
                          <Text style={styles.progressLabel}>Calories</Text>
                            </View>
                            <View>
                          <Text style={styles.progressValue}>{props.total_kcal}</Text>
                          <Text style={styles.progressSubValue}>Calories Burnt</Text>
                              
                            </View>
                        </View>
            </View>
            <View style={{width:'50%',gap:moderateScale(10)}}>
                      {/* <View
                          style={[styles.progressCard]}
                        >
                          <View style={{flexDirection:'row',alignItems:'center',gap:moderateScale(6)}}>
                            <Ionicons name={'footsteps-sharp'} size={24} color="#fff" />
                          <Text style={styles.progressLabel}>Steps</Text>
                            </View>
                            <View>
                          <Text style={[styles.progressSubValue,{paddingTop:moderateScale(30)}]}><Text style={styles.progressValue}>849 </Text>Steps</Text>
                              
                            </View>
                        </View> */}
                        <View
                          style={[styles.progressCard]}
                        >
                          <View style={{flexDirection:'row',alignItems:'center',gap:moderateScale(6)}}>
                            <Ionicons name={'timer'} size={24} color="#fff" />
                          <Text style={styles.progressLabel}>Duration</Text>
                            </View>
                            <View>
                          <Text style={[styles.progressSubValue,{paddingTop:moderateScale(30)}]}><Text style={styles.progressValue}>{props.total_duration} </Text>mins</Text>
                              
                            </View>
                        </View>
            </View>
        </View>
      </View>
     
       
       
      </LinearGradient>
        </ScrollView>
        <CustomTabBar onTabChange={(val)=>{ val == "Workout" || val == "Profile" || val == "Home" || val == "Cast" || val == "Analytics"  ?props.navigation.navigate(val):null}} currentRounte="Analytics" />
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent:'center',
    alignItems:'center'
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
    minHeight:height,
    alignItems:'center',
    paddingTop:moderateScale(50),
    paddingBottom:moderateScale(100)
    // paddingHorizontal: 24,
    // borderRadius:moderateScale(35)
    // paddingTop: 100,
  },
    card: {
    backgroundColor: 'rgba(0,0,0,0.8)',
    borderRadius: moderateScale(20),
    padding:moderateScale(10),
    overflow: 'hidden',
    // marginBottom: 20,
    position: 'relative',
    width:'95%'
  },
  infoContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingBottom: moderateScale(10),
    },
  image: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageRadius: {
    borderRadius: moderateScale(20),
    // borderTopRightRadius: 20,
  },
  tag: {
    position: 'absolute',
    top: moderateScale(10),
    left: moderateScale(10),
    backgroundColor:  'rgba(0,0,0,0.8)',
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(4),
    borderRadius: moderateScale(20),
  },
  tagText: {
    color: '#fff',
        fontFamily: 'PlusJakartaSans-Regular',
    fontSize: moderateScale(12),
  },
  playButton: {
    width: moderateScale(55),
    height: moderateScale(55),
    borderRadius: moderateScale(30),
    backgroundColor: '#ffffff30',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    paddingHorizontal: moderateScale(15),
    paddingTop: moderateScale(10),
  },
  title: {
    fontSize: moderateScale(18),
        fontFamily:'Montserrat-Medium',
    color: '#fff',
    fontWeight: '600',
  },
   contenttitle: {
    fontSize: moderateScale(16),
        fontFamily:'Montserrat-Medium',
    color: '#fff',
    fontWeight: '600',
  },
  contentDesc: {
    fontSize: moderateScale(14),
        fontFamily:'PlusJakartaSans-Light',
    color: '#fff',
    marginVertical:moderateScale(20),
    fontWeight: '600',
  },
  author: {
        fontFamily:'PlusJakartaSans-Light',
    color: 'rgba(255,255,255,0.5)',
    fontSize: moderateScale(14),
    marginTop: moderateScale(10),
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
   buttonText: {
    color: '#fff',
    // fontWeight: 'bold',
    textAlign:'center',
    fontFamily:'PlusJakartaSans-Light',
    fontSize: moderateScale(12),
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
    loader: state.home.loader,
    total_duration: state.home.total_duration,
    total_kcal: state.home.total_kcal,
    podcasts: state.home.podcasts,
    Workouts: state.home.Workouts,
    savedWorkout: state.home.savedWorkout,
  };
};

// Map Dispatch To Props (Dispatch Actions To Reducers. Reducers Then Modify The Data And Assign It To Your Props)
const mapDispatchToProps = dispatch => {
  // Action
  return {
    // Increase Counter

    reduxHome: (user_id) =>
      dispatch({
        type: 'Chome_sync',
        user_id: user_id
      }),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Analytics)