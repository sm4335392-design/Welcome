import { useState } from "react";

function Result(){
    const[value, setValue]=useState("");
    const[result, setResult]=useState("");
    const Resultcheck=()=>{
        if(value===""){
            setResult("please enter marks")
        }
        else{
            setResult( value >=50? "pass":"fail");
        }
    }
    return(
        <div>
            <input type="number" placeholder="enter the number"
            onChange={(e) =>setValue(e.target.value)} />
            <br /><br />
            <button onClick={Resultcheck}>check</button>
            <h2>{result}</h2>
        </div>
    )
}
export default Result;