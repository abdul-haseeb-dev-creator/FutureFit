import { takeLatest, put, delay } from "redux-saga/effects";
import axios from "axios";
import {
  FORGOT_OTP_ACTION,
  IS_INTRO_ACTION,
  IS_LOGIN_ACTION,
  LOGIN_ACTION,
  LOGIN_ACTION_LOADER,
  QUESTION_ACTION,
  QUESTION_ACTION_LOADER,
  REG_OTP_ACTION,
  REGISTRATION_ACTION,
  REGISTRATION_ACTION_LOADER,
  WALLET_ACTION,
  WALLET_ACTION_LOADER,
} from "../Type";
import * as RootNavigation from "../RootNavigation";
import { base_url } from "../../component/config";
import RNRestart from 'react-native-restart';

import { ALERT_TYPE, Dialog, AlertNotificationRoot, Toast } from 'react-native-alert-notification';

import AsyncStorage from "@react-native-async-storage/async-storage";

function* Login(payload) {
  try {
    yield put({ type: LOGIN_ACTION_LOADER, loader: true });
    const data = {
      email: payload.email,
      password: payload.password,
      device_token: payload.device_token,
    };
    const response = yield axios.post(`${base_url}processlogin`, data);
    if ((response.status = 200)) {
      if (response.data.success == "1") {
        yield put({
          type: LOGIN_ACTION,
          data: response.data.data[0],
          id: response.data.data[0].id,
        });
        RootNavigation.navigate("Home");
      } else {
        // showMessage({
        //   message: "Error",
        //   description: response.data.message,
        //   type: "danger",
        // });
         Toast.show({
          type: ALERT_TYPE.DANGER,
          title: 'Error',
          textBody: response.data.message,
        })
      }
    } else {
    }
  } catch (error) {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  }
}
export function* watchLogin() {
  // Take Last Action Only
  yield takeLatest("Clogin_sync", Login);
}


function* UpdateProfile(payload) {
  try {
    yield put({ type: LOGIN_ACTION_LOADER, loader: true });
    const data = {
      user_id: payload.user_id,
      full_name: payload.fullName,
      gender: payload.gender,
      age: payload.age,
      weight_type: payload.weight_type,
      weight: payload.weight,
      height_type: payload.height_type,
      height: payload.height,
      goal: payload.goal,
      level: payload.level,
    };
    const response = yield axios.post(`${base_url}profileUpdate`, data);
    if ((response.status = 200)) {
      if (response.data.success == "1") {
        yield put({
          type: LOGIN_ACTION,
          data: response.data.data,
          id: response.data.data.id,
        });
        Toast.show({
          type: ALERT_TYPE.SUCCESS,
          title: 'Success',
          textBody: response.data.message,
        })
      } else {
        // showMessage({
        //   message: "Error",
        //   description: response.data.message,
        //   type: "danger",
        // });
         Toast.show({
          type: ALERT_TYPE.DANGER,
          title: 'Error',
          textBody: response.data.message,
        })
      }
    } else {
    }
  } catch (error) {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  }
}
export function* watchUpdateProfile() {
  // Take Last Action Only
  yield takeLatest("CUpdateProfile_sync", UpdateProfile);
}


function* UpdateProfileImage(payload) {
  try {
    yield put({ type: LOGIN_ACTION_LOADER, loader: true });
    const formData = new FormData();
    formData.append('user_id', payload.user_id);
    formData.append('avatar', {
      uri: payload.avatar.uri,
      name: payload.avatar.fileName || 'profile.jpg',
      type: payload.avatar.type || 'image/jpeg',
    });

    const response = yield axios.post(`${base_url}profileUpdateImage`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Accept: 'application/json',
      },
    });
    if ((response.status = 200)) {
      if (response.data.success == "1") {
        yield put({
          type: LOGIN_ACTION,
          data: response.data.data,
          id: response.data.data.id,
        });
        Toast.show({
          type: ALERT_TYPE.SUCCESS,
          title: 'Success',
          textBody: response.data.message,
        })
      } else {
        // showMessage({
        //   message: "Error",
        //   description: response.data.message,
        //   type: "danger",
        // });
         Toast.show({
          type: ALERT_TYPE.DANGER,
          title: 'Error',
          textBody: response.data.message,
        })
      }
    } else {
    }
  } catch (error) {
    console.log(error)
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  }
}
export function* watchUpdateProfileImage() {
  // Take Last Action Only
  yield takeLatest("CUpdateProfileImage_sync", UpdateProfileImage);
}


