import axios from 'axios';
import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./Signup.css";
const Signup = () => {
        const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleSignUp=async(e)=>{
        e.preventDefault();
        const res=await axios.post("http://localhost:4000/api/auth/register", { name, email, password })
         setMessage(" Signup successful! Redirecting to login...");
            setTimeout(() => navigate("/login"), 2000);
    }
  return (
    
    <div className='signup'>
          <h2>Signup</h2>
        <form onSubmit={handleSignUp}>
              <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit">Signup</button>
        </form>
        <p>Already have an account? <a href="/">Login</a></p>
    </div>
  )
}

export default Signup