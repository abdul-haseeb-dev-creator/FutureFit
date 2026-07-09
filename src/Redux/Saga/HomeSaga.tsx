import { takeLatest, put, delay } from "redux-saga/effects";
import axios from "axios";
import {
  IS_INTRO_ACTION,
  IS_HOME_ACTION,
  HOME_ACTION,
  HOME_ACTION_LOADER,
  WORKOUT_ACTION,
  WORKOUT_ACTION_LOADER,
  SETTING_ACTION_LOADER,
  SETTING_ACTION,
  CHALLENGE_ACTION_LOADER,
  CHALLENGE_ACTION,
} from "../Type";
import * as RootNavigation from "../RootNavigation";
import { base_url } from "../../component/config";
import { ALERT_TYPE, Dialog, AlertNotificationRoot, Toast } from 'react-native-alert-notification';


function* Home(payload) {
  try {
    yield put({ type: HOME_ACTION_LOADER, loader: true });
    console.log(payload.user_id, 'payload.user_id')
    const data = {
      user_id: payload.user_id
    };
    const response = yield axios.post(`${base_url}home`, data);
    if ((response.status = 200)) {
      if (response.data.success == 1) {
        console.log(response)
        yield put({
          type: HOME_ACTION,
          data: response.data.data,
          //   id: response.data.data[0].id,
        });
        // RootNavigation.navigate("Home");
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
    yield put({ type: HOME_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: HOME_ACTION_LOADER, loader: false });
  }
}
export function* watchHome() {
  // Take Last Action Only
  yield takeLatest("Chome_sync", Home);
}


function* Workout(payload) {
  try {
    yield put({ type: WORKOUT_ACTION_LOADER, loader: true });
    console.log(payload.user_id, 'payload.user_id')
    const data = {
      user_id: payload.user_id
    };
    const response = yield axios.post(`${base_url}Workouts`, data);
    if ((response.status = 200)) {
      if (response.data.success == 1) {
        console.log(response)
        yield put({
          type: WORKOUT_ACTION,
          data: response.data.data,
          //   id: response.data.data[0].id,
        });
        // RootNavigation.navigate("Workout");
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
    yield put({ type: WORKOUT_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: WORKOUT_ACTION_LOADER, loader: false });
  }
}
export function* watchWorkout() {
  // Take Last Action Only
  yield takeLatest("Cworkout_sync", Workout);
}

function* Setting(payload) {
  try {
    yield put({ type: SETTING_ACTION_LOADER, loader: true });
    console.log(payload.user_id, 'payload.user_id')
    const data = {
      user_id: payload.user_id
    };
    const response = yield axios.post(`${base_url}settings`, data);
    if ((response.status = 200)) {
      if (response.data.success == 1) {
        // alert('a')

        console.log(response.data.data)
        yield put({
          type: SETTING_ACTION,
          data: response.data.data,
          //   id: response.data.data[0].id,
        });
        // RootNavigation.navigate("Setting");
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
    yield put({ type: SETTING_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: SETTING_ACTION_LOADER, loader: false });
  }
}
export function* watchSetting() {
  // Take Last Action Only
  yield takeLatest("Csetting_sync", Setting);
}

function* ChallengeDetail(payload) {
  try {
    yield put({ type: CHALLENGE_ACTION_LOADER, loader: true });
    console.log(payload.user_id, 'payload.user_id')
    const data = {
      user_id: payload.user_id,
      id: payload.id
    };

    const response = yield axios.post(`${base_url}challengeRound`, data);
    // alert('a')

    if ((response.status = 200)) {
      if (response.data.success == 1) {
        // alert('a')

        console.log(response.data.data)
        yield put({
          type: CHALLENGE_ACTION,
          data: response.data.data,
          //   id: response.data.data[0].id,
        });
        // RootNavigation.navigate("ChallengeDetail");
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
    yield put({ type: CHALLENGE_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: CHALLENGE_ACTION_LOADER, loader: false });
  }
}
export function* watchChallengeDetail() {
  // Take Last Action Only
  yield takeLatest("Cchallenge_sync", ChallengeDetail);
}


function* toggleSaveChallengeRound(payload) {
  try {
    yield put({ type: CHALLENGE_ACTION_LOADER, loader: true });
    console.log(payload.user_id, 'payload.user_id')
    const data = {
      user_id: payload.user_id,
      id: payload.id,
      challenge_round_id: payload.challenge_round_id
    };

    const response = yield axios.post(`${base_url}toggleSaveChallengeRound`, data);

    if ((response.status = 200)) {
      if (response.data.success == 1) {

        const response2 = yield axios.post(`${base_url}challengeRound`, data);
        // alert('a')

        if ((response2.status = 200)) {
          if (response2.data.success == 1) {
            // alert('a')

            console.log(response2.data.data)
            yield put({
              type: CHALLENGE_ACTION,
              data: response2.data.data,
              //   id: response2.data.data[0].id,
            });
            // RootNavigation.navigate("ChallengeDetail");
          } else {
            // showMessage({
            //   message: "Error",
            //   description: response2.data.message,
            //   type: "danger",
            // });
            Toast.show({
              type: ALERT_TYPE.DANGER,
              title: 'Error',
              textBody: response2.data.message,
            })
          }
        } else {
        }
      }
    } else {

    }
  } catch (error) {

    console.log(error)
    yield put({ type: CHALLENGE_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: CHALLENGE_ACTION_LOADER, loader: false });
  }
}
export function* watchtoggleSaveChallengeRound() {
  // Take Last Action Only
  yield takeLatest("CSaveChallengeRound_sync", toggleSaveChallengeRound);
}