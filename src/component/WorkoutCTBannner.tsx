import { Dimensions, Image, StyleSheet, Text, View } from "react-native";
import { moderateScale } from "./Metrics";
const{width}=Dimensions.get('screen')

export const WorkoutCTBannner = ({ text, image }) => (
  <View style={styles.bannerContainer}>
    <Image source={image} style={styles.bannerImage} />
    <View style={styles.bannerSubContainer}>
        <Text style={styles.bannerText}>Welcome Back</Text>
        <Text style={styles.bannerTextSub}>{text}</Text>
    </View>
  </View>
);


const styles = StyleSheet.create({
    bannerContainer: {
    // margin: 16,
    // position: 'relative',
    paddingTop:moderateScale(15)
  },
  bannerImage: {
    // width: '100%',
    borderRadius: 16,
    width:width*0.9,

    height: (width*0.9)/3.62,
  },
  bannerSubContainer:{
    position: 'absolute',
    bottom: moderateScale(20),
    left: moderateScale(20),
  },

  bannerText: {
    
    color: '#F82B28',
    fontFamily:'Montserrat-Medium',
    fontSize: moderateScale(12),
    // fontWeight: '600',
  },
  bannerTextSub: {
    
    color: '#fff',
    fontFamily:'Montserrat-SemiBold',
    fontSize: moderateScale(18),
    // fontWeight: '600',
  },
})