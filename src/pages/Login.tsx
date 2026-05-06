
import { useState } from "react";
import { loginUser } from "../api/auth";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";




export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const { setUser } = useAuth(); //once backend implemented
 
  const navigate = useNavigate();

  async function handleSubmit(event: React.SyntheticEvent) {//can change React.SubmitEvent if that is an issue
    event.preventDefault();
    
    try {
      
      const response = await loginUser({ username, password });
      if (response.token) {
        localStorage.setItem("token", response.token)
        //localStorage.setItem("user", JSON.stringify(response.user));
        navigate("/dashboard"); //directs to dashboard so that the navbar can re render
        console.log(localStorage.getItem("token")) // just logging to make sure client is recieving token
      }
      setMessage(response.message || "Login successful.");
      //setUser(Response.user);
      //setUser("student")
      
      setUser({
        id: response.id,
        username: response.username,
        role: response.role,
      })
      navigate("/dashboard")
      setUsername("");
      setPassword("");
    } catch (error: any ) {
      const errorMsg = error.response?.data?.message || "Login failed. Check your credentials.";
      setMessage(errorMsg);
      //setAuth(false);
    }
  }

  return (
    <div style= {{ padding: "1rem", fontFamily: "Arial, sans-serif" }} >
      <h1>Login</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          maxWidth: "300px",
        }}
      >
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>

      {message && <p style={{ marginTop: "1rem" }}>{message}</p>}
    </div>
  );
};





