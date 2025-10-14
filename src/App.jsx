import { lazy, Suspense, useState } from 'react'
import './App.css'
import Login from './Login'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Services from './Services';
import Doctors from './Doctors';
import About from './About';
import Contact from './Contac';
import DoctorDetails from './DoctorDetails';
import Book from './Book';


// ✅ Lazy load Dashboard (no direct import!)
const Dashboard = lazy(() => import("./Dashboard"));

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
        <Suspense fallback={
  <div className="loader">
    <img src='https://www.fisdom.com/wp-content/uploads/2019/08/ml_gif4.gif' alt="Loading..." />
  </div>
}>

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/services" element={<Services/>} />
         <Route path="/doctors" element={<Doctors/>} />
            <Route path="/contact" element={<Contact/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/book" element={<Book/>}/>
        <Route path="/doctor/:id" element={<DoctorDetails/>} />
        
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App;
