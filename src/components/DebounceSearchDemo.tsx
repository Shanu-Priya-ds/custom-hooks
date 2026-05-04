import React, { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";
import type { SimulatedData } from "../types/Debounce";

function DebounceSearchDemo() {
    const [value, setValue] = useState("");
    const [delay, setDelay] = useState(500);
    const debouncedValue = useDebounce({ value, delay });
    const [results, setResults] = useState<SimulatedData[]>([]);
    const defaultSearchLabel = "Simulated search results";
    const [searchLabel, setSearchLabel] = useState(defaultSearchLabel);

    const updateValueState = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValue(e.target.value);
        setSearchLabel("Searching...");
        setResults([]);
    };

    const handleUpdateDelay = (e: React.ChangeEvent<HTMLInputElement>) => {
        setDelay(Number(e.target.value));
    };

    useEffect(() => {
        if (!debouncedValue) {
            setResults([]);
            return;
        }
        console.log(`Searching for: [${debouncedValue}]`);
        setSearchLabel(defaultSearchLabel);
        const simulatedResData = [
            { id: 1, item: "item1" },
            { id: 2, item: "item2" },
            { id: 3, item: "item3" },
        ];
        setResults(simulatedResData);
    }, [debouncedValue]);

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Debounce Search Demo</h2>

            <div className="flex items-center gap-3 mb-4">
                <label className="text-sm text-gray-600 whitespace-nowrap">Debounce delay (ms):</label>
                <input
                    type="number"
                    step="100"
                    min={0}
                    value={delay}
                    onChange={handleUpdateDelay}
                    className="w-24 border border-gray-300 rounded-lg px-2 py-1 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
            </div>

            <input
                type="text"
                placeholder="Type to search..."
                onChange={updateValueState}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 mb-4"
            />

            <div className="space-y-1 text-sm text-gray-600 mb-4">
                <p><span className="font-medium text-gray-700">Current input:</span> {value || <span className="italic text-gray-400">empty</span>}</p>
                <p><span className="font-medium text-gray-700">Debounced value (after {delay}ms):</span> {debouncedValue || <span className="italic text-gray-400">waiting...</span>}</p>
            </div>

            <div className="border border-gray-100 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2 text-xs font-medium text-gray-500 uppercase tracking-wide border-b border-gray-100">
                    {searchLabel}
                </div>
                {results.length > 0 ? (
                    <ul className="divide-y divide-gray-100">
                        {results.map((item) => (
                            <li key={item.id} className="px-4 py-2 text-gray-700 text-sm">
                                Results for <span className="font-semibold text-indigo-600">"{debouncedValue}"</span>: {item.item}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="px-4 py-3 text-sm text-gray-400 italic">Type to see results</p>
                )}
            </div>
        </div>
    );
}

export default DebounceSearchDemo;
