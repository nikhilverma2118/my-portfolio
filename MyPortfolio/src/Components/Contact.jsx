import React from 'react'
import { MdLocationPin,MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";


function Contact() {
    return (
        <>
            <div className="container-fluid pt-4" id='contact'>

                <div className='mx-auto border latest-work-heading border-primary border-2 rounded mx-auto px-3 py-1 d-flex justify-content-center align-items-center mb-3 '>
                    <h5 className='mt-1 fs-6'>CONTACT ME</h5>
                </div>

                <div className="row w-75 py-3 mx-auto">

                    {/* start card */}
                    <div className="col-12 col-sm-3 py-1 position-relative">

                        <div className="row px-3 px-sm-5">
                            <div className="card px-0 py-1 bg-transparent  " style={{ width: "18rem" }}>
                                <MdLocationPin className='mx-auto fs-2 my-0 text-color' />
                                <div className="card-body py-2">
                                    <h6 className="card-title m-0 text-center text-light">ADDRESS</h6>
                                    <p className="card-text text-size3 text-light text-center">
                                        Lohanjar,Malookpur, DIS-Barabanki,Utter Pradesh
                                    </p>

                                </div>
                            </div>
                        </div>

                        <div className="row px-3 px-sm-5 py-1">
                            <div className="card px-0 py-1  bg-transparent  " style={{ width: "18rem" }}>
                                <FaPhone className='mx-auto fs-4 my-0 text-color' />
                                <div className="card-body py-2">
                                    <h6 className="card-title m-0 text-center text-light">PHONE</h6>
                                    <p className="card-text text-size3 text-center text-light">
                                        +91 6394401542 <br />
                                        +91 9721542646
                                    </p>

                                </div>
                            </div>
                        </div>

                        <div className="row px-3 px-sm-5 ">
                            <div className="card px-0 py-1  bg-transparent  " style={{ width: "18rem" }}>
                                <MdEmail className='mx-auto fs-3 my-0 text-color' />
                                <div className="card-body py-2">
                                    <h6 className="card-title m-0 text-center text-light">EMAIL</h6>
                                    <p className="card-text text-size3 text-center text-light">
                                        nikhilverma8355@gmail.com
                                    </p>

                                </div>
                            </div>
                        </div>

                        <div className="row hzl h-75 mt-5 bg-light position-absolute d-none d-sm-block ">

                        </div>

                    </div>
                    {/* end card */}

                    {/* start card 2 */}
                    <div className="col-12 col-sm-9 px-0 px-sm-5 py-2">
                        <h4 className='text-color m-0'>SEND US A MESSAGE</h4>
                        <p className='text-size4 text-light'>If you have only work from me or any types of quries related to my portfolio,You can send me message from here. It's my pleasure  to help you </p>
                        <form
                         name="contact"
                         method="post"
                         data-netlify="true"
                         netlify-honeypot="bot-field" 
                         netlify
                         >
                            <input type="text" placeholder='Enter Your Name' className='ipt-form text-size4 ps-2' /> <br />
                            <input type="email" placeholder='Enter Your Email' className='ipt-form text-size4 ps-2' /> <br />
                            <textarea placeholder='Enter Your Message' className='text-form ps-2 text-size4'></textarea>
                            <button className='btn btn-outline-primary  text-size4 ps-2 mt-2'>Send Message</button>
                        </form>
                    </div>
                    {/* end card */}
                </div>

                <div className="row bg-danger d-flex align-items-center text-size3 py-2 text-light bg-black  justify-content-center">
                   +916394401542 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; nikhilverma8355@gmail.com
                </div>

            </div>
        </>
    )
}

export default Contact
