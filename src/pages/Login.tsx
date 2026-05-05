
import { useState } from "react";
//import { loginUser } from "../api/auth";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const { setUser } = useAuth(); //once backend implemented
 
  const navigate = useNavigate();

  async function handleSubmit(event: React.SubmitEvent) {//can change React.SubmitEvent if that is an issue
    event.preventDefault();
    
    try {
      /*
      uncomment once backend in
      const response = await loginUser({ username, password });
      if (response.token) {
        localStorage.setItem("token", response.token)
        localStorage.setItem("user", JSON.stringify(response.user));
        navigate("/dashboard"); //directs to dashboard so that the navbar can re render
        console.log(localStorage.getItem("token")) // just logging to make sure client is recieving token
      }
      setMessage(response.message || "Login successful.");*/
      //setUser(Response.user);
      //setUser("student")

      /*testing purposes */
      
      setUser({
        id: 1,
        username: "test",
        role: "teacher",
      })
      navigate("/dashboard")
      setUsername("");
      setPassword("");
    } catch (error) {
      setMessage("Login failed.");
      //setAuth(false);
    }
  }

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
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





