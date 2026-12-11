import { useEffect } from 'react';

import '../App.css';
import '../styles/programs.css';

import racePacket from '../assets/racePackets/Ken Lake invite 2026.pdf';

function Programs() {
  return (
    <>
      <title>Programs | Burlington Track and Field Club</title>
      <meta name="description" content="Discover the diverse programs offered by Burlington Track and Field, catering to runners of all levels and ages. From training sessions to competitive events, find your perfect fit with us today!"/>
      
      <div className="programsRow">
        <div className="alert">
          <span className="closebtn" onClick={(e) => {e.target.parentElement.style.display="none";}}>&times;</span> 
          <strong><b>Indoor Season Registration is now open for Sr. Distance and Sr. Sprint athletes!</b></strong>
          <hr/>
          <p>Unfortunatly, due to overwhelming demand, our Junior program is already at capacity, and we are unable to accept any new members at this time.
          <br/>The Indoor Season runs from January through April.</p>
          <p>Interested in joining us for the Outdoor Season? Registration details will be available in March.  Check back soon!</p>
          <br/>

          <a className='whiteText' trarget="_blank" href='https://www.trackie.com/club/2027-burlington-track-field-club-indoor-only-registration-junior-program-is-full/1039952/'><i>Sr. Athletes - <b>REGISTER HERE</b></i></a>
                
          <br/>
        </div>
        <h1 className='programTitle'>BTFC PROGRAMS</h1>
        <p className='description'>The Burlington Track and Field Club offers both Junior and Senior programs. Specialized distance and sprint programs are offered at the senior level.  Please see the links below for more details.<br/><br/></p>
        
        <div className='buttonRow'>
          <a href='/junior/' className='programButton'>JUNIOR GROUP</a>
          <a href='/distance/'className='programButton'>SENIOR DISTANCE</a>
          <a href='/sprint/'className='programButton'>SENIOR SPRINT</a>
        </div>
      </div>
    </>
  )
}

export default Programs
