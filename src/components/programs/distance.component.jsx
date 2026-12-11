import {Button} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from 'react';
import '../../styles/teams.css';

import Footer from "../socialFooter.component";

import DistanceImage from "../../assets/distanceTeam.jpeg";

function Distance() {
  const navigate = useNavigate();

  return (
    <>
      <title>Programs | Burlington Track and Field Club</title>
      <meta name="description" content="Discover the Senior Distance program offered by the Burlington Track and Field Club, catering to runners of high school age and up. From training sessions to competitive events, find your perfect fit with us today!"/>
      <div className="teamRow">
        <div className="teamImageCol">
          <img className="teamImage" src={DistanceImage} alt="Burlington's Senior Distance Team celebrating after a Cross Country Meet"/>
        </div>
      
        <div className="teamTextCol">
          <div className="teamTextSubCol">
            <h1 className="teamName">SENIOR DISTANCE TEAM</h1>
            <p className="teamText"><b>Ages:</b> Highschool age and up</p>
            <p className="teamText"><b>Distances:</b> Middle and Long distance (800m and up)</p>
            <p className="teamText"><b>Experience Level:</b> Should be able to run at least 4km</p>
            <p className="teamText"><b>Training:</b> 2-3 days per week</p>
            <p className="teamText"><b>Training Days:</b></p>
            <ul className="teamText">
              <li>Monday and Wednesday evenings</li>
              <li>Saturday mornings</li>
            </ul>

            <p className="teamText"><b>Seasons:</b></p>
            <ul className="teamText">
              <li>January - April: <i>Indoor Training</i></li>
              <li>May - August: <i>Outdoor Track</i></li>
              <li>September - December: <i>Cross Country + Outdoor and Indoor Training</i></li>
            </ul>

            <p className="teamText"><b>Racing:</b> Meets are on some weekends, schedule to come.</p>
            
            <a target="_blank" href='https://www.trackie.com/club/2027-burlington-track-field-club-indoor-only-registration-junior-program-is-full/1039952/' className='teamButton'>REGISTER</a>
          </div>
          
        </div>
      </div>
    </>
  )
}

export default Distance
