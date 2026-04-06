import React, { useState, useEffect } from "react";
import "./Attack.css";
import warningSound from "./warning.mp3";

function Attack({ setPage }) {

  const [time, setTime] = useState(10);
  const [flash, setFlash] = useState(false);
  const [files,setfiles] = useState ([]);

  useEffect(() => {

    const timer = setInterval(() => {

      setTime(prev => {

        if(prev <= 1){
          clearInterval(timer);
          setFlash(true);

          const audio = document.getElementById("alarm");
          if(audio){
            audio.loop = true;
            audio.play().catch(()=>{});
          }

          return 0;
        }

        return prev - 1;
      });

    }, 1000);

    return () => clearInterval(timer);

  }, []);


  const fakefiles = [
    "photo.jpg",
    "project.docx",
    "data.xlsx",
    "passwords.txt",
    "system32.dll",
    "backup.zip"
  ];


  useEffect(()=>{
    if (time === 0) {

      let i =0;

      const encrypt = setInterval(()=>{
        setfiles(prev => [...prev, fakefiles[i]]);
        i++;

        if (i===fakefiles.length) {
          clearInterval(encrypt);
        }

      },800);

    }
  })


 return(
  <div className={flash ? "attack flash" : (time > 0 ? "attack waiting" : "attack")}>

    {time > 0 && (
      <>
        <h1 id="warning">⚠ YOUR FILES ARE ENCRYPTED ⚠</h1>

        <h2>System Locking In: {time} seconds</h2>

        <br/><br/>

        <p>All your files have been locked.</p>
      </>
    )}

    {time === 0 && (
      <h1 id="lock">System locked ⚠</h1>
    )}

    <div className="files">
      {files.map((file,index)=>(
        <h3 key={index}>
          Encrypting: {file}
        </h3>
      ))}
    </div>

    
   <button onClick={()=>setPage("payment")}>
  Pay $ 599 To unlock
</button>

    <audio id="alarm" src={warningSound}></audio>

  </div>
);
}

export default Attack;