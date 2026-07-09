import React, { useRef, useEffect, useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

const OtpInput = ({ code, setCode, digits = 4,onComplete  }) => {
  const inputRefs = useRef([]);
  const [focusedIndex, setFocusedIndex] = useState(0);

  useEffect(() => {
    inputRefs.current[focusedIndex]?.focus();
  }, [focusedIndex]);

  const handleChange = (text, index) => {
    const chars = text.replace(/[^0-9]/g, ''); // Only digits
    const newCode = code.split('');
    newCode[index] = chars[0] || '';
    setCode(newCode.join(''));

    if (chars && index < digits - 1) {
      setFocusedIndex(index + 1);
    }
  };
  useEffect(() => {
    if (code.length === digits && onComplete) {
    // console.log(code)
      onComplete(code);
    }
    // console.log(code,'asd')

  }, [code]);

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      setFocusedIndex(index - 1);
    }
  };

  return (
    <View style={styles.container}>
      {[...Array(digits)].map((_, index) => (
        <TextInput
          key={index}
          ref={(ref) => (inputRefs.current[index] = ref)}
          value={code[index] || ''}
          onChangeText={(text) => handleChange(text, index)}
          onFocus={() => setFocusedIndex(index)}
          onKeyPress={(e) => handleKeyPress(e, index)}
          keyboardType="number-pad"
          maxLength={1}
          placeholder="•"
          placeholderTextColor="#aaa"
          style={[
            styles.input,
            code[index] ? styles.filledInput : null,
            index === focusedIndex ? styles.focusedInput : null,
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginVertical: 20,
  },
  input: {
    width: 55,
    height: 55,
    borderRadius: 10,
    backgroundColor: '#fff',
    fontFamily:"PlusJakartaSans-Bold",
    color: '#FF6D03',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginHorizontal: 6,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  filledInput: {
    backgroundColor: '#ffe0b2',
  },
  focusedInput: {
    borderColor: '#ff6d00',
    borderWidth: 2,
    backgroundColor: '#fffaf0',
  },
});

export default OtpInput;
