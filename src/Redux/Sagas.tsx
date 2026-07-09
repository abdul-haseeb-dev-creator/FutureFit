import { all, fork } from "redux-saga/effects";
import {
  watchIsIntro,
  watchIsLogin,
  watchLogin,
  watchLogout,
  watchRegistration,
  watchresetEmail,
  watchresetotp_forgot,
  watchresetotp_reg,
  watchupdatePassword,
  watchupdatePasswordForgot,
  watchUpdateProfile,
  watchupdateProfile,
  watchUpdateProfileImage,
  watchUpdateProfilePassword,
  watchUserInfo,
} from "./Saga/UserSaga";
import { watchChallengeDetail, watchHome, watchSetting, watchtoggleSaveChallengeRound, watchWorkout } from "./Saga/HomeSaga";
import { watchPodcast, watchSavePodcast } from "./Saga/PodcastSaga";
import { watchWorkoutCat, watchWorkoutDet, watchWorkoutRound, watchWorkoutRoundsave } from "./Saga/WorkoutSaga";

export function* rootSaga() {
  yield all([fork(watchLogin)]);
  yield all([fork(watchHome)])
  yield all([fork(watchIsLogin)]);
  yield all([fork(watchRegistration)]);
  yield all([fork(watchUserInfo)]);
  yield all([fork(watchupdateProfile)]);
  yield all([fork(watchresetEmail)]);
  yield all([fork(watchresetotp_forgot)]);
  yield all([fork(watchupdatePasswordForgot)]);
  yield all([fork(watchresetotp_reg)]);
  yield all([fork(watchLogout)]);
  yield all([fork(watchSavePodcast)]);
  yield all([fork(watchWorkout)])
  yield all([fork(watchPodcast)])
  yield all([fork(watchSetting)])
  yield all([fork(watchChallengeDetail)])
  yield all([fork(watchtoggleSaveChallengeRound)])
  yield all([fork(watchWorkoutCat)])
  yield all([fork(watchWorkoutDet)])
  yield all([fork(watchWorkoutRound)])
  yield all([fork(watchWorkoutRoundsave)])
  yield all([fork(watchUpdateProfile)])
  yield all([fork(watchUpdateProfileImage)])
  yield all([fork(watchUpdateProfilePassword)])
  
  yield all([fork(watchupdatePassword)])
}
