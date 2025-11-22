//ssrc//pages//registerpage.js

import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";//import use navigate





function RegisterPage() {
    const [userName, setUserName ] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate(); //initiallize usenavigate

    const handleRegister = async () => {
     try{
        //send post request to backend for registreation

        await axios.post('http://localhost:5000/api/auth/register', { userName, email, password });

        alert('user registered successfully!');

        //after successful registration, redirect to the login page
        navigate('/login'); // redirect to login page
     } catch (error) {
        console.error('Error during registration',error);
        alert('Registration failed!');
     }
    };
    return (
        <div>

   <h2>Register</h2>
   <input
   placeholder="username"
   value={userName}
   onChange={(e) => setUserName(e.target.value)}
   />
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
    <button onClick={handleRegister}>Register</button>
        </div>
    );

}
export default RegisterPage;


