function* UpdateProfilePassword(payload) {
  try {
    yield put({ type: LOGIN_ACTION_LOADER, loader: true });
    const formData = new FormData();
    formData.append('user_id', payload.user_id);
    formData.append('old_password', payload.old_password);
    formData.append('new_password', payload.new_password);
    formData.append('new_password_confirmation', payload.new_password_confirmation);
    

    const response = yield axios.post(`${base_url}updatePassword`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Accept: 'application/json',
      },
    });
    if ((response.status = 200)) {
      if (response.data.success == "1") {
        Toast.show({
          type: ALERT_TYPE.SUCCESS,
          title: 'Success',
          textBody: response.data.message,
        })
       RootNavigation.goBack()

      } else {
        // showMessage({
        //   message: "Error",
        //   description: response.data.message,
        //   type: "danger",
        // });
         Toast.show({
          type: ALERT_TYPE.DANGER,
          title: 'Error',
          textBody: response.data.message,
        })
      }
    } else {
    }
  } catch (error) {
    console.log(error)
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  }
}
export function* watchUpdateProfilePassword() {
  // Take Last Action Only
  yield takeLatest("CUpdateProfilePassword_sync", UpdateProfilePassword);
}

function* resetEmail(payload) {
  try {
    yield put({ type: LOGIN_ACTION_LOADER, loader: true });
    const data = {
      email: payload.email,
    };
    const response = yield axios.post(
      `${base_url}process-forgot-password`,
      data
    );
    if ((response.status = 200)) {
      if (response.data.success == "1") {
        RootNavigation.navigate("SignIn");
        showMessage({
          message: "Success",
          description: response.data.message,
          type: "success",
        });
      } else {
        showMessage({
          message: "Error",
          description: response.data.message,
          type: "danger",
        });
      }
    } else {
    }
  } catch (error) {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  }
}
export function* watchresetEmail() {
  // Take Last Action Only
  yield takeLatest("CresetEmail_sync", resetEmail);
}

function* resetotp_forgot(payload) {
  try {
    yield put({ type: LOGIN_ACTION_LOADER, loader: true });
    const data = {
      email: payload.email,
    };
    const response = yield axios.post(
      `${base_url}otp_forgot`,
      data
    );
    if ((response.status = 200)) {
      if (response.data.success == "1") {
        console.log(response.data)
        yield put({
          type: FORGOT_OTP_ACTION,
          data: response.data.data,
          // id: ,
        });
        RootNavigation.navigate("Otp");
        // showMessage({
        //   message: "Success",
        //   description: response.data.message,
        //   type: "success",
        // });
      } else {
        showMessage({
          message: "Error",
          description: response.data.message,
          type: "danger",
        });
      }
    } else {
    }
  } catch (error) {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  }
}
export function* watchresetotp_forgot() {
  // Take Last Action Only
  yield takeLatest("Cresetotp_forgot_sync", resetotp_forgot);
}

function* resetotp_reg(payload) {
  try {
    yield put({ type: REGISTRATION_ACTION_LOADER, loader: true });
    const data = {
      customers_firstname: payload.customers_firstname,
      customers_lastname: payload.customers_lastname,
      email: payload.email,
      phone: payload.phone,
      password: payload.password,
      password_confirmation: payload.password_confirmation,
    };
    const response = yield axios.post(
      `${base_url}otp_register`,
      data
    );
    if ((response.status = 200)) {
      if (response.data.success == "1") {
        console.log(response.data)
        yield put({
          type: REG_OTP_ACTION,
          data: {...response.data.data,...data},
          // id: ,
        });
        RootNavigation.navigate("OtpSignUp");
        // showMessage({
        //   message: "Success",
        //   description: response.data.message,
        //   type: "success",
        // });
      } else {
        showMessage({
          message: "Error",
          description: response.data.message,
          type: "danger",
        });
      }
    } else {
    }
  } catch (error) {
    yield put({ type: REGISTRATION_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: REGISTRATION_ACTION_LOADER, loader: false });
  }
}
export function* watchresetotp_reg() {
  // Take Last Action Only
  yield takeLatest("Cresetotp_reg_sync", resetotp_reg);
}

