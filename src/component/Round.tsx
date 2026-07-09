import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { moderateScale } from './Metrics'
import Ionicons from 'react-native-vector-icons/Ionicons'

export default function Round({image,subTitle,title,duration,exercises,kcal,active,onPress}) {
    return (
        <TouchableOpacity onPress={onPress} style={{ padding: moderateScale(10), backgroundColor: 'rgba(0,0,0,0.7)', width: '100%', borderRadius: moderateScale(20) }}>
            <View style={{ flexDirection: 'row' }}>
                <Image source={image} style={{ width: moderateScale(80), height: moderateScale(80), borderRadius: moderateScale(15), marginRight: moderateScale(12) }} />
                <View style={{ justifyContent: 'flex-end' }}>
                    <Text style={{ fontSize: moderateScale(12), fontFamily: 'Montserrat-Regular', color: '#F82B28' }}>{subTitle}</Text>
                    <Text style={{ fontSize: moderateScale(18), fontFamily: 'Montserrat-Medium', color: '#fff' }}>{title}</Text>
                    <Text style={{ fontSize: moderateScale(12), fontFamily: 'PlusJakartaSans-Light', color: '#ffffff50' }}>{duration}  |  {exercises}  |  {kcal}</Text>
                </View>
                <View style={{ justifyContent: 'flex-start' }}>
                    {active &&<View style={{ width: moderateScale(15), height: moderateScale(15), borderRadius: moderateScale(50), backgroundColor: '#11892A', alignItems: "center", justifyContent: "center", marginRight: moderateScale(10) }}>
                        <Ionicons name="checkmark" color="#FFFFFF" size={moderateScale(10)} />
                    </View>}
                </View>
            </View>
        </TouchableOpacity>
    )
}