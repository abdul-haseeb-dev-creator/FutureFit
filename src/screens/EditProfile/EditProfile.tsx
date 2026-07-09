import { View, Text, ImageBackground, StyleSheet, Image, Touchable, TouchableOpacity, ScrollView, FlatList, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { moderateScale } from '../../component/Metrics'
import Icon from 'react-native-vector-icons/FontAwesome';
import { CTBanner, TodayProgress } from '../../component/HomeComponent';
import WorkoutCard from '../../component/WorkoutCard';
import Ionicons from 'react-native-vector-icons/Ionicons'

import PostTile from '../../component/PostTile';
import PodcastTile from '../../component/PodcastTile';
import CustomTabBar from '../../component/CustomTabBar';
import { connect } from 'react-redux';
import { base_url1, height, width } from '../../component/config';
import CustomTextInput from '../../component/CustomTextInput';
import { Dropdown } from 'react-native-element-dropdown';
import CustomButton from '../../component/CustomButton';
import { ALERT_TYPE, Toast } from 'react-native-alert-notification';
import ImagePickerModal from '../../component/ImagePickerModal';
import { PermissionsAndroid, Platform } from 'react-native';



const dataweight_type = [
    { label: 'KG', value: 'KG' },
    { label: 'LB', value: 'LB' }
  ];

  const dataheight_type = [
    { label: 'CM', value: 'CM' },
    { label: 'Feet', value: 'Feet' },
    { label: 'Inches', value: 'Inches' }
  ];

  const dataGender = [
    { label: 'Male', value: 'Male' },
    { label: 'Female', value: 'Female' }
  ];

  const dataLevel = [
    { label: 'Beginner', value: 'Beginner' },
    { label: 'Intermediate', value: 'Intermediate' },
    { label: 'Advance', value: 'Advance' },
  ];

   const dataGoals = [
    { label: 'Lose Weight', value: 'Lose Weight' },
    { label: 'Gain Weight', value: 'Gain Weight' },
    { label: 'Muscle mass Gain', value: 'Muscle mass Gain' },
    { label: 'Shape Body', value: 'Shape Body' },
    { label: 'Others', value: 'Others' },
  ];

  const min = 30;
const max = 150;
const dataWeight = Array.from({ length: max - min + 1 }, (_, i) => ({
  label: `${min + i}`,
  value: `${min + i}`,
}));
function EditProfile(props) {
  const requestPermissions = async () => {
  if (Platform.OS === 'android') {
    await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.CAMERA,
      PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
      PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
    ]);
  }
};
    const [fullName, setFullName] = useState(props.user.first_name);
     const [Gender, setGender] = useState(props?.user?.profile?.gender);
     const [Age, setAge] = useState(props?.user?.profile?.age);
     
     const [Weight, setWeight] = useState(props?.user?.profile?.weight);
     const [weight_type, setweight_type] = useState(props?.user?.profile?.weight_type);

     const [Height, setHeight] = useState(props?.user?.profile?.height);
     const [height_type, setheight_type] = useState(props?.user?.profile?.height_type);

     const [goal, setgoal] = useState(props?.user?.profile?.goal);

     const [level, setlevel] = useState(props?.user?.profile?.level);

     const submitUpdate = () => {
    let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (fullName == '') {
     
      Toast.show({
          type: ALERT_TYPE.DANGER,
          title: 'Error',
          textBody: 'Name field must be filled out',
        })
    }if (Age == '') {
     
      Toast.show({
          type: ALERT_TYPE.DANGER,
          title: 'Error',
          textBody: 'Age field must be filled out',
        })
    } else {
      // props.reduxUpdateProfile(email, password, '0');
      props.reduxUpdateProfile(props.user?.id,fullName,Gender,Age,weight_type,Weight,height_type,Height,goal,level)
    }
  };
    //  alert(props?.user?.profile?.gender)
     const [isModalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
    useEffect(()=>{
      setGender(props?.user?.profile?.gender)
      setWeight(props?.user?.profile?.weight)
      setweight_type(props?.user?.profile?.weight_type)
      setheight_type(props?.user?.profile?.height_type)
      setgoal(props?.user?.profile?.goal)
      setlevel(props?.user?.profile?.level)
      requestPermissions()
    },[])
    const [isFocus, setIsFocus] = useState(false);
  return (
    <ImageBackground
      source={require('../../../assets/image/img-bg.jpg')}
      style={styles.container}
      resizeMode="cover"
    >


      <ScrollView style={{ width: "100%" }} showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={['rgba(0,0,0,0.85)', 'rgba(44,44,44,0.85)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.innerContainer}>
          <View style={{ flexDirection: 'row', width: '90%', justifyContent: 'space-between', alignItems: 'center' }}>
            <TouchableOpacity style={{ padding: moderateScale(5) }} onPress={() => { props.navigation.goBack() }}>
              <Ionicons name="chevron-back" size={moderateScale(30)} />
            </TouchableOpacity>
            <Text style={styles.heading}>Edit Profile</Text>
            <TouchableOpacity >
              {/* <Ionicons name="settings-outline" size={moderateScale(30)} color="#FFf" /> */}

            </TouchableOpacity>
          </View>
          <>
            <ImagePickerModal
        isVisible={isModalVisible}
        setVisible={setModalVisible}
        onImageSelected={(image) => {
          console.log(image)
          let avatar ={
            uri:image.uri,
            fileName:image.fileName,
            type:image.type,
          }
          console.log(avatar)
          props.reduxUpdateProfileImage(props.user?.id,avatar)
        }}
      />
            <LinearGradient
              colors={['#FF6D03', '#F82B28']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ width: '90%', padding: moderateScale(1), marginTop: moderateScale(74), borderRadius: moderateScale(30) }}>
              <View style={{ width: '100%', backgroundColor: '#070707', paddingTop: moderateScale(69), borderRadius: moderateScale(30), paddingBottom: moderateScale(24) }}>
                <View style={{ borderRadius: moderateScale(50), alignItems: 'center', justifyContent: 'center', position: 'absolute', alignSelf: 'center', top: moderateScale(-37) }}>
                  <Image source={props?.user?.avatar != null ?{uri:`${base_url1}${props?.user?.avatar}`}: require('../../../assets/image/user-img.png')} style={{ width: moderateScale(100), height: moderateScale(100), borderRadius: moderateScale(50) }} />
                  <TouchableOpacity
    onPress={()=>setModalVisible(true)} // callback to open camera or image picker
    style={{
      position: 'absolute',
      bottom: 0,
      right: 0,
      backgroundColor: '#FF6D03',
      borderRadius: moderateScale(20),
      padding: moderateScale(6),
    }}
  >
      <Icon name="camera" size={moderateScale(16)} color="#fff" />

  </TouchableOpacity>
                </View>

                {/* <Text style={{ color: '#fff', fontSize: moderateScale(24), fontFamily: 'PlusJakartaSans-SemiBold', alignItems: 'center', alignSelf: 'center' }}>{props.user.first_name}</Text> */}
                <View style={{ flexDirection: 'row',columnGap:5,paddingTop:20, width: '80%', alignSelf: 'center', alignItems: 'center', justifyContent: 'space-between' ,flexWrap:'wrap' }}>
                  <View style={{width:'100%'}}>
                    <CustomTextInput
                        placeholder="Full Name"
                        value={fullName}
                        onChangeText={setFullName}
                      />
                    </View>
                    <View style={{width:'45%',justifyContent:'center',alignSelf:'center'}}>
                        <Dropdown
                        style={[Dropstyles.dropdown]}
                        placeholderStyle={Dropstyles.placeholderStyle}
                        selectedTextStyle={Dropstyles.selectedTextStyle}
                        inputSearchStyle={Dropstyles.inputSearchStyle}
                        iconStyle={Dropstyles.iconStyle}
                        itemTextStyle={{color:'#fff',fontFamily:'PlusJakartaSans-Regular',}}
                        activeColor='#3a2c2cff'
                        
                        fontFamily='PlusJakartaSans-Regular'
                        
                        itemContainerStyle={{backgroundColor:'#000'}}
                        containerStyle={{backgroundColor:'#000'}}
                        data={dataGender}
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={ 'Select Gender'}
                        search={false}
                        // searchPlaceholder="Search..."
                        value={Gender}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={item => {
                          setGender(item.value);
                        }}
                        
                      />
                    </View>
                    <View style={{width:'45%',justifyContent:'center',alignSelf:'center'}}>
                    <CustomTextInput
                      placeholder="Age"
                      value={Age}
                      onChangeText={setAge}
                    /></View>
                    <View style={{width:'45%',justifyContent:'center',alignSelf:'center'}}>
                        <Dropdown
                        style={[Dropstyles.dropdown]}
                        placeholderStyle={Dropstyles.placeholderStyle}
                        selectedTextStyle={Dropstyles.selectedTextStyle}
                        inputSearchStyle={Dropstyles.inputSearchStyle}
                        iconStyle={Dropstyles.iconStyle}
                        itemTextStyle={{color:'#fff',fontFamily:'PlusJakartaSans-Regular',}}
                        activeColor='#3a2c2cff'
                        
                        fontFamily='PlusJakartaSans-Regular'
                        
                        itemContainerStyle={{backgroundColor:'#000'}}
                        containerStyle={{backgroundColor:'#000'}}
                        data={dataWeight}
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={ 'Select Weight'}
                        search={false}
                        // searchPlaceholder="Search..."
                        value={Weight}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={item => {
                          setWeight(item.value);
                        }}
                        
                      />
                    </View>
                    <View style={{width:'45%',justifyContent:'center',alignSelf:'center'}}>
                        <Dropdown
                        style={[Dropstyles.dropdown]}
                        placeholderStyle={Dropstyles.placeholderStyle}
                        selectedTextStyle={Dropstyles.selectedTextStyle}
                        inputSearchStyle={Dropstyles.inputSearchStyle}
                        iconStyle={Dropstyles.iconStyle}
                        itemTextStyle={{color:'#fff',fontFamily:'PlusJakartaSans-Regular',}}
                        activeColor='#3a2c2cff'
                        
                        fontFamily='PlusJakartaSans-Regular'
                        
                        itemContainerStyle={{backgroundColor:'#000'}}
                        containerStyle={{backgroundColor:'#000'}}
                        data={dataweight_type}
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={ 'Select Weight Type'}
                        search={false}
                        // searchPlaceholder="Search..."
                        value={weight_type}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={item => {
                          setweight_type(item.value);
                        }}
                        
                      />
                    </View>

                        <View style={{width:'45%',justifyContent:'center',alignSelf:'center'}}>
                        <Dropdown
                        style={[Dropstyles.dropdown]}
                        placeholderStyle={Dropstyles.placeholderStyle}
                        selectedTextStyle={Dropstyles.selectedTextStyle}
                        inputSearchStyle={Dropstyles.inputSearchStyle}
                        iconStyle={Dropstyles.iconStyle}
                        itemTextStyle={{color:'#fff',fontFamily:'PlusJakartaSans-Regular',}}
                        activeColor='#3a2c2cff'
                        
                        fontFamily='PlusJakartaSans-Regular'
                        
                        itemContainerStyle={{backgroundColor:'#000'}}
                        containerStyle={{backgroundColor:'#000'}}
                        data={dataWeight}
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={ 'Select Height'}
                        search={false}
                        // searchPlaceholder="Search..."
                        value={Height}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={item => {
                          setHeight(item.value);
                        }}
                        
                      />
                    </View>
                    <View style={{width:'45%',justifyContent:'center',alignSelf:'center'}}>
                        <Dropdown
                        style={[Dropstyles.dropdown]}
                        placeholderStyle={Dropstyles.placeholderStyle}
                        selectedTextStyle={Dropstyles.selectedTextStyle}
                        inputSearchStyle={Dropstyles.inputSearchStyle}
                        iconStyle={Dropstyles.iconStyle}
                        itemTextStyle={{color:'#fff',fontFamily:'PlusJakartaSans-Regular',}}
                        activeColor='#3a2c2cff'
                        
                        fontFamily='PlusJakartaSans-Regular'
                        
                        itemContainerStyle={{backgroundColor:'#000'}}
                        containerStyle={{backgroundColor:'#000'}}
                        data={dataheight_type}
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={ 'Select Weight Type'}
                        search={false}
                        // searchPlaceholder="Search..."
                        value={height_type}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={item => {
                          setheight_type(item.value);
                        }}
                        
                      />
                    </View>

                    <View style={{width:'100%',justifyContent:'center',alignSelf:'center'}}>
                        <Dropdown
                        style={[Dropstyles.dropdown]}
                        placeholderStyle={Dropstyles.placeholderStyle}
                        selectedTextStyle={Dropstyles.selectedTextStyle}
                        inputSearchStyle={Dropstyles.inputSearchStyle}
                        iconStyle={Dropstyles.iconStyle}
                        itemTextStyle={{color:'#fff',fontFamily:'PlusJakartaSans-Regular',}}
                        activeColor='#3a2c2cff'
                        
                        fontFamily='PlusJakartaSans-Regular'
                        
                        itemContainerStyle={{backgroundColor:'#000'}}
                        containerStyle={{backgroundColor:'#000'}}
                        data={dataGoals}
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={ 'Select Goals'}
                        search={false}
                        // searchPlaceholder="Search..."
                        value={goal}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={item => {
                          setgoal(item.value);
                        }}
                        
                      />
                    </View>

                    <View style={{width:'100%',justifyContent:'center',alignSelf:'center'}}>
                        <Dropdown
                        style={[Dropstyles.dropdown]}
                        placeholderStyle={Dropstyles.placeholderStyle}
                        selectedTextStyle={Dropstyles.selectedTextStyle}
                        inputSearchStyle={Dropstyles.inputSearchStyle}
                        iconStyle={Dropstyles.iconStyle}
                        itemTextStyle={{color:'#fff',fontFamily:'PlusJakartaSans-Regular',}}
                        activeColor='#3a2c2cff'
                        
                        fontFamily='PlusJakartaSans-Regular'
                        
                        itemContainerStyle={{backgroundColor:'#000'}}
                        containerStyle={{backgroundColor:'#000'}}
                        data={dataLevel}
                        maxHeight={300}
                        labelField="label"
                        valueField="value"
                        placeholder={ 'Select Levels'}
                        search={false}
                        // searchPlaceholder="Search..."
                        value={level}
                        onFocus={() => setIsFocus(true)}
                        onBlur={() => setIsFocus(false)}
                        onChange={item => {
                          setlevel(item.value);
                        }}
                        
                      />
                    </View>

                    {props.loader?
                    <View style={{width:'100%'}}>
                  <ActivityIndicator
                                            color={'#FF3D00'}
                                            size={30}
                                            style={{alignSelf:'center'}}
                                          />
                                          </View>
                  :
                 <CustomButton title="Update" onPress={() => {submitUpdate()}} />}
                </View>
              </View>
            </LinearGradient>
            {/* <View style={{paddingTop:moderateScale(40),width:'90%'}}> */}
            {/* <Text style={styles.sectionTitle}>Today’s Progress</Text> */}
            
            </>
        </LinearGradient>
      </ScrollView>
      <CustomTabBar onTabChange={(val) => { val == "Workout" || val == "Profile" || val == "Home" || val == "Cast" || val == "Analytics" ? props.navigation.navigate(val) : null }} currentRounte="Profile" />
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  progressCard: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: moderateScale(15),
    borderRadius: 12,
    width: '100%',
    justifyContent: 'space-between'
    // alignItems: 'center',
  },
  highlightCard: {
    backgroundColor: '#FF6D03',
  },
  progressValue: {
    fontSize: moderateScale(25),
    fontFamily: 'Montserrat-Medium',
    // fontWeight: 'bold',
    color: '#fff',
    // marginVertical: 6,
  },
  progressSubValue: {
    fontSize: moderateScale(14),
    fontFamily: 'Montserrat-Regular',
    // fontWeight: 'bold',
    color: '#fff',
    // marginVertical: 6,
  },
  progressLabel: {
    color: '#fff',
    fontFamily: 'Montserrat-Regular',
    fontSize: moderateScale(18),
    // marginTop:moderateScale(16)
  },
  innerContainer: {
    // flex: 1,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    paddingTop: moderateScale(50),
    paddingBottom: moderateScale(100)
    // paddingHorizontal: 24,
    // borderRadius:moderateScale(35)
    // paddingTop: 100,
  },
  heading: {
    color: '#fff',
    fontFamily: 'Montserrat-Medium',
    fontSize: moderateScale(22)
  },
  sectionContainer: {
    marginTop: moderateScale(24),
    // paddingHorizontal: moderateScale,
    width: '90%'
  },
  sectionContainerLoop: {
    marginTop: moderateScale(24),
    // paddingHorizontal: moderateScale,
    width: '100%'
  },
  sectionTitle: {
    fontFamily: 'Montserrat-Medium',
    color: '#fff',
    alignSelf: 'flex-start',
    textAlign: 'left',
    fontSize: moderateScale(24)

  },
  viewAll: {
    fontFamily: 'PlusJakartaSans-Medium',
    color: 'rgba(255,255,255,0.5)',
    // alignSelf:'flex-start',
    // textAlign:'left',
    fontSize: moderateScale(14)

  }
})

 const Dropstyles = StyleSheet.create({
    container: {
      backgroundColor: 'white',
      padding: 16,
    },
    dropdown: {
      height: 50,
      width:'100%',
      borderColor: '#444',
      borderWidth: 1,
      borderRadius: 8,
      paddingHorizontal: 14,
    marginBottom: 16,

    },
    icon: {
      marginRight: 5,
    },
    label: {
      position: 'absolute',
      backgroundColor: 'white',
      left: 22,
      top: 8,
      zIndex: 999,
      paddingHorizontal: 8,
      fontSize: 14,
    },
    placeholderStyle: {
      color: '#fff',
    fontFamily:'PlusJakartaSans-Regular',
    fontSize: moderateScale(14),
    },
    selectedTextStyle: {
      color: '#fff',
    fontFamily:'PlusJakartaSans-Regular',
    fontSize: moderateScale(14),
    },
    iconStyle: {
      width: 20,
      height: 20,
    },
    inputSearchStyle: {
      height: 40,
      color: '#fff',
    fontFamily:'PlusJakartaSans-Regular',
    fontSize: moderateScale(14),
    },
  });


const mapStateToProps = state => {
  // Redux Store --> Component
  console.log(state.home.savedWorkout)
  return {
    user: state.user.user_data,
    loader: state.user.loader,
  };
};

// Map Dispatch To Props (Dispatch Actions To Reducers. Reducers Then Modify The Data And Assign It To Your Props)
const mapDispatchToProps = dispatch => {
  // Action
  return {
    // Increase Counter

    reduxUpdateProfile: (user_id,fullName,gender,age,weight_type,weight,height_type,heights,goal,level) =>
      dispatch({
        type: 'CUpdateProfile_sync',
        user_id: user_id,
        fullName: fullName,
        gender: gender,
      age: age,
      weight_type: weight_type,
      weight: weight,
      height_type: height_type,
      height: heights,
      goal: goal,
      level: level,
      }),
      reduxUpdateProfileImage: (user_id,avatar) =>
      dispatch({
        type: 'CUpdateProfileImage_sync',
        user_id: user_id,
        avatar: avatar
      }),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(EditProfile)