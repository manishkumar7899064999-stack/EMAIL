
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import RegisterPage from "./pages/Register";
import VerifyOtpPage from "./pages/VerifyOtpPage";
import ResetPasswordPage from "./pages/ResetPassword";
const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<RegisterPage/>} />
        <Route path="/login" element={<Login/>} />

        <Route path="/verify-otp" element={<VerifyOtpPage/>} />
        <Route path="/reset-password" element={<ResetPasswordPage/>} />
        <Route path="/home" element={<Home/>} />

      </Routes>
    
     
    </div>
  )
}

export default App
