import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ImageBackground } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'; // or use any icon lib
import { moderateScale } from './Metrics';

const WorkoutCard = ({title, duration, level, equipment, image, category, total_time, spending_time }) => {
    return (
        <View style={styles.cardContainer} >
            {/* Image with overlay */}
            <View style={{borderRadius:moderateScale(60)}}>
                <ImageBackground
                    source={image} // replace with your image
                    style={styles.image}
                    resizeMode="cover"
                >
                    {/* <View style={styles.overlay} /> */}

                    {/* Badge */}
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{category}</Text>
                    </View>

                    {/* Progress Bar Text */}
                    <View style={{
                        position: 'absolute',
                        bottom: 0,
                        width: '100%'
                        // left: 12,
                    }}>
                        <LinearGradient
                            colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.8)']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 0, y: 1 }}
                            style={{ width: '100%', alignItems: 'center', paddingBottom: moderateScale(10) }}>
                            <View style={{ paddingTop: moderateScale(43), width: '90%', paddingBottom: moderateScale(12) }}>
                                <Text style={styles.progressText}>{spending_time}/{total_time} min completed</Text>
                            </View>
                            <View style={{width: '90%',overflow:'hidden',backgroundColor:'rgba(255,255,255,0.3)',borderRadius:moderateScale(15),height:moderateScale(5)}}>
                                <LinearGradient
                                    colors={['#E10705', '#FF6D03']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={{width:`${(spending_time/total_time)*100}%`,height:moderateScale(5)}}
                                />
                            </View>
                        </LinearGradient>
                    </View>
                </ImageBackground>
            </View>

            {/* Bottom info */}
            <View style={styles.infoContainer}>
                <View>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.subtitle}>{duration} | {level} | {equipment}</Text>
                </View>

                {/* Start Button */}
                <TouchableOpacity >
                    <View style={styles.startButton}>
                        <Text style={styles.startText}>Start</Text>
                        <View style={{alignItems:'center',justifyContent:'center',height:moderateScale(30),width:moderateScale(30),backgroundColor:'#F82B28',marginLeft:moderateScale(6),borderRadius:moderateScale(15)}}>
                            <Icon name="arrow-top-right-thin" color="#fff" size={moderateScale(14)} />
                        </View>
                    </View>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        borderRadius: 20,
        overflow: 'hidden',
        backgroundColor: '#121212',
        paddingHorizontal: moderateScale(10),
        paddingTop: moderateScale(10),
        marginTop: moderateScale(10),
    },
    image: {
        width: '100%',
        height: moderateScale(180),
        borderRadius:moderateScale(20),
        overflow:'hidden'
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.3)',
    },
    badge: {
        position: 'absolute',
        top: 12,
        left: 12,
        backgroundColor: 'rgba(0,0,0,0.8)',
        borderRadius: moderateScale(20),
        paddingHorizontal: moderateScale(15),
        paddingVertical:  moderateScale(10),
    },
    badgeText: {
        color: '#fff',
        fontSize: moderateScale(12),
        fontFamily: 'PlusJakartaSans-Regular',

        // fontWeight: '600',
    },
    progressText: {
        fontFamily: 'PlusJakartaSans-Light',
        color: '#fff',
        fontSize: moderateScale(12),
    },
    infoContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        // alignItems: 'center',
        paddingVertical: moderateScale(12),
    },
    title: {
        color: '#fff',
        fontSize: moderateScale(14),
        fontFamily:'Montserrat-Medium',
        paddingBottom:moderateScale(15)
        // fontWeight: 'bold',
    },
    subtitle: {
        fontFamily:'PlusJakartaSans-Light',
        color: 'rgba(255,255,255,0.5)',
        fontSize: moderateScale(11),
        marginBottom: moderateScale(8),
    },
    startButton: {
        flexDirection: 'row',
        alignItems: 'center',
        
    },
    startText: {
        color: '#F82B28',
        fontFamily:'PlusJakartaSans-Regular',
        marginRight: 4,
        fontSize:moderateScale(14),
        // fontWeight: 'bold',
    },
});

export default WorkoutCard;
