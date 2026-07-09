import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import Splash from './screens/Splash/Splash';
import OnboardingSlider from './screens/OnboardingSlider/OnboardingSlider';
import SignInScreen from './screens/SignInScreen/SignInScreen';
import SignUpScreen from './screens/SignUpScreen/SignUpScreen';
import ForgotPassword from './screens/ForgotPassword/ForgotPassword';
import VerifyAccount from './screens/VerifyAccount/VerifyAccount';
import VerifyEmail from './screens/VerifyEmail/VerifyEmail';
import ResetPassword from './screens/ResetPassword/ResetPassword';
import SetupProfileGender from './screens/SetupProfile/SetupProfileGender';
import SetupProfileAge from './screens/SetupProfile/SetupProfileAge';
import SetupProfileWeight from './screens/SetupProfile/SetupProfileWeight';
import SetupProfileHeight from './screens/SetupProfile/SetupProfileHeight';
import SetupProfileGoals from './screens/SetupProfile/SetupProfileGoals';
import SetupProfilePhy from './screens/SetupProfile/SetupProfilePhy';
import Home from './screens/Home/Home';
import Workout from './screens/Workout/Workout';
import WorkoutCategories from './screens/WorkoutCategories/WorkoutCategories';
import Cast from './screens/Cast/Cast';
import CastDetail from './screens/CastDetail/CastDetail';
import Analytics from './screens/Analytics/Analytics';
import Profile from './screens/Profile/Profile';
import Settings from './screens/Settings/Settings';
import WorkoutShedule from './screens/WorkoutShedule/WorkoutShedule';
import WorkoutRound from './screens/WorkoutRound/WorkoutRound';
import TodayChallenge from './screens/TodayChallenge/TodayChallenge';
import { navigationRef } from './Redux/RootNavigation';
import EditProfile from './screens/EditProfile/EditProfile';
import Security from './screens/Security/Security';
// import ForgotPassword from './screens/SignUpScreen/SignUpScreen';


const Stack = createNativeStackNavigator();
export default function AppNavigation() {
  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator>
        <Stack.Screen name="Splash" component={Splash} options={{headerShown:false}} />
        <Stack.Screen name="OnboardingSlider" component={OnboardingSlider} options={{headerShown:false}} />
        <Stack.Screen name="SignInScreen" component={SignInScreen} options={{headerShown:false}} />
        <Stack.Screen name="SignUpScreen" component={SignUpScreen} options={{headerShown:false}} />
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} options={{headerShown:false}} />
        <Stack.Screen name="VerifyAccount" component={VerifyAccount} options={{headerShown:false}} />
        <Stack.Screen name="VerifyEmail" component={VerifyEmail} options={{headerShown:false}} />
        <Stack.Screen name="ResetPassword" component={ResetPassword} options={{headerShown:false}} />
        <Stack.Screen name="SetupProfileGender" component={SetupProfileGender} options={{headerShown:false}} />
        <Stack.Screen name="SetupProfileAge" component={SetupProfileAge} options={{headerShown:false}} />
        <Stack.Screen name="SetupProfileWeight" component={SetupProfileWeight} options={{headerShown:false}} />
        <Stack.Screen name="SetupProfileHeight" component={SetupProfileHeight} options={{headerShown:false}} />
        <Stack.Screen name="SetupProfileGoals" component={SetupProfileGoals} options={{headerShown:false}} />
        <Stack.Screen name="SetupProfilePhy" component={SetupProfilePhy} options={{headerShown:false}} />
        <Stack.Screen name="Home" component={Home} options={{headerShown:false}} />
        <Stack.Screen name="Workout" component={Workout} options={{headerShown:false}} />
        <Stack.Screen name="WorkoutCategories" component={WorkoutCategories} options={{headerShown:false}} />
        <Stack.Screen name="WorkoutShedule" component={WorkoutShedule} options={{headerShown:false}} />
        <Stack.Screen name="WorkoutRound" component={WorkoutRound} options={{headerShown:false}} />
        <Stack.Screen name="TodayChallenge" component={TodayChallenge} options={{headerShown:false}} />
        <Stack.Screen name="Cast" component={Cast} options={{headerShown:false}} />
        <Stack.Screen name="CastDetail" component={CastDetail} options={{headerShown:false}} />
        <Stack.Screen name="Analytics" component={Analytics} options={{headerShown:false}} />
        <Stack.Screen name="Profile" component={Profile} options={{headerShown:false}} />
        <Stack.Screen name="EditProfile" component={EditProfile} options={{headerShown:false}} />
        <Stack.Screen name="Security" component={Security} options={{headerShown:false}} />
        <Stack.Screen name="Settings" component={Settings} options={{headerShown:false}} />
    </Stack.Navigator>
    </NavigationContainer>
  )
}