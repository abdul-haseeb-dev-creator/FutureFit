import { HOME_ACTION, HOME_ACTION_LOADER, PAYLOAD_ACTION, PAYLOAD_ACTION_LOADER, WORKOUT_ACTION, WORKOUT_ACTION_LOADER } from "../Type";

const initialState ={
    loader : false,
    data : [],
    detail : {},
    Topics : [],
    podcasts : [],
    Workouts: [],
    savedWorkout: [],
    categories:[],
    challenges:[]
}

const PodcastReducer  = (state = initialState, action) => {
    switch (action.type){
        case PAYLOAD_ACTION_LOADER:{
                    return {...state,loader : action.loader};
        }
        
        case PAYLOAD_ACTION:{
                    return {
                        ...state,
                        data : action?.data?.data,
                        Topics : action?.data?.Topics,
                    };
        }
        default :{
            return state
        }
    }
}

export default PodcastReducer