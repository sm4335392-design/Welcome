import { useState } from "react";
function Vote(){
    const[value, setValue]=useState("");
     const[result, setResult]=useState("");

     const checkAge=()=>{
        if(value===""){
            setResult("please enter a number");

        }
        else if(value<0){
            setResult("Negative number now allow");
        }
        else if (value<18){
            setResult("You are not eligible to vote.");
        }
        else{
            setResult("You are eligible to vote.")
        };
     }
     return(
        <div>
            <h2>Vote machine</h2>
            <input type="text" 
            placeholder="enter the number"
            onChange={(e) =>setValue(e.target.value)}/>
            <br /><br />
            <button onClick={checkAge}>Check</button>
            <h2>{result}</h2>
        </div>
     )
}
export default Vote;