import React, { useState } from "react";
// import Nav from "./Nav";
import Home from "./Home";
import Attack from "./Attack";
import Awareness from "./Awareness";
import Payment from "./Payment";
import WhatIs from "./WhatIs";

function App(){

  const [page, setPage] = useState("home");

  return(
    <div>

      {/* <Nav /> */}

      {page === "home" && <Home setPage={setPage} />}
      {page === "attack" && <Attack setPage={setPage} />}
      {page === "awareness" && <Awareness setPage={setPage} />}
      {page === "payment" && <Payment setPage={setPage} />}
      {page === "whatis" && <WhatIs setPage={setPage} />}

    </div>
  );
}

export default App;