function* UserInfo(payload) {
  try {
    // yield put({type:LOGIN_ACTION_LOADER,loader:true})
    const data = {
      customer_id: payload.customer_id,
    };
    const response = yield axios.post(`${base_url}profile`, data);
    if ((response.status = 200)) {
      if (response.data.success == "1") {
        yield put({
          type: LOGIN_ACTION,
          data: response.data.data[0],
          id: response.data.data[0].id,
        });
        // RootNavigation.navigate('Home');
      } else {
        showMessage({
          message: "Error",
          description: response.data.message,
          type: "danger",
        });
      }
    } else {
    }
  } catch (error) {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  }
}
export function* watchUserInfo() {
  // Take Last Action Only
  yield takeLatest("CUserInfo_sync", UserInfo);
}
function* updatePassword(payload) {
  try {
    yield put({ type: LOGIN_ACTION_LOADER, loader: true });
    const data = payload.data;

    const response = yield axios.post(`${base_url}changePassword`, data);

    if ((response.status = 200)) {
      if (response.data.success == "1") {
        showMessage({
          message: "Success",
          description: response.data.message,
          type: "success",
        });
        RootNavigation.navigate("Profile");
      } else {
        showMessage({
          message: "Error",
          description: response.data.message,
          type: "danger",
        });
      }
    } else {
    }
  } catch (error) {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  }
}
export function* watchupdatePassword() {
  // Take Last Action Only
  yield takeLatest("CupdatePassword_sync", updatePassword);
}
function* updatePasswordForgot(payload) {
  try {
    yield put({ type: LOGIN_ACTION_LOADER, loader: true });
    const data = payload.data;

    const response = yield axios.post(`${base_url}changeForgotPassword`, data);

    if ((response.status = 200)) {
      if (response.data.success == "1") {

        yield put({
          type: FORGOT_OTP_ACTION,
          data: { otp:"",email:"",id:""},
          // id: ,
        })
        showMessage({
          message: "Success",
          description: response.data.message,
          type: "success",
        });
        RootNavigation.navigate("SignIn");
      } else {
        showMessage({
          message: "Error",
          description: response.data.message,
          type: "danger",
        });
      }
    } else {
    }
  } catch (error) {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  }
}
export function* watchupdatePasswordForgot() {
  // Take Last Action Only
  yield takeLatest("CupdatePasswordForgot_sync", updatePasswordForgot);
}

function* updateProfile(payload) {
  try {
    yield put({ type: LOGIN_ACTION_LOADER, loader: true });
    const data = payload.data;

    const response = yield axios.post(`${base_url}update-profile`, data);
    
    if ((response.status = 200)) {
      if (response.data.success == "1") {
        yield put({
          type: LOGIN_ACTION,
          data: response.data.data[0],
          id: response.data.data[0].id,
        });
        RootNavigation.navigate("Profile");
      } else {
        showMessage({
          message: "Error",
          description: response.data.message,
          type: "danger",
        });
      }
    } else {
    }
  } catch (error) {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
    console.log(error)
  } finally {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  }
}
export function* watchupdateProfile() {
  // Take Last Action Only
  yield takeLatest("CupdateProfile_sync", updateProfile);
}

function* IsLogin(payload) {
  try {
    yield put({ type: IS_LOGIN_ACTION, is_login: 1 });
  } catch (error) {
    // yield put({type:LOGIN_ACTION_LOADER,loader:false})
  } finally {
    // yield put({type:LOGIN_ACTION_LOADER,loader:false})
  }
}
export function* watchIsLogin() {
  // Take Last Action Only
  yield takeLatest("Is_Login", IsLogin);
}
function* Logout(payload) {
  try {
    AsyncStorage.getAllKeys()
      .then((keys) => AsyncStorage.multiRemove(keys))
      .then(() => {
        Toast.show({
          type: ALERT_TYPE.SUCCESS,
          title: '',
          textBody: 'Account successfully logged out',
        })
      });
    yield put({ type: LOGIN_ACTION, data: {}, id: null });
    yield put({ type: IS_INTRO_ACTION });
    RNRestart.Restart();
  } catch (error) {
  } finally {
    yield put({ type: LOGIN_ACTION_LOADER, loader: false });
  }
}
// Watcher: Register
export function* watchLogout() {
  // Take Last Action Only
  yield takeLatest("CLogout_sync", Logout);
}

