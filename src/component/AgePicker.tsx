import React, { useState } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
// import { Picker } from '@react-native-picker/picker';
import LinearGradient from 'react-native-linear-gradient';
import { Picker, DatePicker } from 'react-native-wheel-pick';
import { moderateScale } from './Metrics';
const AgePicker = ({ selectedAge, onChange }) => {
  const [age, setAge] = useState(selectedAge || 24);
  const ageList = Array.from({ length: 83 }, (_, i) => (i + 18).toString());

  const handleChange = (value) => {
    setAge(value);
    if (onChange) onChange(value);
  };

  return (
    <LinearGradient
      colors={['#FF6D00', '#FF0000']}
      style={styles.borderWrapper}
    >
      <LinearGradient
      colors={['rgba(255,109,3,0.1)', 'rgba(248,43,40,0.1)']}
       style={styles.pickerContainer}>
        {/* <Picker
          selectedValue={age}
          mode='dropdown'
          onValueChange={handleChange}
          itemStyle={styles.itemStyle}
          style={styles.picker}
          dropdownIconColor="#fff"
        >
          {Array.from({ length: 80 }, (_, i) => {
            const age = i + 10;
            return <Picker.Item key={age} label={age.toString()} value={age} />;
          })}
        </Picker> */}
        <Picker
                // style={{ backgroundColor: 'transparent', width: 300, height: 215 }}
                style={styles.picker}
                selectedValue={age}
                // itemStyle={styles.itemStyle}
                selectTextColor='#ddd'
                pickerStyle={{
                    fontFamily:'PlusJakartaSans-Light',
                    fontSize:moderateScale(200)
                }}
                textColor="#eee"
                selectLineColor='#FFFFFF'
                textSize={moderateScale(20)}
                pickerData={ageList}
                
                onValueChange={handleChange}
                />
      </LinearGradient>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  borderWrapper: {
    width: moderateScale(150),
    height: moderateScale(260),
    borderRadius: moderateScale(75),
    padding: moderateScale(2),
  },
  pickerContainer: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    borderRadius: moderateScale(75),
    justifyContent: 'center',
    overflow: 'hidden',
  },
  picker: {
    backgroundColor:"transparent",
    height: Platform.OS === 'ios' ? moderateScale(260) : moderateScale(200),
    color: '#fff',
  },
  itemStyle: {
    color: '#fff',
    fontSize: moderateScale(24),
  },
});

export default AgePicker;
