import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const registerUser = async (event) => {
  event.preventDefault();
  try {
    const res = await axios.post('http://localhost:3000/api/register', formData);
    alert("Registration Successful")
    navigate('/login')
    console.log("Registration Successful:", res.data);
  } catch (err) {
    console.error("Registration Error:", err);
  }
};
  

  

  return (
    <div >

      <header >
        <h1 >
          Register
        </h1>
      </header>
      <main >
        <div >
          <h2 >
            Register
          </h2>
          <form onSubmit={registerUser} >
            <div>
              <label >
                Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>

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

            <div >
              <button
                type="submit"
              >
                Register
              </button>

            </div>

          </form>

          <p >
            <Link
              to="/login"
            >
              Login
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Register;
