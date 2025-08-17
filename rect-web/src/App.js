import './App.css';
import About from './component/About';
import React, { useState } from 'react';
import Navbar from './component/Navbar';
import Text from './component/textForm';
import Alert from './component/alert';
import Submit from './component/submit';


import {
  BrowserRouter as Router,
  Routes,
  Route,

} from "react-router-dom";

// let i=0;

function App() {

  const [name, setName] = useState("Md khan");
  const [date, setDate] = useState("");
  const [subject, setSubject] = useState("");
  const [cause, setCause] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [alert, setAlert] = useState(null);
  const [mode, setMode] = useState('light');
  const [textMode, settextMode] = useState('black');
  const [btnMode, setbtnMode] = useState(null);

  const showAlert = (message, type) => {
    if (type === 'danger') {
      setName("");
      setDate("");
      setSubject("");
      setCause("");
      setStartDate("");
      setEndDate("");
    }
    setAlert({
      msg: message,
      type: type,

    });
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  }

  const removeBodyClass =()=>{
    document.body.classList.remove('bg-light');
    document.body.classList.remove('bg-dark');
    document.body.classList.remove('bg-warning');
    document.body.classList.remove('bg-danger');
    document.body.classList.remove('bg-success')
    document.body.classList.remove('bg-primary');
    document.body.classList.remove('bg-white');
  }

  const toggle = (cls) => {
    removeBodyClass();
    document.body.classList.add('bg-'+cls);
    if (mode === 'light') {
      showAlert(cls+"-mode has been enabled", cls);
      setMode('dark')
      settextMode(cls)
      setbtnMode(cls);
      
      document.title = "Textutils -"+cls;

    }
    else {
      showAlert(cls+"-mode has been enabled",cls);
      setMode('light')
      settextMode(cls)
      document.title = "Textutils -"+cls;
      setbtnMode(cls);
    }
  }
  return (
    <>
      <Router>

        <Navbar title="AppLication" Search="Search"  aboutText="About Us" mode={mode} textMode={textMode}
          toggleMode={toggle} />
        <Alert alert={alert} />


        <div className="container my-3">
          <Routes>
            <Route exact path="/about" element={<About />} />

            <Route path="/" element={<Submit btnMode={btnMode} mode={mode} textMode={textMode} name={name} setName={setName}
              setDate={setDate}
              setSubject={setSubject}
              setCause={setCause}
              setStartDate={setStartDate}
              setEndDate={setEndDate} />} />


            <Route path="/Submit" element={<Text btnMode={btnMode} mode={mode} textMode={textMode} showAlert={showAlert}
              name={name} date={date} subject={subject} cause={cause}
              startDate={startDate} endDate={endDate} />} 
            />


          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;
