import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { moderateScale } from './Metrics';

const GenderSelector = ({ onSelect, defaultGender = 'Male' }) => {
  const [selectedGender, setSelectedGender] = useState(defaultGender);

  const handleSelect = (gender) => {
    setSelectedGender(gender);
    if (onSelect) onSelect(gender);
  };

  return (
    <LinearGradient
      colors={['#FF6D00', '#FF0000']}
      style={styles.gradientBorder}
    >
      <View style={styles.container}>
        {/* Male */}
        <TouchableOpacity
          style={[
            styles.genderButton,
            selectedGender === 'Male' ? styles.selected : styles.unselected,
          ]}
          onPress={() => handleSelect('Male')}
        >
          <Icon
            name="mars"
            size={26}
            color={selectedGender === 'Male' ? '#fff' : '#fff'}
          />
          <Text
            style={[
              styles.label,
              selectedGender === 'Male' ? styles.activeText : styles.inactiveText,
            ]}
          >
            MALE
          </Text>
        </TouchableOpacity>

        {/* Female */}
        <TouchableOpacity
          style={[
            styles.genderButton,
            selectedGender === 'Female' ? styles.selected : styles.unselected,
          ]}
          onPress={() => handleSelect('Female')}
        >
          <Icon
            name="venus"
            size={26}
            color={selectedGender === 'Female' ? '#fff' : '#fff'}
          />
          <Text
            style={[
              styles.label,
              selectedGender === 'Female' ? styles.activeText : styles.inactiveText,
            ]}
          >
            FEMALE
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientBorder: {
    width: moderateScale(150),
    height: moderateScale(280),
    borderRadius: moderateScale(75),
    padding: moderateScale(2),
  },
  container: {
    flex: 1,
    backgroundColor: 'black',
    borderRadius: moderateScale(75),
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: moderateScale(20),
  },
  genderButton: {
    width: moderateScale(100),
    height: moderateScale(100),
    borderRadius: moderateScale(50),
    justifyContent: 'center',
    alignItems: 'center',
  },
  selected: {
    borderColor: 'rgba(0,0,0,0.3)',
    backgroundColor: '#F82B28',
  },
  unselected: {
    borderWidth: 1,
    borderColor: '#FF6D00',
    backgroundColor: 'black',
  },
  label: {
    marginTop: 8,
    fontSize: moderateScale(10),
    fontFamily:'PlusJakartaSans-Light'
    // fontWeight: '600',
  },
  activeText: {
    color: '#fff',
  },
  inactiveText: {
    color: '#fff',
  },
});

export default GenderSelector;
