import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
  Platform,
} from 'react-native';
import { horizontalScale, moderateScale } from '../../component/Metrics';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');



export default function OnboardingSlider({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef();
  const slides = [
    {
      key: '1',
      title:  <Text style={styles.title}>Your <Text style={styles.highlight}>Fitness{'\n'}Journey </Text>Starts{'\n'}Here</Text>,
      subtitle: 'Set goals and build a stronger,\n healthier you today.',
      image: require('../../../assets/image/onboarding-bg-1.jpg'),
    },
    {
      key: '2',
      title:  <Text style={styles.title}>Train Smart{'\n'}with <Text style={styles.highlight}>Guided Workouts </Text></Text>,
      subtitle: 'Follow expert-led videos designed\nfor every fitness level.',
      image: require('../../../assets/image/onboarding-bg-2.jpg'),
    },
    {
      key: '3',
      title:  <Text style={styles.title}>Eat Well.{'\n'}<Text style={styles.highlight}>Learn Better. </Text></Text>,
      subtitle: 'Get nutrition tips and podcasts from\nreal health experts.',
      image: require('../../../assets/image/onboarding-bg-3.jpg'),
    },
  ];
  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current.scrollToIndex({ index: currentIndex + 1 });
    } else {
      navigation.replace('SignInScreen'); // or 'Login'
    }
  };

  const renderItem = ({ item }) => (
    <ImageBackground source={item.image} style={styles.slide} resizeMode="cover">
        <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.logoContainer}>
        <Image source={require('../../../assets/image/logo.png')} style={styles.logo} />
        {/* <Text style={styles.logoText}>FUTURE FIT</Text> */}
      </View>
      <View style={styles.textContainer}>
          {item.title}
        <Text style={styles.subtitle}>{item.subtitle}</Text>
        <View style={{width:'100%',alignItems:"flex-end"}}>
            <TouchableOpacity style={styles.button} onPress={handleNext}>
            <Text style={styles.buttonText}>
                {currentIndex === slides.length - 1 ? 'Next' : 'Next'}
            </Text>
            </TouchableOpacity>
        </View>
      </View>
      </SafeAreaView>
    </ImageBackground>
  );

  return (
    <View style={styles.container}>
             
        
      <FlatList
        data={slides}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.key}
        onScroll={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
        ref={flatListRef}
      />
      <StatusBar
            translucent
            backgroundColor={'transparent'}
            barStyle={'light-content'}
            // showHideTransition={'slide'}
            // animated
            hidden={false}
          />   
      <View style={styles.dotsContainer}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, currentIndex === index && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: 'transparent', 
    },
    safeArea: {
        // flex: 1,
        // justifyContent: 'space-between',
        // paddingHorizontal: width * 0.07,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
      },
    slide: {
        flex: 1,
      width:width,
    //   height:height,
    //   right:0,
    //   alignSelf:'flex-end',
      justifyContent: 'flex-end',
    },
    logoContainer: {
        paddingHorizontal: width * 0.07,
    //   position: 'absolute',
    //   top: height * 0.08,
    //   left: width * 0.07,
    //   flexDirection: 'row',
    //   alignItems: 'center',
    },
    logo: {
      width: moderateScale(185),
      height: moderateScale(40),
      marginRight: 8,
    },
    logoText: {
      color: '#fff',
      fontSize: 18,
      fontWeight: 'bold',
    },
    textContainer: {
      paddingHorizontal: width * 0.07,
      marginTop: moderateScale(70),
      marginBottom: moderateScale(50),
    },
    title: {
      fontSize: moderateScale(36),
      color: '#fff',
      fontWeight: 'bold',
      fontFamily:'Montserrat-SemiBold',
      lineHeight: moderateScale(38),
    },
    highlight: {
      color: '#FF6D03',
    },
    subtitle: {
      color: '#FFFFFF',
      lineHeight:moderateScale(26),
      marginTop: horizontalScale(26),
      marginBottom: horizontalScale(35),
      fontSize: moderateScale(14),
    },
    button: {
      marginTop: 24,
      backgroundColor: '#ff3d00',
      paddingVertical: 12,
      borderRadius: 24,
      width:"50%",
      alignItems: 'center',
    },
    buttonText: {
      color: '#fff',
      fontWeight: 'bold',
      fontSize: 16,
    },
    dotsContainer: {
      position: 'absolute',
      bottom: moderateScale(70),
      flexDirection: 'row',
      paddingHorizontal: width * 0.07,
    //   alignSelf: 'center',
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: '#888',
      marginHorizontal: 4,
    },
    activeDot: {
      width: 16,
      backgroundColor: '#ff6a00',
    },
  });