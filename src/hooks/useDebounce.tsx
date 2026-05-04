import { useEffect, useState } from "react";
import type { Debounce } from "../types/Debounce";

function useDebounce({value,delay}:Debounce){


    const [debouncedValue, setDeboucedValue] = useState(value);
   // const debouncedValue =value;

   useEffect(()=>{
    console.log("inside useeffect")
    const timeOut = setTimeout(()=>{
        //update debounced value
        setDeboucedValue(value);
        console.log(debouncedValue);
    }, delay);

    return(()=>{
        console.log("inside cleartimeout");
        clearTimeout(timeOut);
    })

   },[delay, value])
    return debouncedValue;
    
}

export default useDebounce;