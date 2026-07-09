import { combineReducers } from "redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { persistStore, persistReducer } from "redux-persist";
import UserReducer from "./Reducers/UserReducer";
import HomeReducer from "./Reducers/HomeReducer";
import PodcastReducer from "./Reducers/PodcastReducer";
import WorkoutReducer from "./Reducers/WorkoutReducer";
const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  whitelist: ["user"],
};
const rootReducer = combineReducers({
  user: UserReducer,
  home:HomeReducer,
  podcast:PodcastReducer,
  workout:WorkoutReducer
});

export default rootReducer;
