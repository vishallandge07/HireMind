import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../auth/AuthProvider";
import { useContext } from "react";

const Header = () => {

  return (
    <>
      <nav>
        <h1 className="web-name">HIREMIND</h1>
        <div>   
            <Link className="login-button" to="/login">LOGIN!</Link>
            <Link className="signin-button" to="/register">SIGN UP!</Link>           
        </div>
      </nav>
    </>
  );
};

export default Header;