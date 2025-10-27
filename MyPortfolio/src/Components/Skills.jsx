import React from 'react'

function Skills() {
    return (
        <>
            <div className="container-fluid mt-4 my-skills" id='skill'>

                <div className='mx-auto border latest-work-heading border-primary  border-2 rounded mx-auto px-3 py-1 d-flex justify-content-center align-items-center '>
                    <h5 className='mt-1 fs-6'>MY SKILLS</h5>
                </div>

                <div className="row px-5">

                    <div className="card skills-cards m-3 pt-3 mx-auto position-relative bg-transparent" data-aos="zoom-in-right">
                        <img src="images/html.png" className="card-img-top skils-width mx-auto filter-grayscale opacity-50" alt="..." />
                        <div className="card-body text-light">
                            <h5 className="card-title text-center mb-0">HTML</h5>
                            <p className="card-text text-center text-size">
                                I have a solid understanding of HTML.
                            </p>
                        </div>
                        <div className="small-circle position-absolute d-flex ">
                            99%
                        </div>
                    </div>

                    <div className="card skills-cards m-3 pt-3 mx-auto position-relative bg-transparent" data-aos="zoom-out">
                        <img src="images/css.png" className="card-img-top mx-auto w-75  filter-grayscale opacity-75" alt="..." />
                        <div className="card-body text-light">
                            <h5 className="card-title text-center mb-0">CSS</h5>
                            <p className="card-text text-center text-size">
                                I have a solid understanding of CSS.
                            </p>
                        </div>
                        <div className="small-circle position-absolute d-flex css ">
                            99%
                        </div>
                    </div>

                    <div className="card skills-cards m-3 pt-3 mx-auto position-relative bg-transparent" data-aos="zoom-out-up">
                        <img src="images/js.png" className="card-img-top skils-width2 mx-auto filter-grayscale opacity-50" alt="..." />
                        <div className="card-body text-light">
                            <h5 className="card-title text-center mb-0 mt-2">JAVASCRIPT</h5>
                            <p className="card-text text-center text-size">
                                I have a solid understanding of Java Script.
                            </p>
                        </div>
                        <div className="small-circle position-absolute d-flex js ">
                            90%
                        </div>
                    </div>

                     <div className="card skills-cards m-3 pt-3 mx-auto position-relative bg-transparent" data-aos="zoom-in-left">
                        <img src="images/react.png" className="card-img-top skils-width1 mx-auto filter-grayscale opacity-50" alt="..." />
                        <div className="card-body text-light">
                            <h5 className="card-title text-center mt-2 mb-0">REACT JS</h5>
                            <p className="card-text text-center text-size">
                                I have a solid understanding of React Js.
                            </p>
                        </div>
                        <div className="small-circle position-absolute react d-flex ">
                            95%
                        </div>
                    </div>

                </div>

                <div className="row px-5">
                   

                    <div className="card skills-cards m-3 pt-3 mx-auto position-relative bg-transparent" data-aos="zoom-out-right">
                        <img src="images/bootstrap.png" className="card-img-top skils-width2 mx-auto filter-grayscale opacity-50" alt="..." />
                        <div className="card-body bootstrap-card text-light">
                            <h5 className="card-title text-center mb-0">BOOTSTRAP</h5>
                            <p className="card-text text-center text-size">
                                I have a solid understanding of Bootstrap.
                            </p>
                        </div>
                        <div className="small-circle position-absolute bootstrap d-flex ">
                            99%
                        </div>
                    </div>

                    <div className="card skills-cards m-3 pt-3 mx-auto position-relative bg-transparent" data-aos="zoom-in">
                        <img src="images/mongodb.svg" className="card-img-top skils-width3 mx-auto filter-grayscale opacity-50" alt="..." />
                        <div className="card-body text-light">
                            <h5 className="card-title text-center mb-0">MONGO DB</h5>
                            <p className="card-text text-center text-size">
                                I have a solid understanding of mongo db.
                            </p>
                        </div>
                        <div className="small-circle position-absolute mongo d-flex ">
                            95%
                        </div>
                    </div>

                     <div className="card skills-cards m-3 pt-3 mx-auto position-relative bg-transparent" data-aos="zoom-in-up">
                        <img src="images/exjs.png" className="card-img-top w-75 mx-auto filter-grayscale opacity-50" alt="..." />
                        <div className="card-body text-light">
                            <h5 className="card-title text-center mb-0">EXPRESS JS</h5>
                            <p className="card-text text-center text-size">
                                I have a solid understanding of Express js.
                            </p>
                        </div>
                        <div className="small-circle position-absolute express  d-flex ">
                            90%
                        </div>
                    </div>

                     <div className="card skills-cards m-3 pt-3 mx-auto position-relative bg-transparent" data-aos="zoom-out-left">
                        <img src="images/nodejs.png" className="card-img-top skils-width2 mx-auto filter-grayscale opacity-50" alt="..." />
                        <div className="card-body text-light">
                            <h5 className="card-title text-center mt-2 mb-0">NODE JS</h5>
                            <p className="card-text text-center text-size">
                                I have a solid understanding of Node js.
                            </p>
                        </div>
                        <div className="small-circle  position-absolute nodejs d-flex ">
                            80%
                        </div>
                    </div>


                </div>


            </div>

        </>
    )
}

export default Skills
