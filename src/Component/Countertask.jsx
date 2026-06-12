import { useState } from "react";

function Countertask(){
    const[value, setValue]=useState(0);
    const Increase=()=>{
setValue(value+1);
    }
    const decrease=()=>
       {
         if(value>0){
        
        setValue(value-1);
             }    }
    const reset=()=>{
        setValue(0);
    }
    return(
        <div>
           <h1>Counter system</h1>
           <h2>{value}</h2>
           <button onClick={Increase}>Increase</button>
           <button onClick={decrease}>decrease</button>
           <button onClick={reset}>Reset</button>

        </div>
    )
}
export default Countertask;