import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import Svg, { Rect, Defs, LinearGradient, Stop, Path } from 'react-native-svg';
import { moderateScale } from './Metrics';

const chartData = [
  { day: 'Tue', date: 20, steps: 593 },
  { day: 'Wed', date: 21, steps: 685 },
  { day: 'Thu', date: 22, steps: 536 },
  { day: 'Fri', date: 23, steps: 760 },
  { day: 'Sat', date: 24, steps: 815 },
  { day: 'Sun', date: 25, steps: 862 },
  { day: 'Mon', date: 26, steps: 368 },
];

const maxSteps = Math.max(...chartData.map(item => item.steps));
const maxChartHeight = 100;

export default function StepsChart() {
  return (
    <View style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity style={styles.activeTab}>
          <Icon name="shoe-prints" size={16} color="#F82B28" />
          <Text style={styles.activeTabText}>Steps</Text>
        </TouchableOpacity>
        <View style={styles.inactiveTab}><Icon name="fire" color="#aaa" size={16} /></View>
        <View style={styles.inactiveTab}><Icon name="stopwatch" color="#aaa" size={16} /></View>
        <View style={styles.inactiveTab}><Icon name="heart" color="#aaa" size={16} /></View>
      </View>

      {/* Steps Count */}
      <View style={styles.topRow}>
        <Text style={styles.stepsText}>
          <Text style={styles.stepsNumber}>4,596</Text> Steps
        </Text>
        <TouchableOpacity style={styles.dropdown}>
          <Text style={styles.dropdownText}>This Week ▾</Text>
        </TouchableOpacity>
      </View>

      {/* Bar Chart */}
      <View style={styles.chart}>
        {chartData.map((item, index) => {
          const heightPercent = (item.steps / maxSteps) * maxChartHeight;
           const barHeight = (item.steps / maxSteps) * 100; // actual pixel height for 120 container
           const topOffset = 120 - barHeight;
          return (
            <View style={styles.barItem} key={index}>
  <View style={{ position: 'relative' }}>
    <Svg height="120" width="30">
      <Defs>
        <LinearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#121212" stopOpacity="1" />
          <Stop offset="1" stopColor="#121212" stopOpacity="1" />
        </LinearGradient>
        <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#FF6D03" stopOpacity="1" />
          <Stop offset="1" stopColor="rgba(248,43,40,0.2)" stopOpacity="1" />
        </LinearGradient>
      </Defs>

      {/* Background Bar */}
      <Path
        d={`
          M0,${120 - maxChartHeight + 10}
          a10,10 0 0 1 10,-10
          h10
          a10,10 0 0 1 10,10
          v${Math.max(maxChartHeight - 10, 0)}
          h-30
          Z
        `}
        fill="url(#bgGrad)"
      />

      {/* Orange Foreground Bar */}
      <Path
        d={`
          M0,${120 - heightPercent + 10}
          a10,10 0 0 1 10,-10
          h10
          a10,10 0 0 1 10,10
          v${Math.max(heightPercent - 10, 0)}
          h-30
          Z
        `}
        fill="url(#grad)"
      />
    </Svg>

    {/* Step Count inside bar */}
    <Text
      style={[
        styles.barValueInside,
        {
          bottom: ( heightPercent+40 ) - (Math.max(maxChartHeight, 0)) / 2 - 8,
        },
      ]}
    >
      {item.steps}
    </Text>
  </View>

  {/* Bottom labels */}
  <Text style={styles.barDate}>{item.date}</Text>
  <Text style={styles.barDay}>{item.day}</Text>
</View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.8)',
    borderRadius: 20,
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  barValueInside: {
  position: 'absolute',
  width: moderateScale(30),
  textAlign: 'center',
  fontSize: moderateScale(10),
    fontFamily:'PlusJakartaSans-Regular',
    color: '#000',
  zIndex: 2,
},
  activeTab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111',
    borderWidth: 1,
    borderColor: '#F82B28',
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(8),
    marginRight: moderateScale(10),
  },
  activeTabText: {
    color: '#F82B28',
    fontFamily:'Montserrat-Medium',
    fontSize:moderateScale(16),
    marginLeft: moderateScale(6),
    fontWeight: '500',
  },
  inactiveTab: {
    backgroundColor: '#111',
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(8),
    marginRight: moderateScale(10),
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stepsText: {
    color: '#fff',
    fontSize: moderateScale(12),
    fontFamily:'PlusJakartaSans-Regular',
  },
  stepsNumber: {
    fontSize: moderateScale(28),
    // fontWeight: 'bold',
    fontFamily:'PlusJakartaSans-SemiBold',
  },
  dropdownText: {
    color: '#fff',
    fontSize: moderateScale(15),
    fontFamily:'PlusJakartaSans-Regular',
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
  },
  barItem: {
    alignItems: 'center',
  },
  barValue: {
    position: 'absolute',
    top: 5,
    fontSize: moderateScale(12),
    fontFamily:'PlusJakartaSans-Regular',
    color: '#000',
    fontWeight: '600',
  },
  barDate: {
    color: '#fff',
    fontFamily:'PlusJakartaSans-Light',
    fontSize: moderateScale(12),
    marginTop: 5,
  },
  barDay: {
    fontFamily:'PlusJakartaSans-Light',
    fontSize: moderateScale(12),
  },
});
