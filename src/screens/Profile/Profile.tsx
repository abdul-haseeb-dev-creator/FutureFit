import { View, Text, ImageBackground, StyleSheet, Image, Touchable, TouchableOpacity, ScrollView, FlatList, ActivityIndicator } from 'react-native'
import React, { useEffect } from 'react'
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
const todayProgressData = [
  {
    label: 'Steps',
    value: '849',
    icon: 'footsteps-sharp',
    highlight: false,
  },
  {
    label: 'Kcal Burn',
    value: '3,268',
    icon: 'flame',
    highlight: true,
  },
  {
    label: 'Duration',
    value: '45 mins',
    icon: 'timer',
    highlight: false,
  },
];
const recommendedWorkouts = [
  {
    id: 1,
    title: 'Functional Training',
    image: require('../../../assets/image/functional_training.png'), // Replace with actual path
    category: 'Strength',
    duration: '60 days',
    level: 'Intermediate',
    equipment: 'No Equipment',
    status: 'Start',
  },
  {
    id: 2,
    title: 'Cardio Fitness',
    image: require('../../../assets/image/cardio_fitness.png'), // Replace with actual path
    category: 'Strength',
    duration: '30 days',
    level: 'Intermediate',
    equipment: 'No Equipment',
    status: 'Start',
  },
];

const podcasts = [
  {
    id: 1,
    title: 'Top 5 Foods for Muscle Gain',
    image: require('../../../assets/image/full-shot-blurry-man-training.png'), // Replace with actual path
    category: 'Podcast',
    duration: '10 mins',
    level: 'Nutrition Series',
    equipment: 'No Equipment',
    status: 'Start',
  },
  {
    id: 2,
    title: 'Top 5 Foods for Muscle Gain',
    image: require('../../../assets/image/full-shot-blurry-man-training.png'), // Replace with actual path
    category: 'Podcast',
    duration: '10 mins',
    level: 'Nutrition Series',
    equipment: 'No Equipment',
    status: 'Start',
  },
];


