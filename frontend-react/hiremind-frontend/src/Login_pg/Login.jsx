import React, {useContext, useState} from "react"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../auth/AuthProvider";


const Login = () => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const [errors, setError]  = useState('')
  const {isLoggedIn, setisLoggedIn} = useContext(AuthContext)

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true)
    const userData = { username, password}
    
    try{
      const response = await axios.post('http://127.0.0.1:8000/api/accounts/token/', userData)
      localStorage.setItem('accessToken', response.data.access)
      localStorage.setItem('refreshToken', response.data.refresh)
      setisLoggedIn(true)
      navigate('/dashboard')
    } catch(error) {
      console.error('Invalid Credentials!')
      setError("Invalid Credentials!")
    } finally{
        setLoading(false)
    }
  }
  const handleback = () => {
    navigate('/')
  }
  
  return (
      <>
          <div className="container register-container">
              <div className="row justify-content-center w-100">
                  <div className="col-md-6">

                      <h2 className="text-light text-center mb-4">
                          Login to get Thrill! 👦🏻
                      </h2>
                      <form onSubmit={handleLogin}>

                          <div className="mb-3">
                              <input type="text" className="form-control" placeholder="Enter username" value={username} onChange={(e) => setUsername(e.target.value)}/>
                          </div>

                          <div className="mb-3">
                              <input type="password" className="form-control mb-3" placeholder="Enter Password:- 123abc@" value={password} onChange={(e) => setPassword(e.target.value)}/>
                          </div>
                          {errors && <div className="text-danger">{errors}</div>}

                          {loading ? (
                              <button type="submit" className="btn register-button" disabled><FontAwesomeIcon icon={faSpinner} spin /> Please Wait!!</button>
                              
                            ) : (
                              <button type="submit" className="btn register-button">Login!</button>
                              
                          )}
                          <div className="goback">
                            <button type="button" onClick={handleback}>Go Back!</button>
                          </div>

                      </form>
                  </div>
              </div>
          </div>
      </>
  );
}

export default Login