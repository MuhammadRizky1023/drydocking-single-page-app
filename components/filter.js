import { useState } from "react";

export default function Filtering ({onChange}){
    const [quality, setQuality] = useState('');
    const [minCapacity, setMinCapacity] = useState('');
    const [status, setStatus] = useState('all');

    function submitFilter(e){
        e.preventDefault();
        onChange({quality,  minCapacity: minCapacity || undefined , status})
    }
    return(
        <form className="filter" onSubmit={submitFilter}>
            <input 
            aria-label="search"
            placeholder="Search name or location"
            value={quality}
            onChange={e=>setQuality(e.target.value)}
            />
            <input 
            aria-label="min-capacity"
            placeholder="Min Capacity (ton)"
            value={minCapacity}
            type="number"
            onChange={e=>setMinCapacity(e.target.value)}
            />
            <select value={status} onChange={e=>setStatus(e.target.value)}>
                <option value="all">All</option>
                <option value="available">Available</option>
                <option value="maintenance">Maintenance</option>
            </select>
            <button type="submit">Filter</button>
        </form>
    )
}