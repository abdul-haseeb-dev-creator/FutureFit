import React from 'react';
import { View, TextInput, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { moderateScale } from './Metrics';
import  Ionicons  from  'react-native-vector-icons/Ionicons'

const CustomTextInput = ({ placeholder, secureTextEntry, value, onChangeText, showToggle, onToggleSecure }) => {
  return (
    <View style={styles.inputContainer}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#aaa"
        secureTextEntry={secureTextEntry}
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
      />
      {showToggle && (
        <TouchableOpacity onPress={onToggleSecure} style={styles.icon}>
          <Ionicons name={secureTextEntry ? 'eye-off' : 'eye'} size={20} color="#aaa" />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    width: '100%',
    fontFamily:'PlusJakartaSans-Regular',
    height: 50,
    backgroundColor: 'transparent',
    borderColor: '#444',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 16,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    color: '#fff',
    fontFamily:'PlusJakartaSans-Regular',
    fontSize: moderateScale(14),
  },
  icon: {
    paddingLeft: 8,
  },
});

export default CustomTextInput;
