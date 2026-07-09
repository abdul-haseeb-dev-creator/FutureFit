import { HOME_ACTION, HOME_ACTION_LOADER, WORKOUT_CAT_ACTION, WORKOUT_CAT_ACTION_LOADER, WORKOUT_ACTION, WORKOUT_ACTION_LOADER, WORKOUT_DET_ACTION, WORKOUT_DET_ACTION_LOADER, WORKOUT_ROUND_ACTION_LOADER, WORKOUT_ROUND_ACTION } from "../Type";

const initialState ={
    loader : false,
    detail_loader : false,
    round_loader : false,
    data : [],
    detail : {},
    round_detail : {},
    level : [],
    podcasts : [],
    Workouts: [],
    savedWorkout: [],
    categories:[],
    challenges:[]
}

const WorkoutReducer  = (state = initialState, action) => {
    switch (action.type){
        case WORKOUT_CAT_ACTION_LOADER:{
                    return {...state,loader : action.loader};
        }
        case WORKOUT_DET_ACTION_LOADER:{
                    return {...state,detail_loader : action.loader};
        }
        case WORKOUT_ROUND_ACTION_LOADER:{
                    return {...state,round_loader : action.loader};
        }
        
        case WORKOUT_CAT_ACTION:{
                    return {
                        ...state,
                        data : action?.data?.data,
                        level : action?.data?.level,
                    };
        }
        case WORKOUT_DET_ACTION:{
                    return {
                        ...state,
                        detail : action?.data,
                        // level : action?.data?.level,
                    };
        }
        case WORKOUT_ROUND_ACTION:{
                    return {
                        ...state,
                        round_detail : action?.data,
                        // level : action?.data?.level,
                    };
        }
        default :{
            return state
        }
    }
}

export default WorkoutReducer