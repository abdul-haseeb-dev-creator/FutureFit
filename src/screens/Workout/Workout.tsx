import { View, Text, ImageBackground, StyleSheet, Image, Touchable, TouchableOpacity, ScrollView, FlatList, ActivityIndicator } from 'react-native'
import React, { useEffect } from 'react'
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
import { connect } from 'react-redux';
import { base_url1, height } from '../../component/config';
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
const workoutCategories = [
  {
    id: '1',
    title: 'Strength',
    workouts: 80,
    icon: require('../../../assets/image/arm-flex.png'), // Suggested icon from MaterialCommunityIcons
  },
  {
    id: '2',
    title: 'Cardio',
    workouts: 40,
    icon: require('../../../assets/image/treadmill.png'), // Suggested icon
  },
  {
    id: '3',
    title: 'Yoga',
    workouts: 55,
    icon: require('../../../assets/image/yoga.png'), // Suggested icon from MaterialCommunityIcons
  },
  {
    id: '4',
    title: 'Stretch',
    workouts: 80,
    icon: require('../../../assets/image/human-handsup.png'), // Closest fit from MaterialCommunityIcons
  },
  {
    id: '5',
    title: 'Weight Loss',
    workouts: 40,
    icon: require('../../../assets/image/scale-bathroom.png'), // Closest relevant icon
  },
];


function Workout(props) {
  useEffect(()=>{
    console.log(props.user,'props.user')
    props.reduxWorkout(props.user?.id)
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
          {props.loader?
                  <View style={{height:height,paddingTop:moderateScale(10)}}>
                  <ActivityIndicator
                                            color={'#FF3D00'}
                                            size={30}
                                            // style={{padding: BtnStyles.padding - 7}}
                                          />
                                          </View>
                  :<>
        <View style={{flexDirection:'row',width:'90%',justifyContent:'space-between',alignItems:'center'}}>
                <View>
                   <TouchableOpacity style={{padding:moderateScale(5)}} onPress={()=>{props.navigation.goBack()}}>
                                  <Ionicons name="chevron-back" size={moderateScale(30)} />
                                </TouchableOpacity>
                </View>
                <Text style={styles.heading}>Workouts</Text>
                <TouchableOpacity>
                  {/* <Icon name="bell-o" size={moderateScale(30)} color="#FFf" /> */}

        </TouchableOpacity>
        </View>
        <WorkoutCTBannner  image={require('../../../assets/image/WorkoutCTBannner.png')} text={'Let’s crush it today, Alex!'} />
        <View style={styles.sectionContainerLoop}>
            <View style={[{flexDirection:'row',justifyContent:"space-between",alignItems:'center',width:'90%',alignSelf:'center'}]}>
            <Text style={styles.sectionTitle}>Workout Categories</Text>
                <TouchableOpacity>
                    {/* <Text style={styles.viewAll}>View All</Text> */}
                </TouchableOpacity>
            </View>
            <FlatList
                data={props.categories}
                keyExtractor={(item,index)=>index.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{gap:moderateScale(15),paddingLeft:moderateScale(20),paddingRight:moderateScale(20),paddingTop:moderateScale(24)}}
                renderItem={({item})=>
                    <WorkoutCat onPress={()=>props.navigation.navigate('WorkoutCategories',{id:item.id,title:item?.title})} icon={{uri:`${base_url1}${item?.image?.path}`}} label={item?.title} value={item?.workouts?.length} />
                }
            />
           
        </View>
        {props?.savedWorkout?.length != 0  &&<View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
           <View style={{gap:10}}>
            {props?.savedWorkout?.map((item,index)=>
            <TouchableOpacity key={item.id || index} onPress={()=>{props.navigation.navigate('WorkoutShedule',{id:item.id})}}><WorkoutCard
                key={item.id || index}
                title={item.title}
                category={item?.category?.title}
                total_time={item?.duration*item?.totalRounds}
                spending_time={item?.duration*item?.savedRounds}
                duration={item?.duration+" mins"}
                level= {item?.level?.title}
                equipment={item?.level?.title}
                image={{uri:`${base_url1}${item?.image?.path}`}}
            /></TouchableOpacity>)}
            </View>

        </View>}
        {props.challenges != null && <View style={styles.sectionContainerLoop}>
            <View style={[{flexDirection:'row',justifyContent:"space-between",alignItems:'center',width:'90%',alignSelf:'center'}]}>
            <Text style={styles.sectionTitle}>Daily Challenge</Text>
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
            <View style={{width:'90%',alignSelf:'center'}}>
                {props.challenges?(<TouchableOpacity onPress={()=>{props.navigation.navigate('TodayChallenge',{id:props.challenges.id})}}>

            <PostTile
                    title={props?.challenges?.title}
                     category={props?.challenges?.category?.title}
                    
                    duration={'10 mins'}
                    level={props.challenges?.level?.title}
                    equipment={props.challenges?.equipment?.title}
                    image={{uri:`${base_url1}${props?.challenges?.image?.path}`}}
                     />
                     </TouchableOpacity>):null}
            </View>
        </View>}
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
        <CustomTabBar onTabChange={(val)=>{ val == "Workout" || val == "Profile" || val == "Home" || val == "Cast" || val == "Analytics" ?props.navigation.navigate(val):null}} currentRounte="Workout" />
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent:'center',
    alignItems:'center'
  },
  innerContainer: {
    // flex: 1,
    minHeight:height,
    width:'100%',
    height:'100%',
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
    loader: state.home.workoutLoader,
    total_duration: state.home.total_duration,
    total_kcal: state.home.total_kcal,
    podcasts: state.home.podcasts,
    Workouts: state.home.Workouts,
    savedWorkout: state.home.savedWorkout,
    categories: state.home.categories,
    challenges: state.home.challenges,
  };
};

// Map Dispatch To Props (Dispatch Actions To Reducers. Reducers Then Modify The Data And Assign It To Your Props)
const mapDispatchToProps = dispatch => {
  // Action
  return {
    // Increase Counter

    reduxWorkout: (user_id) =>
      dispatch({
        type: 'Cworkout_sync',
        user_id: user_id
      }),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Workout)