function Profile(props) {
  useEffect(()=>{
  console.log(props.user,'props.user')
  props.reduxSetting(props.user?.id)
},[])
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
            <Text style={styles.heading}>Profile</Text>
            <TouchableOpacity onPress={() => props.navigation.navigate('Settings')}>
              <Ionicons name="settings-outline" size={moderateScale(30)} color="#FFf" />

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
            <LinearGradient
              colors={['#FF6D03', '#F82B28']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ width: '90%', padding: moderateScale(1), marginTop: moderateScale(74), borderRadius: moderateScale(30) }}>
              <View style={{ width: '100%', backgroundColor: '#070707', paddingTop: moderateScale(69), borderRadius: moderateScale(30), paddingBottom: moderateScale(24) }}>
                <View style={{ borderRadius: moderateScale(50), alignItems: 'center', justifyContent: 'center', position: 'absolute', alignSelf: 'center', top: moderateScale(-37) }}>
                  <Image source={props?.user?.avatar != null ?{uri:`${base_url1}${props?.user?.avatar}`}: require('../../../assets/image/user-img.png')} style={{ width: moderateScale(100), height: moderateScale(100), borderRadius: moderateScale(50) }} />
                </View>

                <Text style={{ color: '#fff', fontSize: moderateScale(24), fontFamily: 'PlusJakartaSans-SemiBold', alignItems: 'center', alignSelf: 'center' }}>{props.user.first_name}</Text>
                <View style={{ flexDirection: 'row', width: '80%', alignSelf: 'center', alignItems: 'center', justifyContent: 'space-between' }}>
                  <View>
                    <Text style={{ color: '#fff', fontSize: moderateScale(12), fontFamily: 'PlusJakartaSans-Regular', alignItems: 'center', alignSelf: 'center' }}>Age</Text>
                    <Text style={{ color: '#fff', fontSize: moderateScale(24), fontFamily: 'PlusJakartaSans-SemiBold', alignItems: 'center', alignSelf: 'center' }}>{props?.user?.profile?.age}<Text style={{ color: '#fff', fontSize: moderateScale(12), fontFamily: 'PlusJakartaSans-Rehular', alignItems: 'center', alignSelf: 'center' }}>Years</Text></Text>

                  </View>
                  <View>
                    <Text style={{ color: '#fff', fontSize: moderateScale(12), fontFamily: 'PlusJakartaSans-Regular', alignItems: 'center', alignSelf: 'center' }}>Height</Text>
                    <Text style={{ color: '#fff', fontSize: moderateScale(24), fontFamily: 'PlusJakartaSans-SemiBold', alignItems: 'center', alignSelf: 'center' }}>{props?.user?.profile?.height}<Text style={{ color: '#fff', fontSize: moderateScale(12), fontFamily: 'PlusJakartaSans-Rehular', alignItems: 'center', alignSelf: 'center' }}>{props?.user?.profile?.height_type}</Text></Text>

                  </View>
                  <View>
                    <Text style={{ color: '#fff', fontSize: moderateScale(12), fontFamily: 'PlusJakartaSans-Regular', alignItems: 'center', alignSelf: 'center' }}>Weight</Text>
                    <Text style={{ color: '#fff', fontSize: moderateScale(24), fontFamily: 'PlusJakartaSans-SemiBold', alignItems: 'center', alignSelf: 'center' }}>{props?.user?.profile?.weight}<Text style={{ color: '#fff', fontSize: moderateScale(12), fontFamily: 'PlusJakartaSans-Rehular', alignItems: 'center', alignSelf: 'center' }}>{props?.user?.profile?.weight_type}</Text></Text>

                  </View>
                </View>
              </View>
            </LinearGradient>
            {/* <View style={{paddingTop:moderateScale(40),width:'90%'}}> */}
            {/* <Text style={styles.sectionTitle}>Today’s Progress</Text> */}
            <View style={styles.sectionContainerLoop}>
              <View style={[{ flexDirection: 'row', justifyContent: "space-between", alignItems: 'center', width: '90%', alignSelf: 'center' }]}>
                <Text style={styles.sectionTitle}>Today’s Progress</Text>
                <TouchableOpacity>
                  {/* <Text style={styles.viewAll}>View All</Text> */}
                </TouchableOpacity>
              </View>
            </View>
            <View style={[{ flexDirection: 'row', gap: moderateScale(10), marginTop: 20, justifyContent: "space-between", alignItems: 'center', width: '90%', alignSelf: 'center' }]}>
              <View style={{ width: '50%' }}>
                <View
                  style={[styles.progressCard, styles.highlightCard, { flex: 1 }]}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: moderateScale(6) }}>
                    <Ionicons name={'flame'} size={24} color="#fff" />
                    <Text style={styles.progressLabel}>Calories</Text>
                  </View>
                  <View>
                    <Text style={styles.progressValue}>{props.total_kcal}</Text>
                    <Text style={styles.progressSubValue}>Calories Burnt</Text>

                  </View>
                </View>
              </View>
              <View style={{ width: '50%', gap: moderateScale(10) }}>
                {/* <View
                  style={[styles.progressCard]}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: moderateScale(6) }}>
                    <Ionicons name={'footsteps-sharp'} size={24} color="#fff" />
                    <Text style={styles.progressLabel}>Steps</Text>
                  </View>
                  <View>
                    <Text style={[styles.progressSubValue, { paddingTop: moderateScale(30) }]}><Text style={styles.progressValue}>849 </Text>Steps</Text>

                  </View>
                </View> */}
                <View
                  style={[styles.progressCard]}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: moderateScale(6) }}>
                    <Ionicons name={'timer'} size={24} color="#fff" />
                    <Text style={styles.progressLabel}>Duration</Text>
                  </View>
                  <View>
                    <Text style={[styles.progressSubValue, { paddingTop: moderateScale(30) }]}><Text style={styles.progressValue}>{props.total_duration} </Text>mins</Text>

                  </View>
                </View>
              </View>
            </View>
            {/* </View> */}
            {props?.savedWorkout?.length != 0 && <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Today’s Workout</Text>
              <View style={{gap:10}}>
            {props.savedWorkout.map((item,index)=><View key={item.id || index}>
            <TouchableOpacity onPress={()=>{props.navigation.navigate('WorkoutShedule',{id:item.id})}}>
            <WorkoutCard
                // key={item.id || index}
                title={item.title}
                category={item?.category?.title}
                total_time={item?.duration*item?.totalRounds}
                spending_time={item?.duration*item?.savedRounds}
                duration={item?.duration+" mins"}
                level= {item?.level?.title}
                equipment={item?.level?.title}
                image={{uri:`${base_url1}${item?.image?.path}`}}
            />
</TouchableOpacity>
</View>)}
            </View>
            </View>}
            {props?.savedWorkout?.length != 0&&<View style={styles.sectionContainerLoop}>
              <View style={[{ flexDirection: 'row', justifyContent: "space-between", alignItems: 'center', width: '90%', alignSelf: 'center' }]}>
                <Text style={styles.sectionTitle}>Saved Workouts</Text>
                <TouchableOpacity>
                  {/* <Text style={styles.viewAll}>View All</Text> */}
                </TouchableOpacity>
              </View>
              <FlatList
                data={props.savedWorkout}
                keyExtractor={(item, index) => index.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: moderateScale(20), paddingLeft: moderateScale(20) }}
                renderItem={({ item }) =>
                  <TouchableOpacity style={{width:width-50}} onPress={() => { props.navigation.navigate('WorkoutShedule',{id:item.id}) }}>
                    <PostTile
                      title={item.title}
                      category={item?.category?.title}

                      duration={item.duration}
                      level= {item?.level?.title}
                equipment={item?.level?.title}
                image={{uri:`${base_url1}${item?.image?.path}`}}
                    />
                  </TouchableOpacity>
                }
              />
            </View>}
            {props.save_podcast?.length != 0 && <View style={styles.sectionContainerLoop}>
              <View style={[{ flexDirection: 'row', justifyContent: "space-between", alignItems: 'center', width: '90%', alignSelf: 'center' }]}>
                <Text style={styles.sectionTitle}>Saved Podcasts</Text>
                <TouchableOpacity>
                  {/* <Text style={styles.viewAll}>View All</Text> */}
                </TouchableOpacity>
              </View>
              <FlatList
                data={props.save_podcast}
                keyExtractor={(item, index) => index.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: moderateScale(20), paddingLeft: moderateScale(20) }}
                renderItem={({ item }) =>
                  <TouchableOpacity onPress={() => { props.navigation.navigate('CastDetail',{item:item}) }}>
                    <PodcastTile
                      title={item?.title}
                                           category={"Podcast"}
                                          
                                          duration={""}
                                          level={item?.topic?.level}
                                          // equipment={item.equipment}
                                          image={{uri:`${base_url1}${item?.image?.path}`}}
                    />
                  </TouchableOpacity>
                }
              />
            </View>}
            </>}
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
    minHeight:height,
    width: '100%',
    height: '100%',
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


const mapStateToProps = state => {
  // Redux Store --> Component
  console.log(state.home.savedWorkout)
  return {
    user: state.user.user_data,
    loader: state.home.settingLoader,
    save_podcast: state.home.save_podcast,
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

    reduxSetting: (user_id) =>
      dispatch({
        type: 'Csetting_sync',
        user_id: user_id
      }),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Profile)