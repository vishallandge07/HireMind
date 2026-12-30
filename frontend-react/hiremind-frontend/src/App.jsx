import './assets/CSS/hero_page.css'
import './Regiter_pg/Register.css'
import './auth/auth.css'
import "./dashboard_pg/dashboard.css"
import "./Login_pg/login.css"
import "./interview_pg/interview.css"
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './hero_pg/Header';
import Main from './hero_pg/Main';
import Footer from './hero_pg/Footer';
import Login from './Login_pg/Login';
import Register from './Regiter_pg/Register';
import AuthProvider from './auth/AuthProvider';
import Dashboard from './dashboard_pg/Dashboard';
import PrivateRoute from './PrivateRoute';
import Interview from './interview_pg/Interview'
import Evaluate from './evaluate_pg/evaluate'
function Home() {
    return (
        <>
            <Header />
            <Main />
            <Footer />
        </>
    );
}


function App() {
    return (
        <AuthProvider>
            <BrowserRouter>

                <Routes>
                    <Route path="/" element={<Home />} />

                    <Route path="/login" element={<Login />} />

                    <Route path="/register" element={<Register />} />

                    <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>}/>

                    <Route path="/interview/:resumeId" element={<PrivateRoute><Interview /></PrivateRoute>}/>

                    <Route path='/interview/:resumeId/evaluation' element={<PrivateRoute><Evaluate /></PrivateRoute>}></Route>
                </Routes>
            <Footer />
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
