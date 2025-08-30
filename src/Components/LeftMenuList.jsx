import React from 'react'
import { Row } from 'react-bootstrap'
import { MdFlightTakeoff } from "react-icons/md";
import { Link } from 'react-router-dom';

const LeftMenuList = () => {
  return (
    <>

      <div className='menu-list'>
        <div className='logo-sec'>
          <MdFlightTakeoff className='flightlogo' /><Link className='mx-2 triplink'><span>TripPlanner</span></Link>
        </div>
        <p className='mt-4 menulist-p'>Dashboard</p>
        <p className='mt-3  menulist-p'>Explore</p>
        <p className='mt-3  menulist-p'>Calender</p>
        <p className='mt-3  menulist-p'>Settings</p>

      </div>


    </>
  )
}

export default LeftMenuList