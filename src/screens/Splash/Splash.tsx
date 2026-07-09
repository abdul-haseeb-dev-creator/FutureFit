import { View, Text, ImageBackground, Dimensions, Image, StatusBar } from 'react-native'
import React, { useEffect } from 'react'
import LinearGradient from 'react-native-linear-gradient';
import { connect } from 'react-redux';
const { width, height } = Dimensions.get('window');
function Splash(props) {
    useEffect(() => {
        console.log('a');
        const interval = setTimeout(() => {
            if(props.user_id){
                  props.navigation.navigate('Home');

            }else{
                  props.navigation.navigate('OnboardingSlider');

            }
        //   alert('a')
        }, 500);
      
        // Proper cleanup
        return () => clearTimeout(interval);
      }, []);
  return (
    <ImageBackground source={require('../../../assets/image/bg-splash-image.png')} resizeMode='cover' style={{
        width:width,height:height+100,
    justifyContent: 'flex-end',
    alignItems: 'center',
    // paddingBottom: height * 0.08,
    }}>
        <StatusBar hidden />
        <View style={{opacity:0.3,position:'absolute',top:0,right:0}}>
                <Image style={{width:280,height:280/2.48}} source={require('../../../assets/image/logo-top-right-icon.png')} />
            </View>
            <View style={{opacity:0.3,position:'absolute',bottom:60,left:0}}>
                <Image style={{width:280,height:280/2.48}} source={require('../../../assets/image/logo-bottom-left-icon.png')} />
            </View>
        <LinearGradient
        style={{width:width,alignItems:'center',justifyContent:'center',height:height+100}}
        colors={['rgba(0,0,0,0.5)', 'rgba(44,44,44,0.5)']} // start and end colors
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        >
            
            <Image style={{width:280,height:280/4.6}} source={require('../../../assets/image/logo.png')} />
        </LinearGradient>

    </ImageBackground>
  )
}

const mapStateToProps = state => {
    // Redux Store --> Component
    console.log(state.user.user_id)
    return {
      user: state.user.user_data,
      user_id: state.user.user_id,
      is_intro: state.user.is_intro,
      loader: state.user.loader,
    };
  };

    export default connect(mapStateToProps)(Splash);