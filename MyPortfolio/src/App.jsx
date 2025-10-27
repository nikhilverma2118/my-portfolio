import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import 'aos/dist/aos.css'
import Aos from 'aos'
import './App.css'
import { useEffect } from "react";
import Header from './Components/Header'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import LatestWork from './Components/LatestWork'
import { GiDuration } from 'react-icons/gi'


function App() {
  
  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault(); // right click disable
    };
    document.addEventListener("contextmenu", handleContextMenu);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
    };
  }, []);

  useEffect(()=>{
    Aos.init(
      {
        offset:130,
        duration:1000,
        once:false,
      }
    )
    Aos.refresh();
  },[])


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Header/>}/>
          <Route path='/latest-work' element={<LatestWork/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
