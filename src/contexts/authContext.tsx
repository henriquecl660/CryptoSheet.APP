import { ReactNode, createContext, useState } from "react";

interface AuthProviderProps{
    children: ReactNode
}

type AuthContextData = {
    handleInfoUser: ({name, uuid, accessToken, refreshToken, signed} : UserProps) => void;
}

export interface UserProps{
    name: string | null,
    uuid: string | null,
    accessToken: string | null,
    refreshToken: string | null,    
    signed: boolean | null   
}

export const AuthContext = createContext({} as AuthContextData)

function AuthProvider({ children }: AuthProviderProps){
    const [user, setUser] = useState<UserProps | null>(null)

function handleInfoUser({name, uuid, accessToken, refreshToken, signed} : UserProps){
    setUser({
        name,
        uuid,
        accessToken,
        refreshToken,
        signed
    })
    console.log(`user: ${user}`)
    localStorage.setItem('user', JSON.stringify(user))
    console.log(`handleInfoUser ${localStorage.getItem('user')}`)
}


    return(
        <AuthContext.Provider 
        value={{
             handleInfoUser
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider;