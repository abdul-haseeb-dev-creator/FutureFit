import React, { useEffect, useState } from 'react';
import { Text, StyleSheet } from 'react-native';
import { moderateScale } from './Metrics';

const CountdownTimer = ({ duration = 120, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (timeLeft === 0) {
      onComplete?.();
      return;
    }
    const interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const seconds = String(timeLeft % 60).padStart(2, '0');

  return <Text style={styles.timer}>{`${minutes}:${seconds}`}</Text>;
};

const styles = StyleSheet.create({
  timer: {
    fontSize: moderateScale(36),
    fontFamily:"Montserrat-SemiBold",
    // fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
});

export default CountdownTimer;