function* registration(payload) {
  try {
    yield put({ type: REGISTRATION_ACTION_LOADER, loader: true });
    const data = {
      full_name: payload.full_name,
      email: payload.email,
      password: payload.password,
      password_confirmation: payload.password_confirmation,
      gender:payload.gender,
      age:payload.age,
      weight_type:payload.weight_type,
      weight:payload.weight,
      height_type:payload.height_type,
      height:payload.height,
      goal:payload.goal,
      level:payload.level
    };
    
    const response = yield axios.post(`${base_url}processregistration`, data);

    if ((response.status = 200)) {
      if (response.data.success == "1") {
        // yield put({
        //   type: REGISTRATION_ACTION,
        //   data: response.data.data[0],
        //   id: response.data.data[0].id,
        // });
        yield put({
          type: REG_OTP_ACTION,
          data: {
            otp:"",
            email:"",
            customers_firstname: "",
            customers_lastname: "",
            phone: "",
            password: "",
            password_confirmation: "",
          },
          // id: ,
        });
         Toast.show({
          type: ALERT_TYPE.SUCCESS,
          title: 'Success',
          textBody: response.data.message,
        })
        RootNavigation.navigate("SignInScreen");
      } else {
        // showMessage({
        //   message: "Error",
        //   description: response.data.message,
        //   type: "danger",
        // });
        Toast.show({
          type: ALERT_TYPE.DANGER,
          title: 'Error',
          textBody: response.data.message,
        })
      }
    } else {
    }
  } catch (error) {
    yield put({ type: REGISTRATION_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: REGISTRATION_ACTION_LOADER, loader: false });
  }
}
export function* watchRegistration() {
  // Take Last Action Only
  yield takeLatest("Cregistration_sync", registration);
}

function* Question(payload) {
  try {
    yield put({ type: QUESTION_ACTION_LOADER, loader: true });
    const data = {
      customer_id: payload.customer_id,
    };
    const response = yield axios.post(`${base_url}api/comment-by-user`, data);

    if ((response.status = 200)) {
      if (response.data.status == "1") {
        yield put({ type: QUESTION_ACTION, data: response.data.data });
        // RootNavigation.navigate('Question');
      } else {
        showMessage({
          message: "Error",
          description: response.data.message,
          type: "danger",
        });
      }
    } else {
    }
  } catch (error) {
    yield put({ type: QUESTION_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: QUESTION_ACTION_LOADER, loader: false });
  }
}
export function* watchQuestion() {
  // Take Last Action Only
  yield takeLatest("CQuestion_sync", Question);
}

function* Wallet(payload) {
  try {
    yield put({ type: WALLET_ACTION_LOADER, loader: true });
    const data = {
      customer_id: payload.customer_id,
    };
    const response = yield axios.post(`${base_url}api/wallet`, data);

    if ((response.status = 200)) {
      if (response.data.status == "1") {
        yield put({ type: WALLET_ACTION, data: response.data.data });
        // RootNavigation.navigate('Wallet');
      } else {
        showMessage({
          message: "Error",
          description: response.data.message,
          type: "danger",
        });
      }
    } else {
    }
  } catch (error) {
    yield put({ type: WALLET_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: WALLET_ACTION_LOADER, loader: false });
  }
}
export function* watchWallet() {
  // Take Last Action Only
  yield takeLatest("CWallet_sync", Wallet);
}

function* IsIntro(payload) {
  try {
    yield put({ type: IS_INTRO_ACTION });
  } catch (error) {
    // yield put({type:WALLET_ACTION_LOADER,loader:false})
  } finally {
    // yield put({type:WALLET_ACTION_LOADER,loader:false})
  }
}
export function* watchIsIntro() {
  // Take Last Action Only
  yield takeLatest("CIsIntro_sync", IsIntro);
}
