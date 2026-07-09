import { View, Text, ImageBackground, StyleSheet, Image, Touchable, TouchableOpacity, ScrollView, FlatList, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { moderateScale } from '../../component/Metrics'
import Icon from 'react-native-vector-icons/FontAwesome';
import { CTBanner, TodayProgress } from '../../component/HomeComponent';
import WorkoutCard from '../../component/WorkoutCard';
import PostTile from '../../component/PostTile';
import PodcastTile from '../../component/PodcastTile';
import CustomTabBar from '../../component/CustomTabBar';
import { connect } from 'react-redux';
import { base_url1, height } from '../../component/config';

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


function Home(props) {
  const [todayProgressData,settodayProgressData] = useState([
  // {
  //   label: 'Steps',
  //   value: '849',
  //   icon: 'footsteps-sharp',
  //   highlight: false,
  // },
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
]);

useEffect(()=>{
  console.log(props.user,'props.user')
  props.reduxHome(props.user?.id)
},[])

useEffect(()=>{
  let todayProgressDataiup = todayProgressData
  todayProgressDataiup[0].value  = props.total_kcal
  todayProgressDataiup[1].value  = props.total_duration
},[props.podcasts])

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
                <View style={{borderColor:'#FFFFFF',borderWidth:moderateScale(2),width:moderateScale(40),height:moderateScale(40),borderRadius:moderateScale(20),alignItems:'center',justifyContent:'center'}}>
                    <Image source={props?.user?.avatar != null ?{uri:`${base_url1}${props?.user?.avatar}`}: require('../../../assets/image/user-img.png')} style={{width:moderateScale(38),height:moderateScale(38),borderRadius:moderateScale(20)}} />
                </View>
                <Text style={styles.heading}>Home</Text>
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
        <CTBanner  image={require('../../../assets/image/ct-banner.png')} text={'Consistency beats intensity.\nLet’s burn it out today.'} />
        {/* <View style={{paddingTop:moderateScale(40),width:'90%'}}> */}
                  {/* <Text style={styles.sectionTitle}>Today’s Progress</Text> */}

        {/* </View> */}
        <TodayProgress data={todayProgressData} />
        {props?.savedWorkout?.length != 0  &&(<View style={styles.sectionContainer}>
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
        </View>)}
        <View style={styles.sectionContainerLoop}>
            <View style={[{flexDirection:'row',justifyContent:"space-between",alignItems:'center',width:'90%',alignSelf:'center'}]}>
            <Text style={styles.sectionTitle}>Recommended</Text>
                {/* <TouchableOpacity>
                    <Text style={styles.viewAll}>View All</Text>
                </TouchableOpacity> */}
            </View>
            <FlatList
                data={props.Workouts}
                keyExtractor={(item,index)=>index.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{gap:moderateScale(20),paddingLeft:moderateScale(20)}}
                renderItem={({item})=>
                  <TouchableOpacity onPress={()=>{props.navigation.navigate('WorkoutShedule',{id:item.id})}}>
                    <PostTile
                    
                    title={item.title}
                     category={item?.category?.title}
                    
                    duration={item?.duration+" mins"}
                    level= {item?.level?.title}
                equipment={item?.level?.title}
                    // image={item.image}
                    image={{uri:`${base_url1}${item?.image?.path}`}}
                     />
                     </TouchableOpacity>
                }
            />
        </View>
        <View style={styles.sectionContainerLoop}>
            <View style={[{flexDirection:'row',justifyContent:"space-between",alignItems:'center',width:'90%',alignSelf:'center'}]}>
            <Text style={styles.sectionTitle}>Tips / Podcasts</Text>
                {/* <TouchableOpacity>
                    <Text style={styles.viewAll}>View All</Text>
                </TouchableOpacity> */}
            </View>
            <FlatList
                data={props.podcasts}
                keyExtractor={(item,index)=>index.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{gap:moderateScale(20),paddingLeft:moderateScale(20)}}
                renderItem={({item,index})=>
                  <TouchableOpacity onPress={()=>{props.navigation.navigate('CastDetail',{item:item})}}>
                    <PodcastTile
                    // key={index}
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
        </View>
        </>}
      </LinearGradient>
        </ScrollView>
        <CustomTabBar onTabChange={(val)=>{ val == "Workout" || val == "Profile" || val == "Home" || val == "Cast" || val == "Analytics" ?props.navigation.navigate(val):null}} currentRounte="Home" />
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

export default connect(mapStateToProps, mapDispatchToProps)(Home)