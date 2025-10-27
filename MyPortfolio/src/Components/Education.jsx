import React from 'react'

function Education() {
    return (
        <>
            <div className="container-fluid education-container py-3 ">
                <div className='mx-auto border latest-work-heading border-primary  border-2 rounded mx-auto px-3 py-1 d-flex justify-content-center align-items-center mb-5 '>
                    <h5 className='mt-1 fs-6'>EDUCATION</h5>
                </div>

                <div className="row my-1 p-3 ">
                    <div className="card edu-card my-1 p-1 mx-auto border border-success " data-aos="zoom-out-down" style={{ width: "18rem" }}>
                        <div className="card-body">
                            <h5 className="card-title text-info">HIGH SCHOOL <span className=' text-warning'>(2021)</span></h5>
                            <h6 className="card-subtitle mb-2 text-size4">UP Board</h6>
                            <p className="card-text text-size4">
                                Completed High School from UP Board in the 2021 session, securing 79.5% marks. This performance reflects consistent hard work, dedication, and a strong academic foundation.
                            </p>
                        </div>
                    </div>

                    <div className="card edu-card my-1 p-1 mx-auto border border-success " data-aos="zoom-out-up" style={{ width: "18rem" }}>
                        <div className="card-body">
                            <h5 className="card-title text-info">INTERMEDIATE <span className='text-warning'>(2022)</span></h5>
                            <h6 className="card-subtitle mb-2 text-size4">UP Board</h6>
                            <p className="card-text text-size4">
                               Completed Intermediate from UP Board in the 2022 session, securing 80.5% marks. This performance reflects consistent hard work, dedication, and a strong academic foundation.
                            </p>
                        </div>
                    </div>

                    <div className="card edu-card my-1 p-1 mx-auto border border-success " data-aos="zoom-out-down" style={{ width: "18rem" }}>
                        <div className="card-body">
                            <h5 className="card-title text-info">DIPLOMA <span className='text-warning'>(2023-2025)</span></h5>
                            <h6 className="card-subtitle mb-2 text-size4">BTEUP Board</h6>
                            <p className="card-text text-size4">
                               I have completed my Diploma in Computer Science Engineering, where I learned programming, software development, and basic computer concepts. This course helped me build problem-solving skills and gave me a good understanding of technology.
                            </p>
                        </div>
                    </div>

                </div>

                <div className="row my-1 p-3 ">
                    <div className="card edu-card my-1 p-1 mx-auto border border-success " data-aos="zoom-out-up" style={{ width: "18rem" }}>
                        <div className="card-body">
                            <h5 className="card-title text-info">SUMMER TRANING <span className='text-warning'>(2024)</span></h5>
                            <h6 className="card-subtitle mb-2 text-size4">Techpile Technology Pvt. Ltd.</h6>
                            <p className="card-text text-size4 ">
                                Completed summer training in Java Technology at Techpile Technology Pvt. Ltd., Lucknow in 2024, gaining practical knowledge of Java programming, project development, and real-world application of software concepts.
                            </p>
                        </div>
                    </div>

                    <div className="card edu-card my-1 p-1 mx-auto border border-success " data-aos="zoom-out-up" style={{ width: "18rem" }}>
                        <div className="card-body">
                            <h5 className="card-title text-info">SUMMER TRANING <span className='text-warning'>(2025)</span></h5>
                            <h6 className="card-subtitle mb-2 text-size4">Techpile Technology Pvt. Ltd.</h6>
                            <p className="card-text text-size4">
                               Successfully completed summer training in MERN Technology at Techpile Technology Pvt. Ltd., Lucknow (2025). During this training, I worked on full-stack development, learning MongoDB, Express.js, React.js, and Node.js to create dynamic and responsive web applications.
                            </p>
                        </div>
                    </div>

                    <div className="card edu-card my-1 p-1 mx-auto border border-success " data-aos="zoom-out-up" style={{ width: "18rem" }}>
                        <div className="card-body">
                            <h5 className="card-title text-info">APPRENTICESHIP <span className='text-warning'>(2025)</span></h5>
                            <h6 className="card-subtitle mb-2 text-size4">Techpile Technology Pvt. Ltd.</h6>
                            <p className="card-text text-size4">
                                Successfully completed apprenticeship training in MERN Technology at Techpile Technology Pvt. Ltd., Lucknow (2025), working on full-stack web development with MongoDB, Express.js, React.js, and Node.js to build dynamic and scalable web applications.
                            </p>
                        </div>
                    </div>

                </div>



            </div>
        </>
    )
}

export default Education
