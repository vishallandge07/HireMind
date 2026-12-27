import './assets/CSS/hero_page.css'
import './Regiter_pg/Register.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './hero_pg/Header';
import Main from './hero_pg/Main';
import Footer from './hero_pg/Footer';
import Login from './Login_pg/Login';
import Register from './Regiter_pg/Register';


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
        <BrowserRouter>

            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />
            </Routes>
          <Footer />
        </BrowserRouter>
    );
}

export default App;
