import {Button} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from 'react';
import '../../styles/teams.css';

import Footer from "../socialFooter.component";

import JuniorImage from "../../assets/juniorTeam.jpeg";

function Junior() {
  const navigate = useNavigate();

  return (
    <>
      <title>Programs | Burlington Track and Field Club</title>
      <meta name="description" content="Discover Burlington Track and Field Club's Junior team, catering to runners age 6 to 14. From training sessions to competitive events, find your perfect fit with us today!"/>
      <div className="teamRow">
        <div className="teamImageCol">
          <img className="teamImage" src={JuniorImage} alt="Burlington's Junior Team at the start line of the Ken Lake Cross Country Meet"/>
        </div>
      
        <div className="teamTextCol">
          <div className="teamTextSubCol">

            <h1 className="teamName">JUNIOR GROUP</h1>
            <p className="teamText"><b>Ages:</b> 6 to 14 years old</p>
            <p className="teamText"><b>Distances:</b> All</p>
            <p className="teamText"><b>Experience Level:</b> All levels welcome</p>
            <p className="teamText"><b>Training:</b> 1-2 days per week</p>
            <p className="teamText"><b>Training Days:</b></p>
            <ul className="teamText">
              <li><b>Indoor:</b> Monday and Wednesday</li>
              <li><b>Outdoor:</b> Monday and Thursday</li>
              <li><b>Cross Country:</b> Monday and Thursday</li>
            </ul>

            <p className="teamText"><b>Seasons:</b></p>
            <ul className="teamText">
              <li>January - April: <i>Indoor Training</i></li>
              <li>May - August: <i>Outdoor Track</i></li>
              <li>September - October: <i>Cross Country</i></li>
            </ul>


            <p className="teamText"><b>Racing:</b> Meets are on some weekends, schedule to come.</p>

            <a target="_blank" href='https://www.trackie.com/club/2027-burlington-track-field-club-full-year-registration/1039548' className='teamButton'>REGISTER</a>
          </div>
        </div>
      </div>
    </>
  )
}

export default Junior
