import { ReactNode, useContext } from "react";
import { AuthContext, UserProps } from "../contexts/authContext";
import { Navigate } from "react-router-dom";

interface PrivateProps{
    children: ReactNode
}

export function Private({ children } : PrivateProps): any{
  const UserPropsEmpty:UserProps = {
    name:  null,
    uuid:  null,
    accessToken: null,
    refreshToken: null,    
    signed: false  
  }
  const localStorageItem = localStorage.getItem('user') != null?  JSON.parse(localStorage.getItem('user')!) : UserPropsEmpty;
  const user:UserProps = localStorageItem;
  const userData:any = user == null? null: user

    if(!userData.signed){
        return <Navigate to="/"></Navigate>
    }

    return children
}
