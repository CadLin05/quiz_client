import type { user } from "./user.ts";

export interface RegisterRequest {
  username: string;
  password: string;

  role: "student" | "teacher";
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthResponse extends user{
  message: string;
  token?: string;
}

//creating an interface to check if logged in
//dont need anymore cause of context so remove
export interface AuthState{
  loggedIn: boolean;
}


export interface error{
  message: string;
}
