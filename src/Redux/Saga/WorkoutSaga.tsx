import { takeLatest, put, delay } from "redux-saga/effects";
import axios from "axios";
import {
  IS_INTRO_ACTION,
  WORKOUT_CAT_ACTION,
  WORKOUT_CAT_ACTION_LOADER,
  WORKOUT_ACTION,
  WORKOUT_ACTION_LOADER,
  WORKOUT_DET_ACTION_LOADER,
  WORKOUT_DET_ACTION,
  WORKOUT_ROUND_ACTION_LOADER,
  WORKOUT_ROUND_ACTION,
} from "../Type";
import * as RootNavigation from "../RootNavigation";
import { base_url } from "../../component/config";
import { ALERT_TYPE, Dialog, AlertNotificationRoot, Toast } from 'react-native-alert-notification';


function* WorkoutCat(payload) {
  try {
    yield put({ type: WORKOUT_CAT_ACTION_LOADER, loader: true });
    const data = {
      category_id: payload.category_id,
      search: payload.search,
      level_id: payload.level_id
    };
    const response = yield axios.post(`${base_url}workoutsByCategories`, data);
    if ((response.status = 200)) {
      if (response.data.success == 1) {
        console.log(response)
        yield put({
          type: WORKOUT_CAT_ACTION,
          data: response.data.data,
          //   id: response.data.data[0].id,
        });
        // RootNavigation.navigate("WorkoutCat");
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
    yield put({ type: WORKOUT_CAT_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: WORKOUT_CAT_ACTION_LOADER, loader: false });
  }
}
export function* watchWorkoutCat() {
  // Take Last Action Only
  yield takeLatest("CWorkoutCat_sync", WorkoutCat);
}

function* WorkoutDet(payload) {
  try {
    yield put({ type: WORKOUT_DET_ACTION_LOADER, loader: true });
    const data = {
      id: payload.id,
      user_id: payload.user_id
    };
    const response = yield axios.post(`${base_url}workoutsDetail`, data);
    if ((response.status = 200)) {
      if (response.data.success == 1) {
        console.log(response)
        yield put({
          type: WORKOUT_DET_ACTION,
          data: response.data.data,
          //   id: response.data.data[0].id,
        });
        // RootNavigation.navigate("WorkoutDet");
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
    yield put({ type: WORKOUT_DET_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: WORKOUT_DET_ACTION_LOADER, loader: false });
  }
}
export function* watchWorkoutDet() {
  // Take Last Action Only
  yield takeLatest("CWorkoutDet_sync", WorkoutDet);
}

function* WorkoutRound(payload) {
  try {
    yield put({ type: WORKOUT_ROUND_ACTION_LOADER, loader: true });
    const data = {
      id: payload.id,
      user_id: payload.user_id
    };
    const response = yield axios.post(`${base_url}workoutsRound`, data);
    if ((response.status = 200)) {
      if (response.data.success == 1) {
        console.log(response)
        yield put({
          type: WORKOUT_ROUND_ACTION,
          data: response.data.data,
          //   id: response.data.data[0].id,
        });
        // RootNavigation.navigate("WorkoutRound");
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
    yield put({ type: WORKOUT_ROUND_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: WORKOUT_ROUND_ACTION_LOADER, loader: false });
  }
}
export function* watchWorkoutRound() {
  // Take Last Action Only
  yield takeLatest("CWorkoutRound_sync", WorkoutRound);
}


function* WorkoutRoundsave(payload) {
  try {
    yield put({ type: WORKOUT_ROUND_ACTION_LOADER, loader: true });
    // const data = {
    //   id: payload.id,
    //   user_id:payload.user_id
    // };
    const response = yield axios.post(`${base_url}toggleSaveRound`, {
      round_id: payload.round_id,
      user_id: payload.user_id
    });
    if ((response.status = 200)) {
      if (response.data.success == 1) {
        const response2 = yield axios.post(`${base_url}workoutsRound`, {
          id: payload.schedule_id,
          user_id: payload.user_id
        });
        if ((response2.status = 200)) {
          if (response2.data.success == 1) {
            console.log(response2)
            yield put({
              type: WORKOUT_ROUND_ACTION,
              data: response2.data.data,
              //   id: response.data.data[0].id,
            });
            // RootNavigation.navigate("WorkoutRoundsave");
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
        const response3 = yield axios.post(`${base_url}workoutsDetail`, {
          id: payload.workout_id,
          user_id: payload.user_id
        });
        if ((response3.status = 200)) {
          if (response3.data.success == 1) {
            yield put({
              type: WORKOUT_DET_ACTION,
              data: response3.data.data,
              //   id: response3.data.data[0].id,
            });
            // RootNavigation.navigate("WorkoutDet");
          } else {
            // showMessage({
            //   message: "Error",
            //   description: response3.data.message,
            //   type: "danger",
            // });
            Toast.show({
              type: ALERT_TYPE.DANGER,
              title: 'Error',
              textBody: response3.data.message,
            })
          }
        } else {
          Toast.show({
            type: ALERT_TYPE.DANGER,
            title: 'Error',
            textBody: response2.data.message,
          })
        }
      } else {

      }
    }else{

    }
    } catch (error) {
      console.log(error)
      yield put({ type: WORKOUT_ROUND_ACTION_LOADER, loader: false });
    } finally {
      yield put({ type: WORKOUT_ROUND_ACTION_LOADER, loader: false });
    }
  }
export function* watchWorkoutRoundsave() {
    // Take Last Action Only
    yield takeLatest("CWorkoutRoundsave_sync", WorkoutRoundsave);
  }


