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
import Round from '../../component/Round';
import { useRoute } from '@react-navigation/native';
import { connect } from 'react-redux';
import { base_url, base_url1 } from '../../component/config';
import WorkoutModal from '../../component/WorkoutModal';

const schedule =[
  {
    image : require('../../../assets/image/r11.png'),
    subTitle:'Cardio',
    title:'Squats',
    duration:'02 mins',
    exercises:'Repetition 3x',
    kcal:'150 Kcal',
    active:true
  },
  {
    image : require('../../../assets/image/r12.png'),
    subTitle:'Cardio',
    title:'Russian Twist',
    duration:'3 mins',
    exercises:'Repetition 3x',
    kcal:'150 Kcal',
    active:true
  },
  {
    image : require('../../../assets/image/r13.png'),
    subTitle:'Cardio',
    title:'Bicycle Crunches',
    duration:'3 mins',
    exercises:'Repetition 3x',
    kcal:'150 Kcal',
    active:false
  }
]

const schedule2 =[
  {
    image : require('../../../assets/image/r21.png'),
    subTitle:'Strength',
    title:'Planks',
    duration:'02 mins',
    exercises:'Repetition 3x',
    kcal:'150 Kcal',
    active:false
  },
  {
    image : require('../../../assets/image/r22.png'),
    subTitle:'Strength',
    title:'Sit-up',
    duration:'3 mins',
    exercises:'Repetition 3x',
    kcal:'150 Kcal',
    active:false
  },
  {
    image : require('../../../assets/image/r23.png'),
    subTitle:'Strength',
    title:'Flutter Kicks',
    duration:'3 mins',
    exercises:'Repetition 3x',
    kcal:'150 Kcal',
    active:false
  }
]

const {height} = Dimensions.get('screen')

function WorkoutRound(props) {
   const [activity,setActivity] = useState('')
     const [searchText, setSearchText] = useState('');
     const [modalVisible, setModalVisible] = useState(false);
        const [data, setData] = useState(false);
   const route = useRoute();
                   const { id, workout_id } = route.params;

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
                <Text style={styles.heading}>Day {!props.loader?props?.data?.day:null}</Text>
                <TouchableOpacity>
                  {/* <Icon name="bell-o" size={moderateScale(30)} color="#FFf" /> */}

        </TouchableOpacity>
        </View>
        <View>
           <WorkoutModal
                data={data}
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onMarkComplete={() => {
          setModalVisible(false);
          // props.reduxSaveChallengeRound(props.user?.id,id,workout_id,data.id)
          props.reduWorkoutRoundsave(props.user?.id,data.id,id,workout_id)
          // alert('Workout marked complete!');
        }}
      /> 
        </View>
        
    
        {props.loader?
                                <View style={{height:height,paddingTop:moderateScale(10)}}>
                                <ActivityIndicator
                                                          color={'#FF3D00'}
                                                          size={30}
                                                          // style={{padding: BtnStyles.padding - 7}}
                                                        />
                                                        </View>
                                :
                                props?.data?.round_lists?.map((item,index)=>
                                <View key={index} style={{width:'100%'}}>
        <View style={styles.sectionContainerLoop}>
            <View style={[{flexDirection:'row',justifyContent:"space-between",alignItems:'center',width:'90%',alignSelf:'center'}]}>
            <Text style={styles.sectionTitle}>Round {item?.title}</Text>
                <TouchableOpacity>
                    {/* <Text style={styles.viewAll}>View All</Text> */}
                </TouchableOpacity>
            </View>
            
              
            <View style={{width:'90%',alignSelf:'center' , gap:moderateScale(24),marginTop:moderateScale(20)}}>

            {item?.rounds?.map((items,indexs)=>
              <View key={indexs} style={{width:'100%'}}>
                <Round image={{uri:`${base_url1}${items?.image?.path}`}} subTitle={items.sub_title} duration={items?.duration+' min'} exercises={'Repetition '+items.repetaion+'x'} active={items.is_saved} kcal={items.kcal + ' Kcal'} title={items.title} onPress={()=>{setModalVisible(true);setData(items)}} />
            </View>)}  
            
            </View>
        </View>
        <LinearGradient 
                      colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.50)','rgba(255,255,255,0)']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={{width:'90%',height:moderateScale(1),marginVertical:moderateScale(30)}}
                      />
        </View>)}     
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
    color:'#FF6D03',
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
    loader: state.workout.round_loader,
    data: state.workout.round_detail,
  };
};

// Map Dispatch To Props (Dispatch Actions To Reducers. Reducers Then Modify The Data And Assign It To Your Props)
const mapDispatchToProps = dispatch => {
  // Action
  return {
    // Increase Counter

    reduxWorkoutDet: (user_id,id) =>
      dispatch({
        type: 'CWorkoutRound_sync',
        user_id: user_id,
        id:id,
      }),
      reduWorkoutRoundsave: (user_id,round_id,schedule_id,workout_id) =>
      dispatch({
        type: 'CWorkoutRoundsave_sync',
        user_id: user_id,
        round_id:round_id,
        schedule_id:schedule_id,
        workout_id:workout_id,
      }),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(WorkoutRound)