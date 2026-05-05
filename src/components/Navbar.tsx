
import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {

  
  const { user, setUser } = useAuth();
  const navigate = useNavigate();



  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav>
      <div className = "navbar">
        {user && <span>{user.username}</span>}
        
        {user?.role === "student" &&(
            <>
            <NavLink to={"/dashboard"}>Dashboard</NavLink>
            <NavLink to={"/history"}>History</NavLink>
            </>
        )}
        {user?.role === "teacher" &&(   
            <>
            <NavLink to={"/dashboard"}>Dashboard</NavLink>
            <NavLink to={"/quiz/create"}>Create Quiz</NavLink>
            </>
        )}
        {}
        {user && <button onClick={logout}>Logout</button>}
      </div>
    </nav>
  );
}