import React from "react";
import {useState} from "react";
import profilePic from "./profile-pic.jpeg";


function Card(props) {
    const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div className="card">
      <img className="card-image" src={props.image} alt="profile" >
      </img>

     

      <h2 className="card-name">{props.name}</h2>
      <p className="card-description">{props.description}</p>

  <button 
  className="follow-btn"
  onClick={() => setIsFollowing(!isFollowing)}
>
  {isFollowing ? "Following" : "Follow"}
</button>
    </div>
  );
}

export default Card;



