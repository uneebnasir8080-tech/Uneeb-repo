import Footer from "./Components/Footer"
import Home from "./Components/Home"
import Login from "./Components/Login";
import Navbar from "./Components/Navbar"
import Register from "./Components/Register"
 import { Routes, Route } from 'react-router-dom';

function App() {
  return (
   <>
    
    <Routes>
       <Route path="/" element={<Home />} />
     <Route path="/register" element={<Register />} />
     <Route path="/login" element={<Login />} />
    </Routes>
    
  </>
  )
}

export default App
