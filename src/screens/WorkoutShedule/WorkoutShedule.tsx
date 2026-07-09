import { View, Text, ImageBackground, StyleSheet, Image, Touchable, TouchableOpacity, ScrollView, FlatList, Dimensions, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { moderateScale } from '../../component/Metrics'
import Icon from 'react-native-vector-icons/FontAwesome';
import { CTBanner, TodayProgress } from '../../component/HomeComponent';
import  Ionicons  from  'react-native-vector-icons/Ionicons'
import WorkoutCard from '../../component/WorkoutCard';
import PostTile from '../../component/PostTile';
import PodcastTile from '../../component/PodcastTile';
import CustomTabBar from '../../component/CustomTabBar';
import { WorkoutCTBannner } from '../../component/WorkoutCTBannner';
import WorkoutCat from '../../component/WorkoutCat';
import CustomTextInput from '../../component/CustomTextInput';
import SearchInput from '../../component/SearchInput';
import Schedule from '../../component/Schedule';
import { connect } from 'react-redux';
import { useRoute } from '@react-navigation/native';
import { base_url1 } from '../../component/config';

const schedule =[
  {
    image : require('../../../assets/image/d1.png'),
    day:'Day 01',
    title:'Cardio - Strength',
    duration:'30 mins',
    exercises:'05 exercises',
    kcal:'750 Kcal',
    active:true
  },
  {
    image : require('../../../assets/image/d2.png'),
    day:'Day 02',
    title:'Cardio - Strength',
    duration:'30 mins',
    exercises:'05 exercises',
    kcal:'750 Kcal',
    active:true
  },
  {
    image : require('../../../assets/image/d3.png'),
    day:'Day 03',
    title:'Cardio - Strength',
    duration:'30 mins',
    exercises:'05 exercises',
    kcal:'750 Kcal',
    active:false
  }
  ,
  {
    image : require('../../../assets/image/d4.png'),
    day:'Day 04',
    title:'Cardio - Strength',
    duration:'30 mins',
    exercises:'05 exercises',
    kcal:'750 Kcal',
    active:false
  }
]

const {height} = Dimensions.get('screen')

function WorkoutShedule(props) {
   const [activity,setActivity] = useState('')
     const [searchText, setSearchText] = useState('');
   const route = useRoute();
                const { id } = route.params;
                 useEffect(()=>{
                          console.log(props.user,'props.user')
                          props.reduxWorkoutDet(props.user?.id,id)
                        },[])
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
                <Text style={styles.heading}>{!props.loader?props?.data?.title:null}</Text>
                <TouchableOpacity>
                  {/* <Icon name="bell-o" size={moderateScale(30)} color="#FFf" /> */}

        </TouchableOpacity>
        </View>
        {props.loader?
                        <View style={{height:height,paddingTop:moderateScale(10)}}>
                        <ActivityIndicator
                                                  color={'#FF3D00'}
                                                  size={30}
                                                  // style={{padding: BtnStyles.padding - 7}}
                                                />
                                                </View>
                        :<>
        <View style={[styles.sectionContainer]}>
            <ImageBackground
                                source={{uri:`${base_url1}${props?.data?.image?.path}`}} // replace with your image
                                style={styles.image}
                                resizeMode="cover"
                            >
                                {/* <View style={styles.overlay} /> */}
            
                                {/* Badge */}
                                  {/* <TouchableOpacity style={styles.playButton}>
                                            <Icon name="play" size={moderateScale(14)} color="#fff" />
                                          </TouchableOpacity> */}
            
                                {/* Progress Bar Text */}
                                <View style={{
                                    position: 'absolute',
                                    bottom: 0,
                                    width: '100%'
                                    // left: 12,
                                }}>
                                    <LinearGradient
                                        colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.8)']}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 0, y: 1 }}
                                        style={{ width: '100%', alignItems: 'center', paddingBottom: moderateScale(10) }}>
                                        <View style={{ paddingTop: moderateScale(70), width: '90%', paddingBottom: moderateScale(12) }}>
                                            <Text style={styles.progressText}>{props?.data?.duration*props?.data?.savedRounds}/{props?.data?.duration*props?.data?.totalRounds} min completed</Text>
                                        </View>
                                        <View style={{width: '90%',overflow:'hidden',backgroundColor:'rgba(255,255,255,0.3)',borderRadius:moderateScale(15),height:moderateScale(5)}}>
                                            <LinearGradient
                                                colors={['#E10705', '#FF6D03']}
                                                start={{ x: 0, y: 0 }}
                                                end={{ x: 1, y: 0 }}
                                                style={{width:`${(props?.data?.duration*props?.data?.savedRounds/props?.data?.duration*props?.data?.totalRounds)*100}%`,height:moderateScale(5)}}
                                            />
                                        </View>
                                    </LinearGradient>
                                </View>
                            </ImageBackground>
        </View>
    
        
        <View style={styles.sectionContainerLoop}>
            <View style={[{flexDirection:'row',justifyContent:"space-between",alignItems:'center',width:'90%',alignSelf:'center'}]}>
            <Text style={styles.sectionTitle}>Schedule </Text>
                <TouchableOpacity>
                    {/* <Text style={styles.viewAll}>View All</Text> */}
                </TouchableOpacity>
            </View>
            
            {/* <FlatList
                data={recommendedWorkouts}
                keyExtractor={(item,index)=>index.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{gap:moderateScale(20),paddingLeft:moderateScale(20)}}
                renderItem={({item})=>
                    
                }
            /> */}
            <View style={{width:'90%',alignSelf:'center' , gap:moderateScale(24),marginTop:moderateScale(20)}}>

            {props?.data?.schedules?.map((item,index)=>
              <View key={index} style={{width:'100%'}}>
                <Schedule image={{uri:`${base_url1}${item.image.path}`}} day={`Day ${item.day}`} duration={item.duration + ' min'} exercises={item.no_of_exercise+' exercises'} active={item.rounds_completed} kcal={item.kcal+' kcal'} title={item.title} onPress={()=>{props.navigation.navigate('WorkoutRound',{id:item.id,workout_id:id})}} />
            </View>)}  
            
            </View>
        </View>
        </>}
      </LinearGradient>
        </ScrollView>
        <CustomTabBar onTabChange={(val)=>{ val == "Workout" || val == "Profile" || val == "Home" || val == "Cast" || val == "Analytics"  ?props.navigation.navigate(val):null}} currentRounte="Workout" />
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent:'center',
    alignItems:'center'
  },
   playButton: {
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(30),
    backgroundColor: '#ffffff30',
    borderWidth:1,
    borderColor:'#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
        width: '100%',
        height: moderateScale(180),
        borderRadius:moderateScale(20),
        alignItems:'center',
        justifyContent:'center',
        overflow:'hidden'
    },
  progressText: {
        fontFamily: 'PlusJakartaSans-Light',
        color: '#fff',
        fontSize: moderateScale(12),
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
  console.log(state.workout)
  return {
    user: state.user.user_data,
    loader: state.workout.detail_loader,
    data: state.workout.detail,
  };
};

// Map Dispatch To Props (Dispatch Actions To Reducers. Reducers Then Modify The Data And Assign It To Your Props)
const mapDispatchToProps = dispatch => {
  // Action
  return {
    // Increase Counter

    reduxWorkoutDet: (user_id,id) =>
      dispatch({
        type: 'CWorkoutDet_sync',
        user_id: user_id,
        id:id,
      }),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(WorkoutShedule)

