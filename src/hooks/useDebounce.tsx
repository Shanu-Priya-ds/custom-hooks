import { useEffect, useState } from "react";

function useDebounce({value,delay}){


    const [debouncedValue, setDeboucedValue] = useState(value);
   // const debouncedValue =value;

   useEffect(()=>{
    const timeOut = setTimeout(()=>{
        //update debounced value
        setDeboucedValue(value);
    }, [delay,value]);

    return(()=>{
        clearTimeout(timeOut);
    })

   },[value])
    return debouncedValue;
    
}