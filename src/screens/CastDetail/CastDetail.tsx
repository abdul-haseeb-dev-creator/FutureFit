import { View, Text, ImageBackground, StyleSheet, Image, Touchable, TouchableOpacity, ScrollView, FlatList, Dimensions } from 'react-native'
import React, { useEffect, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { moderateScale } from '../../component/Metrics'
import Icon from 'react-native-vector-icons/FontAwesome';
import  Ionicons  from  'react-native-vector-icons/Ionicons'
import CustomTabBar from '../../component/CustomTabBar';
import { useRoute } from '@react-navigation/native';
import Video from 'react-native-video';
import { base_url1 } from '../../component/config';
import { connect } from 'react-redux';
const {height} = Dimensions.get('screen')

function CastDetail(props) {
   const [activity,setActivity] = useState('')
     const [searchText, setSearchText] = useState('');
   
   const handleGenderChange = (gender) => {
      console.log('Selected:', gender);
    };
     const route = useRoute();
       const { item } = route.params;
const [saved,setSaved]=useState(0)

  useEffect(()=>{
    setSaved(item.is_saved)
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
                <Text style={styles.heading}>Player</Text>
                <TouchableOpacity>
                  {/* <Icon name="bell-o" size={moderateScale(30)} color="#FFf" /> */}

        </TouchableOpacity>
        </View>
            
       <View  style={styles.card}>
             
             <View style={{borderRadius:moderateScale(20),overflow:'hidden'}}>
             <Video
              source={{ uri: `${base_url1}${item?.video?.path}` }} // or require('path/to/local/video.mp4')
              style={styles.image}
              controls={true} // shows native play/pause/etc. buttons
              resizeMode="contain"
              paused={true} // auto play
            />
            </View>
           <View style={styles.infoContainer}>
             <View style={styles.content}>
               <Text style={styles.title}>{item?.title}</Text>
               <Text style={styles.author}>By: {item?.author?.name}</Text>
             </View>
       
             <TouchableOpacity onPress={()=>{
              props.reduxCSavePodcast_sync(props.user?.id,item.id)
              setSaved(saved?0:1)
             }}>
               {saved == 0?<Ionicons name="bookmark-outline" size={24} color="#fff" />:<Ionicons name="bookmark" size={24} color="#fff" />}
             </TouchableOpacity>
             </View>
              <LinearGradient 
              colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.50)','rgba(255,255,255,0)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{width:'90%',height:moderateScale(1),marginVertical:moderateScale(25)}}
              />
              <View style={styles.infoContainer}>
                <View style={styles.content}>
                  <Text style={styles.contenttitle}>Description</Text>
                  <Text style={styles.contentDesc}>{item?.description?.replace(/<[^>]*>/g, '')}</Text>
                  </View>
              </View>
           </View> 
       
       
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

export default connect(mapStateToProps, mapDispatchToProps)(CastDetail)