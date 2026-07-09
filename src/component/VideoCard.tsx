import React, { useEffect, useState } from 'react';
import { View, Text, ImageBackground, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { moderateScale } from './Metrics';

const VideoCard = ({ image, category, title, author, onPress,is_saved,onsaved }) => {
  // useEffect(()=>{
  //   // alert(is_saved)
  // },[is_saved])
  const [saved,setSaved]=useState(0)

  useEffect(()=>{
    setSaved(is_saved)
  },[])
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <ImageBackground source={image} style={styles.image} imageStyle={styles.imageRadius}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{category}</Text>
        </View>

        <TouchableOpacity style={styles.playButton}>
          <Icon name="play" size={26} color="#fff" />
        </TouchableOpacity>
      </ImageBackground>
    <View style={styles.infoContainer}>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.author}>By: {author}</Text>
      </View>

      <TouchableOpacity style={styles.bookmark} onPress={()=>{onsaved() ;setSaved(saved?0:1)}}>
        {saved==0?<Icon name="bookmark-outline" size={24} color="#fff" />:<Icon name="bookmark" size={24} color="#fff" />}
      </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(0,0,0,0.8)',
    borderRadius: moderateScale(20),
    padding:moderateScale(10),
    overflow: 'hidden',
    // marginBottom: 20,
    position: 'relative',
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
  author: {
        fontFamily:'PlusJakartaSans-Light',
    color: 'rgba(255,255,255,0.5)',
    fontSize: moderateScale(14),
    marginTop: moderateScale(10),
  },
  bookmark: {
    // position: 'absolute',
    // right: moderateScale(15),
    // bottom: moderateScale(20),
  },
});

export default VideoCard;
