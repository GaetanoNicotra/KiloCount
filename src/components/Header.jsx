import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
    return (
        <>
            <header>

                <ul className='list-unstyled d-flex justify-content-around align-items-center'>

                    <li><Link to='/'><img src="/src/assets/logo.png" alt="logo" /></Link></li>

                    <li>
                        <ul className='list-unstyled d-flex text-center '>
                            <li className='pe-4 '><Link className='text-black  text-decoration-none fw-bolder fs-5' to='/'>Home</Link></li>
                            <li className='pe-4'><Link className='text-black text-decoration-none fw-bolder fs-5' to='/food-information'>Counter</Link></li>
                        </ul>
                    </li>

                </ul>
            </header>
        </>
    )
}

export default Header
