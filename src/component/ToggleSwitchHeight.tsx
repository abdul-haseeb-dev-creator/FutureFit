import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { moderateScale } from './Metrics';

const ToggleSwitchHeight = ({ onToggle }) => {
  const [selected, setSelected] = useState('CM');

  const handleToggle = (value) => {
    setSelected(value);
    onToggle?.(value);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={{ flex: 1 }} onPress={() => handleToggle('CM')}>
        {selected === 'CM' ? (
          <LinearGradient
            colors={['#FF6A00', '#D80027']}
            style={[styles.button, styles.leftRadius]}
          >
            <Text style={styles.activeText}>CM</Text>
          </LinearGradient>
        ) : (
          <View style={[styles.button, styles.leftRadius,{borderColor: '#fff',borderWidth:1,borderRightWidth:1}]}>
            <Text style={styles.inactiveText}>CM</Text>
          </View>
        )}
      </TouchableOpacity>

      <TouchableOpacity style={{ flex: 1 }} onPress={() => handleToggle('Feet')}>
        {selected === 'Feet' ? (
          <LinearGradient
            colors={['#FF6D03', '#E10705']}
            style={[styles.button]}
          >
            <Text style={styles.activeText}>Feet</Text>
          </LinearGradient>
        ) : (
          <View style={[styles.button,{borderColor: '#fff',borderWidth:1}]}>
            <Text style={styles.inactiveText}>Feet</Text>
          </View>
        )}
      </TouchableOpacity>

      <TouchableOpacity style={{ flex: 1 }} onPress={() => handleToggle('Inches')}>
        {selected === 'Inches' ? (
          <LinearGradient
            colors={['#FF6D03', '#E10705']}
            style={[styles.button, styles.rightRadius]}
          >
            <Text style={styles.activeText}>Inches</Text>
          </LinearGradient>
        ) : (
          <View style={[styles.button, styles.rightRadius,{borderColor: '#fff',borderWidth:1,borderLeftWidth:1}]}>
            <Text style={styles.inactiveText}>Inches</Text>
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

export default ToggleSwitchHeight;
