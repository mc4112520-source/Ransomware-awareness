import React from "react";
import "./Payment.css";

function Payment({ setPage }) {

  return(
    <div className="payment">

      <h1 id="req">⚠ Ransom Payment Required ⚠</h1>

      <p>Your files have been encrypted.</p>

      <p>
        To regain access to your files you must send
        <b> $599 </b> to the wallet address below.
      </p>

      <div className="wallet">
        <h2>Scan here</h2>
      </div>

      <button onClick={()=>setPage("home")} id="paybtn">
        I Paid,  Unlock Files
      </button>

    </div>
  );
}

export default Payment;