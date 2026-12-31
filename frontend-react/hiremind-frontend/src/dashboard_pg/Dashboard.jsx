import React, {useContext, useState ,useEffect} from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../auth/AuthProvider";
import axiosInstance from "../AxiosInstance";
import { faSpinner } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


const Dashboard = () => {
    const navigate = useNavigate()

    const [resume, setResume] = useState(null);
    const [targetedRole, setTargetedRole] = useState("");
    const [yoe, setYoe] = useState("");
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    
    
    const {setisLoggedIn} = useContext(AuthContext);

    useEffect(() => {
        const fetchprotectedData = async () => {
            try{
                const response = await axiosInstance.get('/protected-view/')
                console.log('Success', response.data)
            }catch(error){
                console.error('Error in fetching data!', error)
            }
        }
        fetchprotectedData();
    }, [])

    const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setisLoggedIn(false);
    navigate("/");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true)

        
        const formData = new FormData();
        formData.append('resume', resume);
        formData.append('targeted_role', targetedRole);
        formData.append('yoe',yoe)

        try{
            const uploadResponse = await axiosInstance.post("dashboard/upload-resume/", formData)
            console.log('response data', uploadResponse.data)
            console.log('Successful!')
            
            const resumeId = uploadResponse.data.id
            
            const queResponse = await axiosInstance.post('dashboard/generate-que/questions/', {resume_id:resumeId})
            console.log('response', queResponse.data)
            console.log('Questions Generated')
            setSuccess(true)
            navigate(`/interview/${resumeId}`)
        }catch(error){

            console.error('Fill the requirements!', error.response.data)
        }finally{
            setLoading(false)
        }

    }

    return (
        <>
            <div className="container register-container">
                <div className="row justify-content-center w-100">
                    <div className="col-md-6">

                        <h2 className="text-light text-center mb-4">
                            You are On the way for Practice!🎯
                        </h2>
                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">
                                <label className="form-label">Upload Resume</label>
                                <input type="file" className="form-control" accept=".pdf,application/pdf" onChange={(e) => setResume(e.target.files[0])}/>
                            </div>
                            
                            <div className="mb-3">
                                <label className="form-label">Enter Targeted Role</label>
                                <input type="text" className="form-control" placeholder="ex: Python Developer" value={targetedRole} onChange={(e) => setTargetedRole(e.target.value)}/>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Enter Year of Experience</label>
                                <input min={0} type="number" className="form-control" placeholder="ex: 1,2,3" value={yoe} onChange={(e) => setYoe(e.target.value)}/>
                            </div>

                            {success && <div className="alert alert-success">Uploaded Successfully!</div>}

                            {loading ? (
                                <button type="submit" className="btn register-button" disabled><FontAwesomeIcon icon={faSpinner} spin /> Please Wait!!</button>
                                
                             ) : (
                                <button type="submit" className="btn register-button">Get Test!</button>
                                
                            )}
                            <div className="logout-button">
                                <button type='button' onClick={handleLogout}>Logout!</button>
                            </div>

                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Dashboard;


