import { createContext, useReducer } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

const initialState = {
  user: null,
  isLogin: false,
  error:null,
};

const authFnc = (state, action) => {
    switch(action.type){
        case 'login':
            return({...state, user:action.payload, isLogin:true, error:null});
        case 'logout':
            return({...state, user:null, isLogin:false, error:null});
        case 'error':
            return({...state, error:action.payload});
        default:
            throw new Error("Case not match");
    }
}

const FAKE_USER = {
  name: "Jack",
  email: "jack@example.com",
  password: "123",
  avatar: "https://i.pravatar.cc/100?u=zz",
};

const AuthProvider = ({ children }) => {
  const [authState, dispatch] = useReducer(authFnc, initialState);

  function login(username, password) {
    if(username === FAKE_USER.email && password === FAKE_USER.password){
        dispatch({type:'login', payload:FAKE_USER});
    }else{
        dispatch({type:'error', payload:"Id or pass is incorrect"});
    }
  }
  function logout() {
    dispatch({type:"logout"});
  }
  return <AuthContext.Provider value={{login, logout, authState}}>{children}</AuthContext.Provider>;
};

export { AuthProvider, AuthContext };
