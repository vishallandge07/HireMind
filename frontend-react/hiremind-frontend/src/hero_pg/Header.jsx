import { Link } from "react-router-dom";


const Header = () => {
  return (
    <>  
        <nav>
            <h1 className="web-name">HIREMIND</h1>
            <div>
                <Link className="login-button" to={'/login'}>LOGIN!</Link>
                <Link className="signin-button" to={'/register'}>SIGN UP!</Link>
            </div>
        </nav>
    </>
  );
}

export default Header