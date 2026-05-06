import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { registerUser } from "../api/auth"; // Your fetch function
import type { user } from "../types/user";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"student"|"teacher">("student");// Default to student
  const [message, setMessage] = useState("");
  
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      // 1. Send exactly what the RegisterRequest interface expects
      const response = await registerUser({ username, password, role });

      // 2. Success logic (same as login)
        if(response.token){
        localStorage.setItem("token", response.token);
        localStorage.setItem("user", JSON.stringify({
        id: response.id,
            username: response.username,
        role: response.role
        }));

      setUser({
        id: response.id,
        username: response.username,
        role: response.role as user["role"],
      });

      navigate("/dashboard");
        } 
    }catch (error: unknown) {
      if (error instanceof Error) {
        setMessage(error.message);
      } else {
        setMessage("Registration failed.");
      }
    }
  };

  return (
    <div style={{ padding: "2rem" }} className="main-container">
      <h1>Create Account</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "300px" }}>
        
        <input 
          placeholder="Username" 
          value={username} 
          onChange={(e) => setUsername(e.target.value)} 
          required 
        />

        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />

        {/* 3. The Role Selection */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <label>I am a:</label>
          <select 
            value={role} 
            onChange={(e) => setRole(e.target.value as user["role"])}
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
          </select>
        </div>

        <button type="submit">Register</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}