import React from "react";
import "./Home.css";

function Home({ setPage }){

  return(
    <div className="home">

      <h1>Ransomware Awareness Simulation</h1>

      <p>
        Learn how ransomware attacks work and
        how to protect your system from cyber threats.
      </p>

      <div className="btns">

        <button onClick={()=>setPage("attack")}>
          Start Simulation
        </button>
        <button onClick={()=>setPage("whatis")}>
What is Ransomware?
</button>

        <button onClick={() => setPage("awareness")}>
  Awareness Tips
</button>


      </div>

    </div>
  )
}

export default Home;