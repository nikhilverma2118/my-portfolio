import React from 'react'
import { CiLight, CiDark } from "react-icons/ci";
import { IoCallOutline, IoLogoWhatsapp } from "react-icons/io5";
import { FaLinkedinIn, FaTwitter, FaInstagram, FaGithub, FaYoutube, FaArrowAltCircleUp } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { FaArrowRightLong } from "react-icons/fa6";
import { GoMoveToBottom } from "react-icons/go";
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import { TypeAnimation } from 'react-type-animation';

function Header() {
    return (
        <>

            <div class="background w-100 h-100">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
            </div>

            <div className="container-fluid header" id='home'>

                {/* start header section */}
                <div className="row p-1 fixed-top">
                    <div className="col-12 col-sm-4 d-flex justify-content-between ps-4 justify-content-sm-start">
                        <div className=''>
                            <img src="/images/profile.gif" className='img-fluid logo' alt="" />
                            <span className='text-color ms-2 fs-4 my-font fw-bold'>NIKHIL VERMA</span>
                        </div>
                        <div className='d-block d-sm-none pe-3'>
                            <Link to="tel:+916394401542" className='fs-5 mx-2'> <IoCallOutline className="phone" /></Link>
                            <Link to="https://wa.me/916394401542?text=heyy" className='fs-5 mx-2'><IoLogoWhatsapp className="whattsapp" /></Link>
                        </div>

                    </div>

                    <div className="col-12 menu d-flex justify-content-center py-3 py-sm-0 align-items-center text-uppercase col-sm-4">
                        <HashLink smooth to="/#home" className='ms-4 menulink text-decoration-none fs-6 text-light'>Home</HashLink>
                        <HashLink smooth to="/latest-work#latestWork" className='ms-4 menulink text-decoration-none fs-6 text-light'>LATEST WORK</HashLink>
                        <HashLink smooth to="#skill" className='ms-4 menulink text-decoration-none fs-6 text-light'>SKILLS</HashLink>
                        <HashLink smooth to="#contact" className='ms-4 menulink text-decoration-none fs-6 text-light'>CONTACT US</HashLink>
                    </div>

                    <div className="col-12 d-flex col-sm-4 header-social-icon justify-content-end  align-items-center text-light  ">
                        <Link to="tel:+916394401542" className='fs-5 d-sm-block d-none'> <IoCallOutline className="phone" /></Link>
                        <Link to="https://wa.me/916394401542?text=heyy" className='fs-5 d-sm-block d-none'><IoLogoWhatsapp className="whattsapp" /></Link>
                    </div>
                </div>
                {/* end header section */}

                {/* start profile/about section */}
                <div className="row profile-slide d-flex ">

                    <div className='col-sm-6 d-flex pt-5 justify-content-center justify-content-sm-end'>
                        <div className='w-75 p-0 p-sm-3 mt-5 AboutButton-section text-light'>
                            <h1 className='heading my-font mt-3 '>NIKHIL VERMA </h1>
                            <h4 className='mt-4'>

                                <TypeAnimation
                                    sequence={[
                                        'FULL STACK MERN DEVELOPER',
                                        1000,
                                        'UI/UX DESIGNER',
                                        1000
                                    ]}
                                    wrapper="span"
                                    speed={40}
                                    repeat={Infinity}
                                />
                            </h4>

                            <p className='mb-4'>I’m a <b className='text-color'>MERN STACK DEVELOPER</b> passionate about creating fast, scalable, and user-friendly web applications with clean code and problem-solving mindset. </p>
                            <Link to="" data-bs-toggle="modal" data-bs-target="#aboutme">About Me</Link> <FaArrowRightLong className='arrow-icon' />
                            <div className='d-flex align-items-center justify-content-start px-5 ms-3 justify-content-sm-center mt-5'> <GoMoveToBottom className='mb-4 bottom-arrow-icon' /></div>
                            <div className='d-flex align-items-center justify-content-start justify-content-sm-center'>
                                <Link to="/nikhilResume.pdf" target="_blank" className='w-50 py-2 text-center'>MY RESUME</Link>
                            </div>
                        </div>
                    </div>

                    <div className=' col-sm-6 pt-3'>
                        <img src="/images/profile.gif" className='mx-auto rounded-5 img-fluid d-block my-5 animationImage' />
                    </div>

                </div>
                {/* end profile/about section */}

                <div className="row AboutButton-section py-3 d-flex justify-content-center">
                    <HashLink smooth to='/latest-work#latestWork' className='button-width mb-3'>Latest Work</HashLink>

                    <GoMoveToBottom className='mb-4 bottom-arrow-icon' />
                </div>

                <div className="row fixed-center all-socialmedia-icons position-fixed">
                    <ul className='list-unstyled'>
                        <li><Link to="https://www.linkedin.com/in/nikhilverma2118/"><FaLinkedinIn className='linkedin' /></Link></li>
                        <li><Link to=""><FaTwitter className='twiter' /></Link></li>
                        <li><Link to="https://www.instagram.com/n_ku_verma/"><FaInstagram className='instagram' /></Link></li>
                        <li><Link to="mailto:nikhilverma8355@gmail.com"><MdOutlineEmail className='email' /></Link></li>
                        <li><Link to="https://github.com/nikhilverma2118"><FaGithub className='github' /></Link></li>
                        <li><Link to="https://www.youtube.com/@nikhilcodinglab-m7t"><FaYoutube className='text-danger' /></Link></li>
                    </ul>
                </div>

                <div className="chat z-2">
                    <a href="#home"><FaArrowAltCircleUp /></a>
                </div>

                {/* start module */}

                <div className="modal" id="aboutme" tabIndex={-1}>
                    <div className="modal-dialog  modal-lg ">
                        <div className="modal-content">
                            <div className="modal-header bg-black">
                                <h5 className="modal-title text-color fw-bold">ABOUT ME...</h5>
                                <button
                                    type="button"
                                    className="btn-close bg-info"
                                    data-bs-dismiss="modal"
                                    aria-label="Close"
                                />
                            </div>

                            <div className='row p-3 text-light bg-black'>

                                <div className="col-12 col-sm-6 pt-2">
                                    <p className=' hazSkill pt-4 mx-auto w-100 text-break '>

                                        <p>
                                            I'm Nikhil Verma
                                            I have completed my Diploma in Computer Engineering (CSE) and am currently doing an apprenticeship at Techpile.
                                            I am a Full Stack MERN Developer passionate about building modern, scalable, and user-friendly web applications.
                                        </p>
                                        <p>
                                            Along with full-stack development, I have strong problem-solving skills and experience in UI/UX design, ensuring that the applications I create are not only functional but also visually appealing and easy to use.
                                        </p>
                                        <p>
                                            My goal is to keep learning, improve my skills, and deliver innovative digital solutions through real-world projects."
                                        </p>

                                        <div className=' mt-3 w-100'>
                                            <span className='m-0 text-break bg-danger'>#HTML</span>
                                            <span className='m-1 text-break bg-primary'>#CSS</span>
                                            <span className='m-1 text-break voilate'>#BOOTSTRAP</span>
                                            <span className='m-1 text-break bg-info text-black'>#TAILWIND CSS</span>
                                            <span className='m-1 text-break bg-warning'>#JAVA SCRIPT</span>
                                            <span className='m-1 text-break jquery'>JQUERY</span>
                                            <span className='m-1 text-break bg-success'>GSAP</span>
                                            <span className='m-1 text-break aos'>AOS</span>
                                            <span className='m-1 text-break sql'>SQL</span>
                                            <span className='m-1 text-break lightgreen'>MONGODB</span>
                                            <span className='m-1 text-break bg-info text-black'>REACT JS</span>
                                            <span className='m-1 text-break bg-success'>NODE JS</span>
                                            <span className='m-1 text-break bg-secondary'>EXPRESS JS</span>
                                            <span className='m-1 text-break bg-primary'>C</span>
                                        </div>

                                        <div className=" my-3">
                                            <h6>MERN TECHNOLOGY</h6>
                                        </div>

                                        <div className='d-flex mern-tecnology pt-3'>

                                            <span className=''>
                                                <img src="/images/mongodb.svg" alt="" />
                                                <p className='text-center text-size text-success mt-1 fw-bold'>M</p>
                                                <div className='hidden-box text-size2 bg-success d-flex justify-content-center align-items-center text-black fw-bold'>
                                                    MONGO DB
                                                </div>
                                            </span>

                                            <span className='ms-2'>
                                                <img src="/images/express.svg" alt="" />
                                                <p className='text-center text-size mt-1 fw-bold'>E</p>
                                                <div className='hidden-box text-size2 d-flex bg-secondary justify-content-center align-items-center'>
                                                    EXPRESS JS
                                                </div>
                                            </span>

                                            <span className='ms-2'>
                                                <img src="/images/react.svg" alt="" />
                                                <p className='text-center mt-1 text-size text-info fw-bold'>R</p>
                                                <div className='hidden-box text-size2 d-flex justify-content-center align-items-center bg-info fw-bold text-black'>
                                                    REACT JS
                                                </div>
                                            </span>

                                            <span className='ms-2'>
                                                <img src="/images/node.svg" alt="" />
                                                <p className='text-center mt-1 text-size text-lightgreen fw-bold'>N</p>
                                                <div className='hidden-box text-size2 d-flex justify-content-center align-items-center lightgreen fw-bold text-black'>
                                                    NODE JS
                                                </div>
                                            </span>




                                        </div>

                                    </p>
                                </div>

                                <div className="col-12 col-sm-6 pt-3">
                                    <img src="/images/profilepic.jpg" className='img-fluid ' alt="" />
                                </div>

                            </div>



                        </div>
                    </div>
                </div>
            </div>


        </>
    )
}

export default Header


