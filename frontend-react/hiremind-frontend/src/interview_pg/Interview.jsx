import React, {useContext, useState ,useEffect} from "react";
import { useNavigate , useParams} from "react-router-dom";
// import { AuthContext } from "../auth/AuthProvider";
import axiosInstance from "../AxiosInstance";
import { faSpinner } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


const Interview = () => {
    const navigate = useNavigate()

    const [questions, setQuestion] = useState([]);
    const [answers, setAnswers] = useState({})
    const [loading, setLoading] = useState(true);
    const [evaluate, setEvaluating] = useState(false)
    
    // const {setisLoggedIn} = useContext(AuthContext);

    useEffect(() => {
        const fetchprotectedData = async () => {
            try{
                const response = await axiosInstance.get('/protected-view/')
                console.log('Success', response.data)
            }catch(error){
                console.error('Error in fetching data!', error)
            }
        }
        fetchprotectedData()
    }, [])

    const {resumeId} = useParams();

    useEffect(() => {
        const fetchQuestions = async () =>{
            try{
                const response = await axiosInstance.get(`/dashboard/generate-que/questions/${resumeId}/`)
                setQuestion(response.data)
            }catch(error){
                console.log(error.response?.data)
            }finally{
                setLoading(false)
            }
        }
        if(resumeId){
            fetchQuestions(resumeId)
        }
    },[resumeId])
    
    if(loading){
       return <h2>Questions are Loading...</h2>
    }

    const answerHandle = ((question_id, answer) => {
        setAnswers(a => ({...a, [question_id]:answer}))
    })

    const handleEvaluation = async() => {
        setEvaluating(true)
        try{
            const req_data = {
                resume_id : resumeId,
                answers : questions.map((q) => ({
                    question_id : q.id,
                    answer : answers[q.id] || "" 
                }))
            }
            const response = await axiosInstance.post(`/dashboard/generate-que/evaluate/${resumeId}/`, req_data)
            console.log(response.data)
            navigate(`/dashboard/interview/${resumeId}/evaluation`)
        }catch(error){
            console.log(error.response?.data || error.message)

        }finally{
            setEvaluating(false)

        }
    }

    
    return (
        <div className="container mb-4 ">

            <h2 className="d-flex text-white justify-content-between mb-4 ">Generated Questions 🚀</h2>

            {questions.map((question, index) => (
                <div className="card mb-4 p-3" key={question.id}>

                    <h5>🔔Question:{index +1}</h5>

                    <p className="mt-2 ">{question.question}</p>

                    <textarea className="form-control" placeholder="Your Answer Here.." 
                    value={answers[question.id] || ""} rows={4} onChange={(e)=>answerHandle(question.id, e.target.value)}></textarea>
                </div>
            ))}
            {evaluate ? (
                <button type="submit"><FontAwesomeIcon icon={faSpinner} spin />Please Wait!</button>
            ):(
                <button type="submit" className="evaluate-btn" onClick={handleEvaluation}>Evaluate</button>
            )}
            {/* <button className="evaluate-btn" type="button" onClick={handleEvaluation}>Evaluate!</button> */}
            
        </div>
    );
};

export default Interview;


