import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { moderateScale } from './Metrics';

const ToggleSwitch = ({ onToggle }) => {
  const [selected, setSelected] = useState('KG');

  const handleToggle = (value) => {
    setSelected(value);
    onToggle?.(value);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={{ flex: 1 }} onPress={() => handleToggle('KG')}>
        {selected === 'KG' ? (
          <LinearGradient
            colors={['#FF6A00', '#D80027']}
            style={[styles.button, styles.leftRadius]}
          >
            <Text style={styles.activeText}>KG</Text>
          </LinearGradient>
        ) : (
          <View style={[styles.button, styles.leftRadius,{borderColor: '#fff',borderWidth:1,borderRightWidth:0}]}>
            <Text style={styles.inactiveText}>KG</Text>
          </View>
        )}
      </TouchableOpacity>

      <TouchableOpacity style={{ flex: 1 }} onPress={() => handleToggle('LB')}>
        {selected === 'LB' ? (
          <LinearGradient
            colors={['#FF6D03', '#E10705']}
            style={[styles.button, styles.rightRadius]}
          >
            <Text style={styles.activeText}>LB</Text>
          </LinearGradient>
        ) : (
          <View style={[styles.button, styles.rightRadius,{borderColor: '#fff',borderWidth:1,borderLeftWidth:0}]}>
            <Text style={styles.inactiveText}>LB</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: 20,
    // borderWidth: 1,
    overflow: 'hidden',
    height: moderateScale(50),
    width: '100%',
  },
  button: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  leftRadius: {
    borderTopLeftRadius: moderateScale(20),
    borderBottomLeftRadius: moderateScale(20),
  },
  rightRadius: {
    borderTopRightRadius: moderateScale(20),
    borderBottomRightRadius: moderateScale(20),
  },
  activeText: {
    color: '#fff',
    fontSize: moderateScale(16),
    fontFamily:'PlusJakartaSans-Medium',
    // fontWeight: '600',
  },
  inactiveText: {
    color: '#fff',
    fontSize: moderateScale(16),
    fontFamily:'PlusJakartaSans-Medium',
    fontWeight: '400',
  },
});

export default ToggleSwitch;
