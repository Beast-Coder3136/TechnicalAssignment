import { useState } from 'react'
import './App.css'
import { useEffect } from 'react';

function App() {
  const [query, setQuery] = useState("");
  const [proposal, setProposal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [historyLoading , setHistoryLoading ] = useState(false) ;
  const [history, setHistory] = useState([])

  useEffect(() => {
    const getHistory = async () => {
      setHistoryLoading(true)
      const res = await fetch("https://technicalassignment.onrender.com/api/events", {
        method: "GET"
      });
      const data = await res.json();
      setHistory([...data.events])
      setHistoryLoading(false)
    }
    getHistory()
  }, [])

  const handleSubmit = async () => {
    setLoading(true)
    console.log(query)
    const res = await fetch("https://technicalassignment.onrender.com/api/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ userInput: query })
    })
    const data = await res.json();
    setProposal(data.event)
    setQuery("");
    setLoading(false)
  }

  return (
    <div className='flex flex-col  gap-8 bg-white  h-screen px-8'>
      <div>
        <h1 className='font-bold text-2xl text-center' > AI Event Concierge Platform </h1>
      </div>
      <div className='flex flex-col gap-4  items-center'  >
        <label className='font-bold text-xl' > Proposal Input  </label>
        <textarea
          id="event-query"
          rows={4}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='e.g. "A 10-person leadership retreat in the mountains for 3 days with a $4k budget"'
          className="w-md text-sm text-gray-800 border border-gray-200 rounded px-3 py-2.5 resize-none focus:outline-none focus:ring-1 focus:ring-gray-400 placeholder-gray-400"
        />
        <button
          className='border-2 border-solid px-4  rounded-lg cursor-pointer bg-slate-300'
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Please wait..." : "Generate"}
        </button>
      </div>
      <div className='flex justify-center'>
        {
          proposal && <div className='flex flex-col gap-4  border max-w-sm bg-slate-100 min-w-md rounded-lg p-4 shadow-lg' >
            <h2 className='font-semibold text-xl text-center' > Result</h2>
            <div className='flex flex-col gap-2 justify-center'>
              <p><span className='font-semibold'>Venue Name :  </span>  <span>{proposal?.venueName}</span>  </p>
              <p><span className='font-semibold'>Loactions : </span>  <span>{proposal?.location}</span>  </p>
              <p><span className='font-semibold'>Estimated Cost : </span>  <span>{proposal?.estimatedCost}</span>  </p>
              <p><span className='font-semibold'>Justification  : </span>  <span>{proposal?.justification}</span>  </p>
            </div>
          </div>
        }
      </div>

      <div className='flex flex-col gap-4' >
        <h1 className='text-2xl font-bold text-center' >Previous Searches </h1>
        {historyLoading && <h1 className='text-2xl font-bold text-start' >Loading History...</h1>}
           <div className='grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
          {  history.map((h, idx) => (
            <div className='flex flex-col my-4 gap-4 border  bg-slate-100  rounded-lg p-4 shadow-lg ' >
              <h2 className='font-semibold text-xl text-center' >Search Proposal</h2>
              <div className='flex flex-col gap-2 justify-center'>
                <p><span className='font-semibold'>Venue Name :  </span>  <span>{h?.venueName}</span>  </p>
                <p><span className='font-semibold'>Loaction : </span>  <span>{h?.location}</span>  </p>
                <p><span className='font-semibold'>Estimated Cost : </span>  <span>{h?.estimatedCost}</span>  </p>
                <p><span className='font-semibold'>Justification  : </span>  <span>{h?.justification}</span>  </p>
              </div>
            </div>
          ))
        }
        </div> 
      </div>

    </div>
  );
}

export default App
