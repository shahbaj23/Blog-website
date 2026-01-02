import { useEffect, useReducer } from "react";
import { AuthContext } from "./AuthContext";

const initialState = {
  user: null,
  users: [],
  error: null,
  success: false,
  avatar: null,
  bio: "",
};

const savedLocal = () => {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = JSON.parse(localStorage.getItem("authUser")) || null;
  return { ...initialState, user, users };
};

const reducer = (state, action) => {
  switch (action.type) {
    case "Register": {
      const { username, email, password, confirmPassword } = action.payload;

      const existEmail = state.users.find((u) => u.email === email);

      if (existEmail) {
        return { ...state, error: "Email is already exists.", success:false };
      }

      if (password.length < 8){
        return {...state, error: "Password must be more 8 char"}
      }

      if (password !== confirmPassword) {
        return { ...state, error: "Password do not match!", success: false };
      }

      const newUser = { username, email, password, isAuthor: false, avatar: null };

      return {
        ...state,
        users: [...state.users, newUser],
        error: null,
        success: true,
      };
    }

    case "Login": {
      const { email, password } = action.payload;

      const user = state.users.find(
        (u) => u.email === email && u.password === password
      );

      if (!user) {
        return { ...state, error: "Inavalid email or password!" };
      }

      return { ...state, user, error: null };
    }

    case "BECOME_AUTHOR":{
      const updatedUser = { ...state.user, isAuthor: true};

      const updatedUsers = state.users.map((u)=>
        u.email === state.user.email ? updatedUser : u
      )

      return {
        ...state, user: updatedUser, users: updatedUsers
      }
    }

    case "AVATAR" :{
      const updatedUser = { ...state.user, avatar: action.payload}

      const updatedUsers = state.users.map((u)=> 
        u.email === state.user.email ? updatedUser : u
      )

      return {
        ...state, user: updatedUser, users: updatedUsers
      }
    }

    case "UPDATE_BIO" : {
      const updatedUser = { ...state.user, bio: action.payload}
      const updatedUsers = state.users.map((u)=>
       u.email === state.user.email ? updatedUser : u
      );

      return {
        ...state, user: updatedUser, users: updatedUsers
      }
    }

    case "Logout":
      return {
        ...state,
        user: null,
      };
    default:
      return state;
  }
};

const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState, savedLocal);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(state.users));
    localStorage.setItem("authUser", JSON.stringify(state.user));
  }, [state.users, state.user]);

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
