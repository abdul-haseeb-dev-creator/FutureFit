import { View, Text, Image, StyleSheet, Dimensions, TouchableOpacity } from 'react-native'
import React from 'react'
import { moderateScale } from './Metrics'
const{width}=Dimensions.get('screen')

export default function WorkoutCat({icon,label, value,onPress}) {
  return (
    <TouchableOpacity
    onPress={onPress}
              style={[styles.progressCard]}
            >
              
              <Image source={icon} style={{width:moderateScale(24),height:moderateScale(24)}} />
              <Text style={styles.progressLabel}>{label}</Text>
              <Text style={styles.progressValue}>{value} Workouts</Text>
            </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    progressCard: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingVertical: moderateScale(15),
    paddingLeft: moderateScale(15),
    paddingRight: moderateScale(16),
    borderRadius: 12,
    minWidth: width*0.32,
    // alignItems: 'center',
  },
  highlightCard: {
    backgroundColor: '#FF6D03',
  },
  progressValue: {
    fontSize: moderateScale(12),
    fontFamily:'PlusJakartaSans-Regular',
    opacity:0.5,
    // fontWeight: 'bold',
    color: '#fff',
    // marginVertical: 6,
  },
  progressLabel: {
    color: '#fff',
    fontSize: moderateScale(16),
    fontFamily:'Montserrat-Regular',
    // fontSize: moderateScale(14),
    marginTop:moderateScale(16)
  },
})