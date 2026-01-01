import "./App.css";
import { useState } from "react"
function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchJoke = async () => {
    setLoading(true);
    setError(false);

    try{
      const response = await fetch(
          "https://official-joke-api.appspot.com/random_joke"
      );
      
      if(!response.ok){
        throw new Error("Failed to fetch");
      }

      const data = await response.json();
      setJoke(data);
    }catch(err){
      setError(true);
      setJoke(null);
    }finally {
      setLoading(false);
    }
  } 
return (
   <div className="container">
     <div className="card">
         <h1>Random Joke</h1>
         <p className="subtitle">Click the button to fetch a fresh one.</p>

         <button onClick={fetchJoke} disabled={loading}>
            {loading ? "Fetching..." : "Fetch joke"}
         </button>

         {!joke && !error && !loading && (
          <p className="muted">No joke yet.</p>
        )}
        

        {joke && !error && (
          <p className="joke">
            {joke.setup}
            <br/>
            <strong>{joke.punchline}</strong>
          </p>
        )}

        {error && (
           <>
              <p className="error">Could not fetch a joke. Try again.</p>

              <button className="retry" onClick={fetchJoke}>
              Try again
            </button>
           </>

        )}
     </div>
   </div>
)
}

export default App
