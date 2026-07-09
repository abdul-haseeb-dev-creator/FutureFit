import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { moderateScale } from './Metrics';

const { height } = Dimensions.get('window');
const ITEM_HEIGHT = 80;

const VerticalHeightPicker = ({ min = 30, max = 150, onValueChange }) => {
  const flatListRef = useRef();
  const data = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  const middleIndex = Math.floor(data.length / 2);

  const [selected, setSelected] = useState(data[middleIndex]);
  const [hasScrolled, setHasScrolled] = useState(false);

  // useEffect(() => {
  //   if (hasScrolled || !flatListRef.current) return;

  //   setTimeout(() => {
  //     flatListRef.current.scrollToIndex({
  //       index: middleIndex,
  //       animated: false,
  //     });
  //     setSelected(data[middleIndex]);
  //     onValueChange?.(data[middleIndex]);
  //     setHasScrolled(true);
  //   }, 200);
  // }, [hasScrolled,min , max]);

  

  // const onScrollEnd = (e) => {
  //   const index = Math.round(e.nativeEvent.contentOffset.y / ITEM_HEIGHT);
  //   const value = data[index];
  //   setSelected(value);
  //   onValueChange?.(value);
  // };

   // Auto-scroll to middle on min/max change
  useEffect(() => {
    if (!flatListRef.current) return;

    flatListRef.current.scrollToIndex({
      index: middleIndex,
      animated: false,
    });

    const newValue = data[middleIndex];
    setSelected(newValue);
    onValueChange?.(newValue);
  }, [min, max]);

  const onScrollEnd = (e) => {
    const index = Math.round(e.nativeEvent.contentOffset.y / ITEM_HEIGHT);
    const value = data[index];
    setSelected(value);
    onValueChange?.(value);
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={data}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.toString()}
        contentContainerStyle={{
          paddingVertical: (height * 0.2) - ITEM_HEIGHT / 2, // Centers selected item
        }}
        getItemLayout={(_, index) => ({
          length: ITEM_HEIGHT,
          offset: ITEM_HEIGHT * index,
          index,
        })}
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
        renderItem={({ item }) => {
          const isSelected = item === selected;
          return (
            <View style={styles.itemContainer}>
              <View style={[styles.circle, isSelected && styles.selectedCircle]}>
                <Text style={[styles.itemText, isSelected && styles.selectedText]}>
                  {item}
                </Text>
              </View>
            </View>
          );
        }}
        onMomentumScrollEnd={onScrollEnd}
      />

      {/* Ticks aligned right side */}
      <View style={styles.ticksContainer}>
        {Array.from({ length: 11 }, (_, i) => (
          <View
            key={i}
            style={[
              styles.tick,
              i === 5 && styles.activeTick,
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: height * 0.3,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemContainer: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(18),
    borderRadius: moderateScale(30),
    borderWidth: 1,
    borderColor: '#555',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: moderateScale(20),
  },
  selectedCircle: {
    borderColor: 'orange',
    backgroundColor: 'rgba(255, 100, 50, 0.2)',
    borderWidth: 2,
  },
  itemText: {
    color: '#777',
    fontFamily: 'PlusJakartaSans-Light',
    fontSize: moderateScale(16),
  },
  selectedText: {
    color: '#fff',
    fontSize: moderateScale(20),
    fontFamily: 'PlusJakartaSans-Light',
  },
  ticksContainer: {
    position: 'absolute',
    top:40,
    right: moderateScale(80),
    alignItems:'flex-end'
    // top: height * 0.3 - ITEM_HEIGHT * 0.5 - moderateScale(10),
  },
  tick: {
    height: moderateScale(1),
    width: moderateScale(10),
    backgroundColor: '#FFFFFF',
    marginVertical: 8,
  },
  activeTick: {
    width: moderateScale(20),
    backgroundColor: '#F82B28',
  },
});

export default VerticalHeightPicker;
