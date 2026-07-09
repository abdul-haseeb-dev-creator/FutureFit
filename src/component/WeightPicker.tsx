import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { moderateScale } from './Metrics';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = 80;

const WeightPicker = ({ min = 30, max = 300, onValueChange }) => {
  const flatListRef = useRef();
//   const middleIndex = Math.floor((max - min) / 2);
const data = Array.from({ length: max - min + 1 }, (_, i) => min + i);
const middleIndex = Math.floor(data.length / 6);
  const [selected, setSelected] = useState(data[middleIndex]);
 const [hasScrolled, setHasScrolled] = useState(false); // to prevent repeat scrolls

  useEffect(() => {
    // if (hasScrolled || !flatListRef.current) return;

    // Delay ensures FlatList is fully rendered
    setTimeout(() => {
      flatListRef.current.scrollToIndex({
        index: middleIndex,
        animated: false,
      });
      setSelected(data[middleIndex]);
      onValueChange?.(data[middleIndex]);
      setHasScrolled(true);
    }, 200);
  }, [min,max]);

  useEffect(() => {
  const timeout = setTimeout(() => {
    flatListRef.current?.scrollToIndex({
      index: middleIndex,
      animated: false,
    });
    onValueChange?.(data[middleIndex]);
  }, 200);

  return () => clearTimeout(timeout);
}, []);

  const onScrollEnd = (e) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / ITEM_WIDTH);
    const value = data[index];
    setSelected(value);
    onValueChange?.(value);
  };
  const handleLayout = () => {
  flatListRef.current?.scrollToIndex({
    index: middleIndex,
    animated: false,
  });
  setSelected(data[middleIndex]); // update state
  onValueChange?.(data[middleIndex]);
};

  return (
    <View style={styles.container}>
      <FlatList
  ref={flatListRef}
  horizontal
  showsHorizontalScrollIndicator={false}
  data={data}
  onLayout={handleLayout}
  contentContainerStyle={{
    paddingHorizontal: (width - ITEM_WIDTH) / 2,
  }}
  snapToInterval={ITEM_WIDTH}
  decelerationRate="fast"
  keyExtractor={(item) => item.toString()}
   initialScrollIndex={middleIndex}
  getItemLayout={(_, index) => ({
    length: ITEM_WIDTH,
    offset: ITEM_WIDTH * index,
    index,
  })}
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

      <View style={styles.ticksContainer}>
        {Array.from({ length: 21 }, (_, i) => (
          <View
            key={i}
            style={[
              styles.tick,
              i === 10 && styles.activeTick,
            ]}
          />
        ))}
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    height: moderateScale(120),
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemContainer: {
    width: moderateScale(ITEM_WIDTH),
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    // height: 50,
    marginBottom:moderateScale(20),
    paddingVertical:moderateScale(12),
    paddingHorizontal:moderateScale(18),
    // width: 50,
    borderRadius: moderateScale(30),
    borderWidth: 1,
    borderColor: '#555',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedCircle: {
    borderColor: 'orange',
    backgroundColor: 'rgba(255, 100, 50, 0.1)',
    borderWidth: 2,
  },
  itemText: {
    color: '#777',
    fontFamily:'PlusJakartaSans-Light',
    fontSize: moderateScale(16),
  },
  selectedText: {
    color: '#fff',
    fontFamily:'PlusJakartaSans-Light',
    fontSize: moderateScale(20),
  },
  ticksContainer: {
    flexDirection: 'row',
    position: 'absolute',
    alignItems:'center',
    bottom: moderateScale(10),
    width: width,
    justifyContent: 'center',
  },
  tick: {
    height: moderateScale(10),
    width: moderateScale(1),
    backgroundColor: '#FFFFFF',
    marginHorizontal: 6,
  },
  activeTick: {
    height: moderateScale(20),
    backgroundColor: '#F82B28',
  },
});

export default WeightPicker;
