import React from "react";
import { Link, NavLink } from "react-router-dom";
function Github() {
  return (
    <>
      <Link to="https://github.com/kevit-manan-patel" className="flex items-center">
        <img
          src="./src/assets/GithubLogo.jpg"
          className="mr-3 h-12"
          alt="Logo"
        />
      </Link>
    </>
  );
}

export default Github;
