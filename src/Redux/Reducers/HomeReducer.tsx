import { CHALLENGE_ACTION, CHALLENGE_ACTION_LOADER, HOME_ACTION, HOME_ACTION_LOADER, SETTING_ACTION, SETTING_ACTION_LOADER, WORKOUT_ACTION, WORKOUT_ACTION_LOADER } from "../Type";

const initialState ={
    loader : false,
    workoutLoader : false,
    settingLoader : false,
    challengeLoader : false,
    total_duration : 0,
    total_kcal : 0,
    podcasts : [],
    Workouts: [],
    savedWorkout: [],
    categories:[],
    challenges:[],
    challengeDetail:{},
    save_podcast:[],
}

const HomeReducer  = (state = initialState, action) => {
    switch (action.type){
        case HOME_ACTION_LOADER:{
                    return {...state,loader : action.loader};
        }
        case WORKOUT_ACTION_LOADER:{
                    return {...state,workoutLoader : action.loader};
        }
        case SETTING_ACTION_LOADER:{
                    return {...state,settingLoader : action.loader};
        }
        case CHALLENGE_ACTION_LOADER:{
                    return {...state,challengeLoader : action.loader};
        }
        case HOME_ACTION:{
                    return {
                        ...state,
                        total_duration : action?.data?.total_duration,
                        total_kcal : action?.data?.total_kcal,
                        podcasts : action?.data?.podcasts,
                        Workouts : action?.data?.Workouts,
                        savedWorkout : action?.data?.savedWorkout,
                    };
                    
        }
          case SETTING_ACTION:{
                    return {
                        ...state,
                        total_duration : action?.data?.total_duration,
                        total_kcal : action?.data?.total_kcal,
                        save_podcast : action?.data?.podcasts,
                        // Workouts : action?.data?.Workouts,
                        savedWorkout : action?.data?.savedWorkout,
                    };
                    
        }
        case WORKOUT_ACTION:{
                    return {
                        ...state,
                        savedWorkout : action?.data?.savedWorkout,
                        categories : action?.data.categories,
                        challenges : action?.data.challenges,
                    };
        }
        case CHALLENGE_ACTION:{
                    return {
                        ...state,
                        challengeDetail : action?.data,
                        // categories : action?.data.categories,
                        // challenges : action?.data.challenges,
                    };
        }
        default :{
            return state
        }
    }
}

export default HomeReducer