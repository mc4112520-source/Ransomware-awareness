import React from "react";
import "./WhatIs.css";

function WhatIs({ setPage }) {

  return(
    <div className="whatis">

      <h1>What is Ransomware?</h1>

      <p>
        Ransomware is a type of malicious software (malware) that blocks
        access to a computer system or encrypts the user's files until
        a ransom payment is made.
      </p>

      <p>
        In a ransomware attack, the victim’s files become inaccessible
        and a warning message appears on the screen demanding payment
        to restore access.
      </p>

      <p>
        These attacks usually spread through infected email attachments,
        unsafe downloads, or malicious websites.
      </p>

      <button onClick={()=>setPage("home")} id="hmbtn">
        Back to Home
      </button>

    </div>
  )
}

export default WhatIs;