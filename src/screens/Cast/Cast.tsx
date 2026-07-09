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
import VideoCard from '../../component/VideoCard';
import { connect } from 'react-redux';
import { base_url, base_url1 } from '../../component/config';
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
const {height} = Dimensions.get('screen')

function Cast(props) {
   const [activity,setActivity] = useState(0)
     const [searchText, setSearchText] = useState('');
   
   const handleGenderChange = (gender) => {
      console.log('Selected:', gender);
    };
    useEffect(()=>{
      console.log(props.user,'props.user')
      props.reduxPodcast(props.user?.id,searchText,0)
    },[])

    useEffect(()=>{
      console.log(props.user,'props.user')
      props.reduxPodcast(props.user?.id,searchText,activity)
    },[searchText,activity])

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
                <Text style={styles.heading}>Podcasts</Text>
                <TouchableOpacity>
                  {/* <Icon name="bell-o" size={moderateScale(30)} color="#FFf" /> */}

        </TouchableOpacity>
        </View>
        <View style={[styles.sectionContainer,{flexDirection:'row',gap:moderateScale(10)}]}>
         <SearchInput value={searchText} onChangeText={setSearchText} />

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
        <ScrollView showsHorizontalScrollIndicator={false} horizontal style={{marginTop: moderateScale(24),}} >
          <View style={{gap:moderateScale(10),flexDirection:'row'}}>
                    {props?.Topics?.map((item,index)=>
                    <TouchableOpacity key={index} onPress={()=>{setActivity(item.id)}} style={{borderRadius:50}}>
                      <LinearGradient 
              colors={[activity == item.id?'#4D0100':'#F82B28', activity == item.id?'#FF7F22':'#FF6D03']}
              start={{ x: 1, y: 0.5 }}
              end={{ x: 0.5, y: 0 }}
              style={{padding:1,borderRadius:50}}>
                <View style={{backgroundColor:activity == item.id?'#F82B28':'rgb(0,0,0)',borderRadius:50,paddingVertical:moderateScale(14),paddingHorizontal:moderateScale(21)}}>
                  <Text style={styles.buttonText}>{item.title}</Text>
                </View>
              </LinearGradient>
              </TouchableOpacity>)}
              
              </View>
                  </ScrollView>
        
        <View style={[styles.sectionContainerLoop,{alignSelf:'flex-start',alignItems:'flex-start'}]}>
            <View style={[{flexDirection:'row',justifyContent:"space-between",alignItems:'center',width:'90%',alignSelf:'center'}]}>
            <Text style={styles.sectionTitle}>Featured Podcast</Text>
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
            <View style={{width:'90%',alignSelf:'center',top:0 , gap:moderateScale(24)}}>

            {props.data?props.data.map((item,index)=>{
              let saved = item?.is_saved
              return(
            <VideoCard
            key={index}
                image={{uri:`${base_url1}${item.image.path}`}}
                category={item?.topic?.title}
                title={item?.title}
                is_saved={saved}
                author={item?.author?.name}
                onPress={()=>{props.navigation.navigate('CastDetail',{item:item})}}
                onsaved={()=>{
                  props.reduxCSavePodcast_sync(props.user?.id,item.id) ,props.data[index].is_saved = !saved;}}
              />
            )}):null}
            
             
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
        <CustomTabBar onTabChange={(val)=>{ val == "Workout" || val == "Profile" || val == "Home" || val == "Cast" || val == "Analytics"  ?props.navigation.navigate(val):null}} currentRounte="Cast" />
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
  console.log(state.home.savedWorkout)
  return {
    user: state.user.user_data,
    loader: state.podcast.loader,
    data: state.podcast.data,
    Topics: state.podcast.Topics
  };
};

// Map Dispatch To Props (Dispatch Actions To Reducers. Reducers Then Modify The Data And Assign It To Your Props)
const mapDispatchToProps = dispatch => {
  // Action
  return {
    // Increase Counter

    reduxPodcast: (user_id,search,topic_id) =>
      dispatch({
        type: 'Cpodcast_sync',
        user_id: user_id,
        search:search,
        topic_id:topic_id
      }),
      reduxCSavePodcast_sync: (user_id,id) =>
      dispatch({
        type: 'CSavePodcast_sync',
        user_id: user_id,
        id:id,
        
      }),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Cast)