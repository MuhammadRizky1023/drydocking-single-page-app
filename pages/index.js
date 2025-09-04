import { filterDocks, getAllDocks } from "@/lib/docks";
import { useState } from "react";
import Header from './../components/header';
import DockCard from "@/components/dockcard";
import Filtering from "@/components/filter";

export default function Home({initialDocks}) {
  const [docks, setDocks] = useState(initialDocks);
  const [loading, setLoading] = useState(false);

  async function filterChange(query){
    setLoading(true);
    try {
      const filtered = filterDocks(query || {})
      setDocks(filtered);
    } finally{
      setLoading(false);
    }
  }

  function reset(){
    setDocks(getAllDocks());
  }
  return (
    <div>
      <Header />
      <main className="container">
        <Filtering onChange={filterChange}/>
        <div className="controls">
          <button onClick={()=>filterChange({status: 'available'})}>Show available</button>
          <button onClick={reset}>Reset</button>
        </div>
        {loading ? <p>Loading</p> :(
          <section className="grid">
            {
              docks.length === 0 ? (
                <p>No dry docks match your filters.</p>
              ): docks.map(dock => (
                <DockCard key={dock.id} dock={dock} />
              ))
            }
          </section>
        )}
      </main>
    </div>
  );
}

export function getStaticProps(){
  const initialDocks = getAllDocks()
  return{props: {initialDocks}}
}