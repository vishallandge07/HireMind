import React, {useState} from "react";
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from "react-router-dom";

const Register = () => {

    const navigate = useNavigate()

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [errors, setErros] = useState({})
    const [success, setSuccess] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleRegistration = async (e) => {
        e.preventDefault();
        setLoading(true)
        const userData = { username, email, password}

        try{
            const response = await axios.post('http://127.0.0.1:8000/api/accounts/register/', userData)
            console.log('response data', response.data)
            console.log('Successful!')
            setErros({})
            setSuccess(true)
        }catch(error){
            
            if (error.response) {
                console.log("Status:", error.response.status);
                console.log("Backend errors:", error.response.data);
            } else {
                console.log("Error:", error.message);
            }

        }finally{
            setLoading(false)
        }
    }

    const handlehome = () => {
        navigate('/')
    }



    return (
        <>
            <div className="container register-container">
                <div className="row justify-content-center w-100">
                    <div className="col-md-6">

                        <h2 className="text-light text-center mb-4">
                            Become a Member! 👦🏻
                        </h2>
                        <form onSubmit={handleRegistration}>

                            <div className="mb-3">
                                <input type="text" className="form-control" placeholder="Enter username" value={username} onChange={(e) => setUsername(e.target.value)}/>
                                <small>{errors.username && <div className="text-danger">{errors.username}</div>}</small>
                            </div>
                            
                            <div className="mb-3">
                                <input type="email" className="form-control mb-3" placeholder="Enter gmail:- abc@gmail.com" value={email}onChange={(e) => setEmail(e.target.value)}/>
                            </div>

                            <div className="mb-3">
                                <input type="password" className="form-control mb-3" placeholder="Enter Password:- 123abc@" value={password} onChange={(e) => setPassword(e.target.value)}/>
                                <small>{errors.password && <div className="text-danger">{errors.password}</div>}</small>
                            </div>

                            {success && <div className="alert alert-success">Registration Successful!</div>}

                            {loading ? (
                                <button type="submit" className="btn register-button" disabled><FontAwesomeIcon icon={faSpinner} spin /> Please Wait!!</button>
                                
                             ) : (
                                <button type="submit" className="btn register-button">SIGN UP!</button>
                                
                            )}

                            <div className="gobackhome">
                                <button type="button" onClick={handlehome}>Go Back!</button>
                            </div>
                            
                        </form>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Register