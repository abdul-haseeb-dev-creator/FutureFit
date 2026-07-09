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
import DateSelector from '../../component/DateSelector';
import WorkoutModal from '../../component/WorkoutModal';
import { connect } from 'react-redux';
import { useRoute } from '@react-navigation/native';
import { base_url, base_url1 } from '../../component/config';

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

function TodayChallenge(props) {
   const [modalVisible, setModalVisible] = useState(false);
   const [data, setData] = useState(false);
   const route = useRoute();
          const { id } = route.params;
          useEffect(()=>{
            // alert(id)
            props.reduxChallenge(props.user?.id,id)
          },[])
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
                <Text style={styles.heading}>Today’s Challenge</Text>
                <TouchableOpacity>
                  {/* <Icon name="bell-o" size={moderateScale(30)} color="#FFf" /> */}

        </TouchableOpacity>
        </View>
        
    
        <View style={{width:'90%'}}>
          {/* <DateSelector /> */}
          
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
                                        source={{uri:`${base_url1}${props?.challengeDetail?.image?.path}`}} // replace with your image
                                        style={styles.image}
                                        resizeMode="cover"
                                    >
                                        {/* <View style={styles.overlay} /> */}
                    
                                        {/* Badge */}
                                          <TouchableOpacity style={styles.playButton}>
                                                    <Icon name="play" size={moderateScale(14)} color="#fff" />
                                                  </TouchableOpacity>
                    
                                        {/* Progress Bar Text */}
                                        
                                    </ImageBackground>
                </View>
        <View style={styles.sectionContainerLoop}>
            <View style={[{flexDirection:'row',justifyContent:"space-between",alignItems:'center',width:'90%',alignSelf:'center'}]}>
            <Text style={styles.sectionTitle}>{props?.challengeDetail?.title}</Text>
                <TouchableOpacity>
                    {/* <Text style={styles.viewAll}>View All</Text> */}
                </TouchableOpacity>
            </View>
            <View  style={styles.card}>
                         
                       <View style={styles.infoContainer}>
                         <View style={styles.content}>
                          <View style={{flexDirection:'row',width:'100%',justifyContent:'space-between'}}>
                            <View style={{alignItems:'center'}}>
                                              <Image source={require('../../../assets/image/time-01.png')} style={{width:moderateScale(22)}} />
                              
                                <Text style={styles.author}>{props?.challengeDetail?.duration} mins</Text>
                           </View>
                            <View style={{alignItems:'center'}}>
                                              <Image source={require('../../../assets/image/workout-run.png')} style={{width:moderateScale(22)}} />
                                <Text style={styles.author}>{props?.challengeDetail?.category?.title}</Text>
                           </View>
                            <View style={{alignItems:'center'}}>
                                              <Image source={require('../../../assets/image/fire.png')} style={{width:moderateScale(22)}} />
                                <Text style={styles.author}>{props?.challengeDetail?.repetaion} Reps</Text>
                           </View>
                            <View style={{alignItems:'center'}}>
                                              <Image source={require('../../../assets/image/equipment-gym-03.png')} style={{width:moderateScale(22)}} />
                                <Text style={styles.author}>{props?.challengeDetail?.equipment?.title}</Text>
                           </View>
                           </View>
                         </View>
                   
                         
                         </View>
                          <LinearGradient 
                          colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.50)','rgba(255,255,255,0)']}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          style={{width:'90%',height:moderateScale(1),marginVertical:moderateScale(25)}}
                          />
                          <View style={styles.infoContainer}>
                            <View style={styles.content}>
                              <Text style={styles.contentDesc}>{props?.challengeDetail?.description}</Text>
                              </View>
                          </View>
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
                <WorkoutModal
                data={data}
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onMarkComplete={() => {
          setModalVisible(false);
          props.reduxSaveChallengeRound(props.user?.id,id,data.id)
          // alert('Workout marked complete!');
        }}
      />
            {props?.challengeDetail?.rounds?.map((item,index)=>
              <View key={index} style={{width:'100%'}}>
                <Round image={{uri:`${base_url1}${item?.image?.path}`}} subTitle={item.sub_title} duration={item?.duration+' min'} exercises={'Repetition '+item.repetaion+'x'} active={item.is_saved} kcal={item.kcal + ' Kcal'} title={item.title} onPress={()=>{setModalVisible(true);setData(item)}} />
            </View>)}  
            
            </View>
        </View>
        </>}
                      
        
        {/* <View style={styles.sectionContainerLoop}>
            <View style={[{flexDirection:'row',justifyContent:"space-between",alignItems:'center',width:'90%',alignSelf:'center'}]}>
            <Text style={styles.sectionTitle}>Tips / Podcasts</Text>
                <TouchableOpacity>
                    <Text style={styles.viewAll}>View All</Text>
                </TouchableOpacity>
            </View>
            <FlatList
                data={podcasts}
                keyExtractor={(item,index)=>index.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{gap:moderateScale(20),paddingLeft:moderateScale(20)}}
                renderItem={({item})=>
                    <PodcastTile
                    title={item.title}
                     category={item.category}
                    
                    duration={item.duration}
                    level={item.level}
                    equipment={item.equipment}
                    image={item.image}
                     />
                }
            />
        </View> */}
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
    card: {
    backgroundColor: 'rgba(0,0,0,0.8)',
    borderRadius: moderateScale(20),
    padding:moderateScale(10),
    overflow: 'hidden',
    alignSelf:'center',
    marginTop:moderateScale(14),
    // marginBottom: 20,
    position: 'relative',
    width:'95%'
  },
  author: {
        fontFamily:'PlusJakartaSans-Light',
    color: 'rgba(255,255,255,0.5)',
    fontSize: moderateScale(14),
    marginTop: moderateScale(10),
  },
  infoContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingBottom: moderateScale(10),
    },
    content: {
    paddingHorizontal: moderateScale(15),
    // paddingTop: moderateScale(10),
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
    marginBottom:moderateScale(20),
    fontWeight: '600',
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
    color:'#FFF',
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
  // alert(state.home.challengeLoader)
  return {
    user: state.user.user_data,
    loader: state.home.challengeLoader,
    challengeDetail: state.home.challengeDetail,
  };
};

// Map Dispatch To Props (Dispatch Actions To Reducers. Reducers Then Modify The Data And Assign It To Your Props)
const mapDispatchToProps = dispatch => {
  // Action
  return {
    // Increase Counter

    reduxChallenge: (user_id,id) =>
      dispatch({
        type: 'Cchallenge_sync',
        user_id: user_id,
        id:id
      }),
      reduxSaveChallengeRound: (user_id,id,challenge_round_id) =>
      dispatch({
        type: 'CSaveChallengeRound_sync',
        user_id: user_id,
        id:id,
        challenge_round_id:challenge_round_id
      }),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(TodayChallenge)