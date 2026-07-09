import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { moderateScale } from './Metrics';
import HomeSvg from './HomeSvg';
import WorkoutSvg from './WorkoutSvg';
import PodcastSvg from './PodcastSvg';
import AnalyticsSvg from './AnalyticsSvg';
import AccountSvg from './AccountSvg';

const { width } = Dimensions.get('window');
const TAB_WIDTH = width*0.90 / 5;

const TABS = [
  { key: 'Home', icon:(key)=> <HomeSvg width={moderateScale(28)} height={moderateScale(28)} active={key} /> },
  { key: 'Workout', icon:(key)=> <WorkoutSvg width={moderateScale(28)} height={moderateScale(28)} active={key} />  },
  { key: 'Cast', icon:(key)=> <PodcastSvg width={moderateScale(28)} height={moderateScale(28)} active={key}  /> },
  { key: 'Analytics', icon:(key)=> <AnalyticsSvg width={moderateScale(28)} height={moderateScale(28)} active={key}  /> },
  { key: 'Profile', icon:(key)=> <AccountSvg width={moderateScale(28)} height={moderateScale(28)} active={key}  /> },
];

export default function CustomTabBar({ onTabChange,currentRounte }) {
  const [activeIndex, setActiveIndex] = useState(currentRounte);
  const translateX = useRef(new Animated.Value(0)).current;

  useEffect(()=>{
    const selectedIndex = TABS.findIndex(tab => tab.key === currentRounte);
    Animated.timing(translateX, {
      toValue: selectedIndex * TAB_WIDTH,
      duration: 200,
      useNativeDriver: true,
    }).start();
  },[])
  const handlePress = (index,key) => {
    setActiveIndex(key);
    Animated.timing(translateX, {
      toValue: index * TAB_WIDTH,
      duration: 200,
      useNativeDriver: true,
    }).start();
    onTabChange?.(TABS[index].key);
  };

  return (
    <View style={styles.container}>
        <View style={{width:width*0.90,flexDirection:'row',alignItems:'center'}}>
      <Animated.View
        style={[
          styles.indicator,
          {
            transform: [{ translateX }],
          },
        ]}
      />
      {TABS.map((tab, index) => {
        const isActive = tab.key == activeIndex;
        return (
          <TouchableOpacity
            key={tab.key}
            onPress={() => handlePress(index,tab.key)}
            style={styles.tabButton}
          >
            {tab.icon(isActive)}
          </TouchableOpacity>
        );
      })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: moderateScale(70),
    backgroundColor: 'rgba(0,0,0,0.80)',
    alignItems: 'center',
    justifyContent:'center',
    position: 'absolute',
    width:width*0.95,
    bottom:moderateScale(10),
    borderRadius:moderateScale(15)
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    // justifyContent: 'center',
  },
  indicator: {
    position: 'absolute',
    // bottom: 10,
    width: TAB_WIDTH,
    height: moderateScale(50),
    backgroundColor: '#f60',
    borderRadius: moderateScale(16),
    zIndex: -1,
  },
});
