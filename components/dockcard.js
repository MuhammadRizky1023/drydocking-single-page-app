export default function DockCard ({dock}){
    return(
        <article className="card">
           <img src="/placeholder.jpeg" alt="dock" className="thumb"/>
            <div className="card-body">
                <h3>{dock.name}</h3>
                <p className="muted">{dock.location} • {dock.capacity} ton</p>
                <p>Available from: {dock.availableFrom}</p>
                <p>Price/day: ${dock.pricePerDay}</p>
                <p>Status: <strong>{dock.status}</strong></p>
            </div>
        </article>
    )
}