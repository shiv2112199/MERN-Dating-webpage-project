import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate()
  const loginUser = async (event) => {
        event.preventDefault();
        
        try {
            const res = await fetch('http://localhost:3000/api/login', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            })
            const data = await res.json()
            
            if (data.success) {
                localStorage.setItem('token', data.token)
                localStorage.setItem('userEmail', formData.email)
                console.log("Login successful!")
                alert("Login Successfully!")
                
                setFormData({
                    email: "",
                    password: ""
                })
            } else {
                console.log(data.message || "Login failed")
                alert("Invalid user or password")
                return;
            }
            navigate("/alluser")
        }
        catch (err) {
            console.log(err)
        }
    }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  

  return (
    <div >

      <header >
        <h1 >
          Login 
        </h1>
      </header>
      <main >
        <div >
          <h2 >
            Login
          </h2>
          <form onSubmit={loginUser} >
            <div>
              <label >
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label >
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                required
              />
            </div>
            <button
              type="submit"
            >
              Login
            </button>
          </form>
          <p >
            <Link
              to="/register"
            >
              Register
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Login;
