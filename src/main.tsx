
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/Home.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import History from "./pages/History.tsx"
import CreateQuiz from "./pages/CreateQuiz.tsx";
import Login from "./pages/Login.tsx"
import Register from "./pages/Register.tsx"
import TakeQuiz from "./pages/TakeQuiz.tsx";
//import NavBar from  when ready
import {AuthProvider} from "./context/AuthContext.tsx";
import Navbar from "./components/Navbar.tsx";
import EditQuiz from "./pages/EditQuiz.tsx"
createRoot(document.getElementById("root")!).render( //implement navbar later
  <StrictMode>
    <AuthProvider>
    <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path ="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path ="/History" element={<History/>}/>
          
          <Route path="/quiz/:id/edit" element={<EditQuiz />} />
          <Route path="/quiz/:id" element={<TakeQuiz />} />
          <Route path="/quiz/create" element={<CreateQuiz />} />
          
        </Routes>
      
    </BrowserRouter>
    </AuthProvider>
  </StrictMode>,
);
//<Route path="/quiz/:id/view" element={<ViewQuiz />} />