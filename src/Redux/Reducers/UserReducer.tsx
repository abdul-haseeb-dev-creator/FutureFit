import {FORGOT_OTP_ACTION, IS_INTRO_ACTION, IS_LOGIN_ACTION, LOGIN_ACTION, LOGIN_ACTION_LOADER, QUESTION_ACTION, QUESTION_ACTION_LOADER, REG_OTP_ACTION, REGISTRATION_ACTION, REGISTRATION_ACTION_LOADER, SETTING_ACTION, WALLET_ACTION, WALLET_ACTION_LOADER,} from "../Type"

const initialState ={
    loader : false,
    reg_loader : false,
    question_loader : false,
    question : [],
    user_data: {},
    wallet_data: {},
    otp_forgot: {
        otp:"",
        email:"",
        id:""
    },
    otp_reg: {
        otp:"",
        email:"",
        customers_firstname: "",
        customers_lastname: "",
        phone: "",
        password: "",
        password_confirmation: "",
    },
    user_id:null,
    is_intro:false,
    is_login:1
}

const UserReducer  = (state = initialState, action) => {
    switch (action.type){
        case LOGIN_ACTION_LOADER:{
            return {...state,loader : action.loader};
        }
        case LOGIN_ACTION :{
            return {...state, user_data: action.data,user_id:action.id};
        }
        case SETTING_ACTION :{
            return {...state, user_data: action?.data?.user};
        }
        case IS_LOGIN_ACTION :{
            return {...state, is_login: action.is_login};
        }
        case REGISTRATION_ACTION_LOADER:{
            return {...state,reg_loader : action.loader};
        }
        case REGISTRATION_ACTION :{
            return {...state, user_data: action.data,user_id:action.id};
        }
        case QUESTION_ACTION_LOADER:{
            return {...state,question_loader : action.loader};
        }
        case QUESTION_ACTION :{
            return {...state, question: action.data};
        }
        case WALLET_ACTION_LOADER:{
            return {...state,question_loader : action.loader};
        }
        case WALLET_ACTION :{
            return {...state, wallet_data: action.data};
        }
        case IS_INTRO_ACTION :{
            return {...state, is_intro: true};
        }
        case FORGOT_OTP_ACTION :{
            return {...state, otp_forgot: {...action.data}};
        }
        case REG_OTP_ACTION :{
            return {...state, otp_reg: {...action.data}};
        }
        default :{
            return state
        }
    }
}

export default UserReducer;