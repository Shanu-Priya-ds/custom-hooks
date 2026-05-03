function DebounceSearchDemo(){
    return <>
    <h1>Debounce Search Demo</h1>
    <div>
        <label>Debounce delay (ms):</label>
        <input type="number" step="100" min={0}/>    
    </div>
    <input type="text" placeholder="Type to Search" />
    
        <label>Current Input:</label>
    <label>Debounced Value (after 300ms) :</label>
    <label>Simulated Search Results:</label>
    </>
}

export default DebounceSearchDemo;