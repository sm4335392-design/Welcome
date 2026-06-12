import { useState } from "react";

function Moderator(){
    const [value, setValue]= useState("");
    const [result, setResult]=useState("");

    const Checkaccess=()=>{
        if(value==="" ){
            setResult("enter the role (admin/moderator)");
        }
        else if(
            value.toLowerCase()==="admin"||
            value.toLowerCase()==="moderator"){
                setResult("Access Granted");
            }
            else{
                setResult("Access denied");
            }
    }
    return(
        <div>
            <h2>Check Access</h2>
            <input type="text" 
            placeholder="enter the role(admin/moderator)"
            onChange={(e)=>setValue(e.target.value)}/>

            <br /><br />
            <h2>{result}</h2>
            <button onClick={Checkaccess}>check</button>
        </div>
    )
}
export default Moderator;