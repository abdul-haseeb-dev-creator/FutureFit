import React from 'react';
import { Modal, View, Text, Image, Pressable, StyleSheet, TouchableOpacity } from 'react-native';
import  Ionicons  from  'react-native-vector-icons/Ionicons'
import { moderateScale } from './Metrics';
import LinearGradient from 'react-native-linear-gradient';
import Video from 'react-native-video';
import { base_url1 } from './config';
import FastImage from "@d11/react-native-fast-image";

const WorkoutModal = ({ visible, onClose, onMarkComplete, data }) => {
  return (
    <Modal visible={visible} animationType="slide" transparent >
      <View style={styles.overlay}>
        <View style={styles.modalContent}>
          
          {/* Close Button */}
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close" size={24} color="white" />
          </TouchableOpacity>

          {/* Video/Image Section */}
          <View style={styles.imageContainer}>
            {/* <Image
              source={ require('../../assets/image/r22.png')} // replace with your image path
              style={styles.image}
              resizeMode="cover"
            />
            <View style={styles.playButton}>
              <Ionicons name="play-circle" size={48} color="white" />
            </View> */}
            <View style={{borderRadius:moderateScale(20),overflow:'hidden'}}>
             <Video
              source={{ uri: `${base_url1}${data?.video?.path}` }} // or require('path/to/local/video.mp4')
              style={styles.image}
              controls={true} // shows native play/pause/etc. buttons
              resizeMode="contain"
              paused={true} // auto play
            />
            {/* <FastImage
              source={ {uri:`${base_url1}${data?.gif?.path}`, priority: FastImage.priority.normal,}} // replace with your image path
              style={styles.image}
              // resizeMode="cover"
              resizeMode={FastImage.resizeMode.contain}
            /> */}
            </View>
          </View>

          {/* Title & Info */}
          <View style={styles.details}>
            <Text style={styles.category}>{data.sub_title}</Text>
            <Text style={styles.title}>{data.title}</Text>
            <Text style={styles.meta}>{data.duration} mins | Repetition {data.repetaion}× | {data.kcal} Kcal</Text>
            <LinearGradient 
                          colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.50)','rgba(255,255,255,0)']}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          style={{width:'90%',height:moderateScale(1),marginVertical:moderateScale(20)}}
                          />
            {data.description != null?<Text style={styles.description}>
              {data.description}
            </Text>:''}
          </View>

          {/* Complete Button */}
          {data.is_saved?null:<TouchableOpacity style={styles.completeButton} onPress={onMarkComplete}>
            <Text style={styles.completeText}>Mark Completed   ✓</Text>
          </TouchableOpacity>}

        </View>
      </View>
    </Modal>
  );
};

export default WorkoutModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#000000cc',
    justifyContent: 'center',
    padding: moderateScale(20),
  },
  modalContent: {
    backgroundColor: 'black',
    borderRadius: moderateScale(20),
    overflow: 'hidden',
    
    paddingBottom: moderateScale(20),
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: moderateScale(15),
  },
  imageContainer: {
    // position: 'relative',

    height: moderateScale(200),
    marginHorizontal: moderateScale(20),
    marginTop:moderateScale(20),
    // backgroundColor: '#222',
    borderRadius:moderateScale(20)
  },
  image: {
    borderRadius:moderateScale(20),
    width: '100%',
    height: '100%',
  },
  playButton: {
    position: 'absolute',
    top: '40%',
    left: '42%',
  },
  details: {
    paddingHorizontal: moderateScale(20),
    paddingTop: moderateScale(10),
  },
  category: {
    fontFamily:'Montserrat-Regular',
    color: '#F82B28',
    fontSize: moderateScale(14),
    marginBottom: moderateScale(4),
  },
  title: {
    fontFamily:'Montserrat-Medium',
    fontSize: moderateScale(20),
    // fontWeight: 'bold',
    color: 'white',
  },
  meta: {
    fontFamily:'PlusJakartaSans-Light',
    color: '#aaa',
    fontSize: moderateScale(14),
    marginVertical: moderateScale(6),
  },
  description: {
    color: '#fff',
    fontFamily:'PlusJakartaSans-Light',
    fontSize: moderateScale(14),
    marginTop: moderateScale(10),
    lineHeight: moderateScale(20),
  },
  completeButton: {
    marginTop: moderateScale(20),
    marginHorizontal: moderateScale(20),
    backgroundColor: '#00C853',
    paddingVertical: moderateScale(12),
    width:'60%',
    borderRadius: moderateScale(30),
    alignItems: 'center',
  },
  completeText: {
    color: 'white',
    fontFamily:'PlusJakartaSans-Regular',
    fontSize:moderateScale(14)
    // fontWeight: 'bold',
  },
});
