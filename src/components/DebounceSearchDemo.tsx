import React, { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";
import type { Debounce, SimulatedData } from "../types/Debounce";

function DebounceSearchDemo(){

    const [value, setValue] = useState("");
    const [delay, setDelay] = useState(500);
    const debouncedValue = useDebounce({value, delay});
    const [results, setResults] = useState<SimulatedData[]>([]);
    const defaultSearchLabel = "Simulated search results";
    const[searchLabel, setSearchLabel] = useState(defaultSearchLabel);

    const updateValueState = (e:React.ChangeEvent<HTMLInputElement>) =>{
        setValue(e.target.value);
        setSearchLabel("Searching...")
         setResults([]);
    }


    const handleUpdateDelay = (e:React.ChangeEvent<HTMLInputElement>) =>{
        setDelay(Number(e.target.value));
    }

    useEffect(()=>{
        if(!debouncedValue){
            setResults([]);
            return;
        }
        console.log(`Searching for: [${debouncedValue}]`);
        setSearchLabel(defaultSearchLabel);
        const simulatedResData = [{id:1, item: "item1"}, {id:2, item: "item1"}, {id:3, item: "item1"}]; 
        setResults(simulatedResData);

    },[debouncedValue]);

    return <>
    <h1>Debounce Search Demo</h1>
    <div>
        <label>Debounce delay (ms):</label>
        <input type="number" step="100" min={0} value={delay} onChange={handleUpdateDelay}/>    
    </div>
    <input type="text" placeholder="Type to Search" onChange={updateValueState} />
    
    <label>Current Input: {value}</label>
    <label>Debounced Value (after {delay}ms) :</label>
    <label>{searchLabel}:</label>

    {(results && results.length>0) ?
      <ul>{results.map((item) => <li key={item.id}>Results for "{debouncedValue}" : {item.item}</li>)}</ul>
    : <span>Type to see the results</span>}
    </>
}

export default DebounceSearchDemo;