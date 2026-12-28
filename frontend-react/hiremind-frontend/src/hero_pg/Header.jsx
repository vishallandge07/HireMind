import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../auth/AuthProvider";
import { useContext } from "react";

const Header = () => {
  const { isLoggedIn, setisLoggedIn } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    setisLoggedIn(false);
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setisLoggedIn(false);
    navigate("/");
  };

  return (
    <>
      <nav>
        <h1 className="web-name">HIREMIND</h1>
        <div>
          {isLoggedIn ? (
            <button className="logout-button" onClick={handleLogout}>LOGOUT!</button>
          ) : (
            <>
              <Link className="login-button" to="/login">LOGIN!</Link>
              <Link className="signin-button" to="/register">SIGN UP!</Link>
            </>
          )}
        </div>
      </nav>
    </>
  );
};

export default Header;