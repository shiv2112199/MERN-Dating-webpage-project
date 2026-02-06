import React from "react";
import { Link } from "react-router-dom";
const LandingPage = () => {
  return (
    <div >

      <header >

        <h1 >
          Online Dating Website
        </h1>

      </header>
      <main >
        <div >
          <Link
            to="/login"
          >
            Login
          </Link>
          <br/>
          <Link
            to="/register"
          >
            Register
          </Link>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
