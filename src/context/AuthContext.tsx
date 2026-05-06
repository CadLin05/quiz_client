//will set a user view based on if student or teacher
import { useEffect, useState } from 'react';
import {createContext, useContext} from 'react';
import type { user } from '../types/user';

type AuthContextType = {
    user: user | null;
    setUser: (user: user | null) => void;
};
export const AuthContext = createContext<AuthContextType | null>(null);

interface Props {
  children: React.ReactNode;
}

export const AuthProvider = (props: Props) => {
    const { children } = props;
    //const [user, setUser] = useState<user | null>(null); //default role
    const [user, setUser] = useState<user | null>(() => {
        const stored = localStorage.getItem("user");
        return stored ? JSON.parse(stored) : null;
    }); 
    useEffect(() => {
        if (user) {
            localStorage.setItem("user", JSON.stringify(user));
        } else {
            localStorage.removeItem("user");
            localStorage.removeItem("token"); // Clear token on logout too!
        }
    }, [user]);

    return(
        <AuthContext.Provider value ={{user, setUser}}>
            {children}
        </AuthContext.Provider>
    )
};

export const useAuth = () =>{
    const context = useContext(AuthContext);
      if (!context) throw new Error("useAuth must be used inside AuthProvider");
    return context;
};

//okay so maybe this is goign to be applied in quizcard