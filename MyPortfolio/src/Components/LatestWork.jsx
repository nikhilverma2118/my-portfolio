import React from 'react'
import Header from './Header'
import { Link } from 'react-router-dom'
import Skills from './Skills'
import Contact from './Contact'
import { FaLink } from "react-icons/fa";
import Education from './Education'

function LatestWork() {



  return (
    <>
      <Header />


      <div className="container-fluid Latest-work " id="latestWork">

        <div className='mx-auto border latest-work-heading border-primary  border-2 rounded mx-auto px-3 py-1 d-flex justify-content-center align-items-center '>
          <h5 className='mt-1 fs-6'>Latest Work</h5>
        </div>

        {/* division partision

        {/* 1 */}
        <div className="row my-3">

          <div className="col-12 col-sm-6 position-relative">
            <div className='project-screenshort  z-2 position-relative'>
              <Link to="https://nikhil-amazon2118.netlify.app/"> <img src="/images/amazon.png" className='img-fluid w-75 mx-auto  z-2 position-relative d-block m-4' alt="" /></Link>
              <div className="project-link position-absolute text-light fs-5 d-flex  justify-content-center align-items-center"><Link to="https://nikhil-amazon2118.netlify.app/" className='text-light'><FaLink /></Link></div>
            </div>
            <div className='position-absolute z-1 end-0 horizantal-line d-none d-sm-block  '>  </div>
            <div className='position-absolute end-0 bg-warning z-1 circle-line d-none d-sm-block  '></div>

          </div>

          <div className="col-12 col-sm-6 px-5 py-4">
            <div className="row p-1">
              <h4 className='fw-bold text-warning'>AMAZON CLONE</h4>
              <p className='fs-6 text-light'>
                The project focuses on replicating the design and user experience of the original platform.
                It includes product pages, a shopping cart, and smooth navigation.
                The goal was to practice React concepts like components and state management.
                This project highlights my skills in building interactive UIs using modern JavaScript frameworks."
              </p>
              <p>
                <div className=' mt-3 w-100'>
                  <span className='m-0 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-danger'>#HTML</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-primary'>#CSS</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border-voilet'>#BOOTSTRAP</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-info'>#REACT JS</span>
                </div>
              </p>
            </div>
          </div>
        </div>

        {/* 2 */}
        <div className="row my-3">

          <div className="col-12 col-sm-6 px-2">
            <div className="row px-5 py-4">
              <h4 className='fw-bold text-success'>JAWAHAR LAL NEHRU POLYTECHNIC</h4>
              <p className='fs-6 text-light'>
                "I developed a clone of the Jawaharlal Nehru Polytechnic Mahudabad website using HTML, CSS, and Bootstrap.
                The project recreates the design and layout of the original site for a modern look.
                It includes multiple pages with a clean and responsive interface.
                The goal was to strengthen my frontend development skills using core web technologies.
                This project highlights my ability to create structured and visually appealing websites."
              </p>
              <p>
                <div className=' mt-3 w-100'>
                  <span className='m-0 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-danger'>#HTML</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-primary'>#CSS</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border-voilet'>#BOOTSTRAP</span>
                </div>
              </p>
            </div>
          </div>

          <div className="col-12 col-sm-6 p-1 position-relative ">
            <div className='project-screenshort  z-2 position-relative'>
              <Link to="https://nikhil-jlnp.netlify.app/"> <img src="/images/jlnp.png" className='img-fluid w-75 mx-auto  z-2 position-relative d-block m-4' alt="" /></Link>
              <div className="project-link position-absolute text-light fs-5 d-flex  justify-content-center align-items-center"><Link to="https://nikhil-jlnp.netlify.app/" className='text-light'><FaLink /></Link></div>
            </div>
            <div className='position-absolute start-0 z-1  horizantal-line d-none d-sm-block  '>  </div>
            <div className='position-absolute bg-success z-1 start-0 circle-line2 d-none d-sm-block  '></div>
          </div>

        </div>

        {/* 3 */}
        <div className="row my-3">

          <div className="col-12 col-sm-6 position-relative">

            <div className='project-screenshort  z-2 position-relative'>
              <Link to="https://nikhil-calculator2118.netlify.app/"> <img src="/images/calculator.png" className='img-fluid w-75 mx-auto  z-2 position-relative d-block m-4' alt="" /></Link>
              <div className="project-link position-absolute text-light fs-5 d-flex  justify-content-center align-items-center"><Link to="https://nikhil-calculator2118.netlify.app/" className='text-light'><FaLink /></Link></div>
            </div>


            <div className='position-absolute z-1 end-0 horizantal-line d-none d-sm-block  '>  </div>
            <div className='position-absolute bg-info z-1 end-0 circle-line d-none d-sm-block  '></div>
          </div>

          <div className="col-12 col-sm-6 px-5 py-4">
            <div className="row p-1">
              <h4 className='fw-bold text-info'> CALCULATOR</h4>
              <p className='fs-6 text-light'>
                I created a fully functional calculator using HTML, CSS, and React js.
                The calculator performs basic arithmetic operations like addition, subtraction, multiplication, and division.
                It features a clean and simple user interface for easy use.
                The goal was to practice DOM manipulation and JavaScript logic building.
                This project shows my ability to create interactive and functional web applications.
              </p>
              <p>
                <div className=' mt-3 w-100'>
                  <span className='m-0 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-danger'>#HTML</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-primary'>#CSS</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border-voilet'>#BOOTSTRAP</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-info'>#REACT JS</span>
                </div>
              </p>


            </div>
          </div>
        </div>

        {/* 4 */}
        <div className="row my-3">

          <div className="col-12 col-sm-6 px-2">
            <div className="row px-5 py-4">
              <h4 className='fw-bold text-danger'> TO DO LIST  </h4>
              <p className='fs-6 text-light'>
                I built a fully functional To-Do List app using HTML, CSS, Bootstrap, and React.js.
                Users can add, delete, and manage their daily tasks easily.
                The app features a simple and user-friendly interface.
                The goal was to practice React components, props, and state management.
                This project highlights my ability to create dynamic and interactive web applications.
              </p>
              <p>
                <div className=' mt-3 w-100'>
                  <span className='m-0 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-danger'>#HTML</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-primary'>#CSS</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border-voilet'>#BOOTSTRAP</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-info'>#REACT JS</span>
                </div>
              </p>
            </div>
          </div>

          <div className="col-12 col-sm-6 p-1 position-relative ">

            <div className='project-screenshort  z-2 position-relative'>
              <Link to="https://nikhil-todolist2118.netlify.app/"> <img src="/images/toDoList.png" className='img-fluid w-75 mx-auto  z-2 position-relative d-block m-4' alt="" /></Link>
              <div className="project-link position-absolute text-light fs-5 d-flex  justify-content-center align-items-center"><Link to="https://nikhil-todolist2118.netlify.app/" className='text-light'><FaLink /></Link></div>
            </div>

            <div className='position-absolute start-0 z-1  horizantal-line d-none d-sm-block  '>  </div>
            <div className='position-absolute bg-danger z-1 start-0 circle-line2 d-none d-sm-block  '></div>
          </div>

        </div>

        {/* 5 */}
        <div className="row my-3">

          <div className="col-12 col-sm-6 position-relative">

            <div className='project-screenshort  z-2 position-relative'>
              <Link to="https://nikhil-techpile2118.netlify.app/"> <img src="/images/techpile.png" className='img-fluid w-75 mx-auto  z-2 position-relative d-block m-4' alt="" /></Link>
              <div className="project-link position-absolute text-light fs-5 d-flex  justify-content-center align-items-center"><Link to="https://nikhil-techpile2118.netlify.app/" className='text-light'><FaLink /></Link></div>
            </div>

            <div className='position-absolute z-1 end-0 horizantal-line d-none d-sm-block  '>  </div>
            <div className='position-absolute bg-warning z-1 end-0 circle-line d-none d-sm-block  '></div>
          </div>

          <div className="col-12 col-sm-6 px-5 py-4">
            <div className="row p-1">
              <h4 className='fw-bold text-pink'>TECHPILE CLONE</h4>
              <p className='fs-6 text-light'>
                I created a responsive Techpile website clone using HTML, CSS, Bootstrap, and React.js.
                The project replicates the design and key features of the original site.
                It includes multiple pages with smooth navigation and a clean layout.
                The goal was to enhance my skills in modern frontend development and React concepts.
                This project showcases my ability to build visually appealing and interactive web applications.
              </p>
              <p>
                <div className=' mt-3 w-100'>
                  <span className='m-0 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-danger'>#HTML</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-primary'>#CSS</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border-voilet'>#BOOTSTRAP</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-info'>#REACT JS</span>
                </div>
              </p>


            </div>
          </div>
        </div>

        {/* 6 */}
        <div className="row my-3">

          <div className="col-12 col-sm-6 px-2">
            <div className="row px-5 py-4">
              <h4 className='fw-bold text-info'>MY FIRST PORTFOLIO</h4>
              <p className='fs-6 text-light'>
                I designed and developed my personal portfolio using HTML and CSS with GSAP animations for smooth effects.
                The site is fully responsive and works seamlessly on all devices.
                It showcases my projects, skills, and contact information in a clean layout.
                The goal was to create a modern, animated, and user-friendly portfolio website.
                This project reflects my creativity and frontend development skills.
              </p>
              <p>
                <div className=' mt-3 w-100'>
                  <span className='m-0 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-danger'>#HTML</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-primary'>#CSS</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-success'>#GSAP</span>
                </div>
              </p>
            </div>
          </div>

          <div className="col-12 col-sm-6 p-1 position-relative">

            <div className='project-screenshort  z-2 position-relative'>
              <Link to="https://nikhil-porfolio2118.netlify.app/"> <img src="/images/firstNikhilPortfolio.png" className='img-fluid w-75 mx-auto  z-2 position-relative d-block m-4' alt="" /></Link>
              <div className="project-link position-absolute text-light fs-5 d-flex  justify-content-center align-items-center"><Link to="https://nikhil-porfolio2118.netlify.app/" className='text-light'><FaLink /></Link></div>
            </div>

            <div className='position-absolute start-0 z-1  horizantal-line d-none d-sm-block  '>  </div>
            <div className='position-absolute bg-info z-1 start-0 circle-line2 d-none d-sm-block  '></div>
          </div>

        </div>

        {/* 7 */}
        <div className="row my-3">

          <div className="col-12 col-sm-6 position-relative">

            <div className='project-screenshort  z-2 position-relative'>
              <Link to=""> <img src="/images/newsportal.png" className='img-fluid w-75 mx-auto  z-2 position-relative d-block m-4' alt="" /></Link>
              <div className="project-link position-absolute text-light fs-5 d-flex  justify-content-center align-items-center"><Link to="" className='text-light'><FaLink /></Link></div>
            </div>

            <div className='position-absolute z-1 end-0 horizantal-line d-none d-sm-block  '>  </div>
            <div className='position-absolute bg-warning z-1 end-0 circle-line d-none d-sm-block  '></div>
          </div>

          <div className="col-12 col-sm-6 px-5 py-4">
            <div className="row p-1">
              <h4 className='fw-bold text-primary'>NEWS PORTAL</h4>
              <p className='fs-6 text-light'>
                I created Pulspoint, a responsive news portal, during my summer training using HTML, CSS, Bootstrap, React.js, Express.js, and MongoDB. The platform replicates the features of a modern news website with multiple pages, real-time news updates, and smooth navigation.
              </p>
              <p>
                <div className=' mt-3 w-100'>
                  <span className='m-0 text-break shadow text-size text-light px-2 py-1 rounded-5  border border-danger'>#HTML</span>
                  <span className='m-1 text-break shadow text-size text-light px-2 py-1 rounded-5  border border-primary'>#CSS</span>
                  <span className='m-1 text-break shadow text-size text-light px-2 py-1 rounded-5  border-voilet'>#BOOTSTRAP</span>
                  <span className='m-1 text-break shadow text-size text-light px-2 py-1 rounded-5  border border-info'>#REACT JS</span>
                  <span className='m-1 text-break shadow text-size text-light px-2 py-1 rounded-5  border border-secondary'>#EXPRESS JS</span>
                  <span className=' text-break shadow text-size text-light px-2 py-1 rounded-5  border border-success'>#MONGO DB</span>
                </div>
              </p>


            </div>
          </div>
        </div>

        {/* 8 */}
        <div className="row my-3">

          <div className="col-12 col-sm-6 px-2">
            <div className="row px-5 py-4">
              <h4 className='fw-bold text-success'>MY VIRTUAL ASSISTENT</h4>
              <p className='fs-6 text-light'>
                I developed a Virtual Assistant using HTML, CSS, and JavaScript. This fully responsive web application performs tasks smoothly and provides interactive assistance to users.
                The goal of this project was to improve my JavaScript skills and learn how to build functional, user-friendly, and visually appealing web applications. It showcases my ability to create interactive frontend projects with responsive design and real-time functionality.
              </p>
              <p>
                <div className=' mt-3 w-100'>
                  <span className='m-0 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-danger'>#HTML</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-primary'>#CSS</span>
                  <span className='m-2 text-break shadow text-size text-light px-2 py-1 rounded-5 border border-warning'>#JAVA SCRIPT</span>
                </div>
              </p>
            </div>
          </div>

          <div className="col-12 col-sm-6 p-1 position-relative">

            <div className='project-screenshort  z-2 position-relative'>
              <Link to="https://nikhil-va2118.netlify.app/"> <img src="/images/asistent.png" className='img-fluid w-75 mx-auto  z-2 position-relative d-block m-4' alt="" /></Link>
              <div className="project-link position-absolute text-light fs-5 d-flex  justify-content-center align-items-center"><Link to="https://nikhil-va2118.netlify.app/" className='text-light'><FaLink /></Link></div>
            </div>

            <div className='position-absolute start-0 z-1  horizantal-line d-none d-sm-block  '>  </div>
            <div className='position-absolute bg-info z-1 start-0 circle-line2 d-none d-sm-block  '></div>
          </div>

        </div>

        <div className="vertical-line position-absolute translate-middle-x start-50 d-none d-sm-block">

        </div>

      </div>

      <Skills />
      <Education/>
      <Contact />

    </>
  )
}

export default LatestWork
