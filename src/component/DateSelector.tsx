import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image } from 'react-native';
import moment from 'moment'; // Install this: npm i moment
import { moderateScale } from './Metrics';

export default function DateSelector() {
  const [dates, setDates] = useState([]);
  const [selected, setSelected] = useState(moment().format('YYYY-MM-DD'));

  useEffect(() => {
    const temp = [];
    for (let i = -4; i <= 0; i++) {
      const date = moment().add(i, 'days');
      temp.push({
        label: i === 0 ? `May ${date.format('D')}` : date.format('D'),
        full: date.format('YYYY-MM-DD'),
        showMonth: i === 0,
      });
    }
    setDates(temp);
  }, []);

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.container}>
        <View style={{backgroundColor:'#00000040',padding:moderateScale(14),alignSelf:'center',position:'absolute',alignItems:'center',justifyContent:'center',borderRadius:moderateScale(20)}}>
                <Image source={require('../../assets/image/calendar-03.png')} style={{width:moderateScale(22)}} />
        </View>
      {dates.map((item, index) => {
        const isActive = selected === item.full;

        return (
          <TouchableOpacity
            key={index}
            style={[styles.dateBox, isActive && styles.activeDateBox]}
            onPress={() => setSelected(item.full)}
          >
            <Text style={[styles.dateText, isActive && styles.activeDateText,{opacity:index/5}]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: moderateScale(16),
    paddingHorizontal: moderateScale(12),
  },
  dateBox: {
    paddingVertical: moderateScale(8),
    paddingHorizontal: moderateScale(16),
    borderRadius: moderateScale(12),
    // backgroundColor: '#2C1C1B',
    marginRight: moderateScale(10),
  },
  activeDateBox: {
    backgroundColor: '#FF6D03',
  },
  dateText: {
    color: '#fff',
    fontFamily:'Montserrat-Medium',
    fontSize: moderateScale(16),
  },
  activeDateText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
