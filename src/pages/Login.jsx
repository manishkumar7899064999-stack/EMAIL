//src/pages/loginpage.js

import axios from "axios";
import { useState } from "react"
import { useNavigate } from "react-router-dom";



function Login() {
    const [email, setEmail] = useState("");
    const [ password, setPassword] = useState("");

    const navigate = useNavigate();

    //-------------------------------------
    //login function
    //-------------------------------------
    const handleLogin = async () => {
        try{
            const response = await axios.post("http://localhost:5000/api/auth/login",
                { email, password}
            );

            console.log(response)
            alert("Login sucessful");
            navigate("/home");
        } catch (error) {
          
            console.error("Login failed", error);
            alert("Failed to login");

    }
};

//-----------------------------------
//forgot password function (send otp)
//----------------------------------

const handleForgotPassword = async () => {
  if (!email) {
    alert("Please enter your email first");
    return;

  }
  try {
    await axios.post("http://localhost:5000/api/auth/forgot-password", {
        email,
    });
    alert("OTP sent to your email");

    //navigate to otp verification page and pass the email
    navigate("/verify-otp", { state: { email } });

  }
  catch (error) {
    console.error("Failed to send OTP", error);
    alert("Failed to send OTP");

  }
}
return (
    <div>
        <h2>Login</h2>
      
   <input
   placeholder="Email"
   value={email}
   onChange={(e) => setEmail(e.target.value)}
   />
   <br />
   <input
    type="password"
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    />
    <br />
    <button onClick={handleLogin}>Login</button>
    <br></br>
    {/* forgot password*/}
    <button onClick={handleForgotPassword}
    style={{background: "none", border:"none", color: "blue", cursor:"pointer"}} > Forgot Password?</button>
        </div>
    );
  }

export default Login;




