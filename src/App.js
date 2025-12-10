import React from "react";
import Card from "./components/Card";
import profilePic from "./components/profile-pic.jpeg";


function App() {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <Card
        image=
        {profilePic}
        name="Sarah Shaikh"
      
      />
    </div>
  );
}

export default App;



