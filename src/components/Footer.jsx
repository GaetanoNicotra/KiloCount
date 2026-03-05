import React from 'react'

const Footer = () => {
    return (
        <>
            <footer>
                <ul className='d-flex justify-content-around bg-black text-white text-center p-5 lh-lg'>

                    <ul className='list-unstyled' >
                        <li><h3>About</h3></li>
                        <li>Pricing</li>
                        <li>Privacy Policy</li>
                        <li>Terms of Service</li>
                        <li>Contact Us</li>
                    </ul>
                    <ul className='list-unstyled'>
                        <li><h3>Get Started</h3></li>
                        <li>Sign Up</li>
                        <li>Log In</li>
                        <li>API Documentation</li>
                    </ul>
                    <ul className='list-unstyled'>
                        <li><h3>Connect with Us</h3></li>
                        <li><i class="fa-brands fa-instagram"></i> <i class="fa-brands fa-facebook"></i> <i class="fa-brands fa-square-x-twitter"></i></li>
                    </ul>

                </ul>

            </footer>
        </>
    )
}

export default Footer
