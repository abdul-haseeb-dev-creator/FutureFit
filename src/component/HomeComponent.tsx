// HomeComponents.js
import React from 'react';
import { View, Text, Image, StyleSheet, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { moderateScale } from './Metrics';
const{width}=Dimensions.get('screen')
const TodayProgress = ({ data }) => (
  <View style={styles.sectionContainer}>
    <Text style={styles.sectionTitle}>Today's Progress</Text>
    <View style={styles.progressRow}>
      {data.map((item, index) => (
        <View
          key={index}
          style={[styles.progressCard, item.highlight && styles.highlightCard]}
        >
          <Icon name={item.icon} size={24} color="#fff" />
          <Text style={styles.progressLabel}>{item.label}</Text>
          <Text style={styles.progressValue}>{item.value}</Text>
        </View>
      ))}
    </View>
  </View>
);

const CTBanner = ({ text, image }) => (
  <View style={styles.bannerContainer}>
    <Image source={image} style={styles.bannerImage} />
    <Text style={styles.bannerText}>{text}</Text>
  </View>
);

const RecommendedTile = ({ item }) => (
  <View style={styles.tileCard}>
    <Image source={item.image} style={styles.tileImage} />
    <View style={styles.tileInfo}>
      <View style={styles.tag}><Text style={styles.tagText}>{item.tag}</Text></View>
      <Text style={styles.tileTitle}>{item.title}</Text>
      <Text style={styles.tileMeta}>{item.meta}</Text>
    </View>
    <TouchableOpacity style={styles.startButton}>
      <Text style={styles.startText}>{item.status}</Text>
      <Icon name="arrow-forward" size={14} color="#fff" />
    </TouchableOpacity>
  </View>
);

const PodcastTile = ({ item }) => (
  <View style={styles.tileCard}>
    <Image source={item.image} style={styles.tileImage} />
    <View style={styles.tileInfo}>
      <View style={styles.tag}><Text style={styles.tagText}>Podcast</Text></View>
      <Text style={styles.tileTitle}>{item.title}</Text>
      <Text style={styles.tileMeta}>{`${item.duration} | ${item.category}`}</Text>
      <Text style={styles.listenNow}>Listen Now ▶</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: moderateScale(24),
    // paddingHorizontal: moderateScale,
    width:'90%'
  },
  sectionTitle: {
      fontFamily:'Montserrat-Medium',
    color:'#fff',
    alignSelf:'flex-start',
    textAlign:'left',
    fontSize:moderateScale(24)
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop:moderateScale(20),
    gap:10
  },
  progressCard: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: moderateScale(15),
    borderRadius: 12,
    // width: '32%',
    flex:1
    // alignItems: 'center',
  },
  highlightCard: {
    backgroundColor: '#FF6D03',
  },
  progressValue: {
    fontSize: moderateScale(18),
    fontFamily:'Montserrat-Medium',
    // fontWeight: 'bold',
    color: '#fff',
    // marginVertical: 6,
  },
  progressLabel: {
    color: '#fff',
    fontFamily:'Montserrat-Regular',
    fontSize: moderateScale(14),
    marginTop:moderateScale(16)
  },
  bannerContainer: {
    // margin: 16,
    // position: 'relative',
    paddingTop:moderateScale(15)
  },
  bannerImage: {
    // width: '100%',
    borderRadius: 16,
    width:width*0.9,

    height: (width*0.9)/1.68,
  },
  bannerText: {
    position: 'absolute',
    bottom: moderateScale(20),
    left: moderateScale(20),
    color: '#fff',
    fontFamily:'Montserrat-Medium',
    fontSize: moderateScale(18),
    // fontWeight: '600',
  },
  tileCard: {
    backgroundColor: '#111',
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 16,
    width: 220,
  },
  tileImage: {
    width: '100%',
    height: 120,
  },
  tileInfo: {
    padding: 12,
  },
  tag: {
    backgroundColor: '#333',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 4,
  },
  tagText: {
    fontSize: 12,
    color: '#fff',
  },
  tileTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  tileMeta: {
    fontSize: 12,
    color: '#bbb',
    marginTop: 4,
  },
  startButton: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: '#F44336',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  startText: {
    color: '#fff',
    fontSize: 12,
    marginRight: 4,
  },
  listenNow: {
    marginTop: 8,
    color: '#F98226',
    fontSize: 13,
    fontWeight: '500',
  },
});

export { TodayProgress, RecommendedTile, PodcastTile, CTBanner };
