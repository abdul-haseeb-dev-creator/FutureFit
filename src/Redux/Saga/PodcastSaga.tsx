import { takeLatest, put, delay } from "redux-saga/effects";
import axios from "axios";
import {
  IS_INTRO_ACTION,
  PAYLOAD_ACTION,
  PAYLOAD_ACTION_LOADER,
  WORKOUT_ACTION,
  WORKOUT_ACTION_LOADER,
} from "../Type";
import * as RootNavigation from "../RootNavigation";
import { base_url } from "../../component/config";
import { ALERT_TYPE, Dialog, AlertNotificationRoot, Toast } from 'react-native-alert-notification';


function* Podcast(payload) {
  try {
    yield put({ type: PAYLOAD_ACTION_LOADER, loader: true });
    const data = {
      user_id: payload.user_id,
      search:payload.search,
      topic_id:payload.topic_id
    };
    const response = yield axios.post(`${base_url}podcasts`, data);
    if ((response.status = 200)) {
      if (response.data.success == 1) {
        console.log(response)
        yield put({
          type: PAYLOAD_ACTION,
          data: response.data.data,
        //   id: response.data.data[0].id,
        });
        // RootNavigation.navigate("Podcast");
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
    yield put({ type: PAYLOAD_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: PAYLOAD_ACTION_LOADER, loader: false });
  }
}
export function* watchPodcast() {
  // Take Last Action Only
  yield takeLatest("Cpodcast_sync", Podcast);
}

function* SavePodcast(payload) {
  try {
    // yield put({ type: PAYLOAD_ACTION_LOADER, loader: true });
    const data = {
      user_id: payload.user_id,
      podcast_id: payload.id,
    };
    const response = yield axios.post(`${base_url}toggleSavePodcast`, data);
    if ((response.status = 200)) {
      if (response.data.success == 1) {
        console.log(response)
        // yield put({
        //   type: PAYLOAD_ACTION,
        //   data: response.data.data,
        // //   id: response.data.data[0].id,
        // });
        // RootNavigation.navigate("Podcast");
        Toast.show({
          type: ALERT_TYPE.SUCCESS,
          title: 'success',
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
    yield put({ type: PAYLOAD_ACTION_LOADER, loader: false });
  } finally {
    yield put({ type: PAYLOAD_ACTION_LOADER, loader: false });
  }
}
export function* watchSavePodcast() {
  // Take Last Action Only
  yield takeLatest("CSavePodcast_sync", SavePodcast);
}


