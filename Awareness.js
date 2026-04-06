import React from "react";
import "./Awareness.css";

function Awareness({ setPage }) {
  return (
    <div className="awareness">

      <h1 id="aw">🛡 Ransomware Awareness</h1>

      <p id="head">
        Ransomware is a type of malware that encrypts your files and demands
        payment to restore access. Here are some ways to stay safe:
      </p>

      <div className="tips">
        <ul>
        <li>Always keep backups of your important data.</li> 
      </ul>
      <ul>
        <li>Do not open suspicious email attachments.</li>
      </ul>
       <ul>
        <li>Keep your system and software updated.</li>
      </ul>
      <ul>
        <li>Use a trusted antivirus or security software.</li>
      </ul>
      <ul>
       <li>Avoid downloading files from unknown websites.</li>
      </ul>
      </div>
      

      <button onClick={() => setPage("home")}>
        Back To Home
      </button>

    </div>
  );
}

export default Awareness;