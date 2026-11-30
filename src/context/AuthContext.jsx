import { createContext, useState } from "react";
import Cookies from "universal-cookie";
const cookies = new Cookies()

export const AuthContext = createContext()

export const AuthContextProvider = ({children}) => {
  const [isAuth, setIsAuth] = useState(cookies.get("auth-token"))

  return(
    <AuthContext.Provider value={{isAuth, setIsAuth}}>
        {children}
    </AuthContext.Provider>
  )
  
}