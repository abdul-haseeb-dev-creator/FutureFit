import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { moderateScale } from './Metrics';

const SearchInput = ({ value, onChangeText, placeholder = 'Search' }) => {
  return (
    <View style={styles.container}>
      <Icon name="search" size={20} color="#FFF" style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#FFF"
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: moderateScale(10),
    paddingHorizontal: moderateScale(15),
    paddingVertical: moderateScale(10),
    width:'100%',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  icon: {
    marginRight: moderateScale(10),
  },
  input: {
    color: '#FFF',
    fontSize: moderateScale(16),
    paddingVertical:moderateScale(9),
    flex: 1,
  },
});

export default SearchInput;
