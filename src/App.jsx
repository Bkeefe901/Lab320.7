import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';


// Import components
import MovieDisplay from './components/MovieDisplay';
import Form from './components/Form';



function App() {

  const apiKey = "63bcef5";

  const [movie, setMovie] = useState(null);

  let randomNumber = Math.floor(Math.random() * 10);

  let movArray = ["John Q", "clueless", "Lethal Weapon", "alien", "jaws", "titanic", "amadeus", "airplane", "gladiator", "se7en"];

  useEffect(()=>{
    getMovie(movArray[randomNumber]);
  }, [])

  const getMovie = async (searchTerm) => {
    try{
      const response = await axios(`http://www.omdbapi.com/?apikey=${apiKey}&t=${searchTerm}`);

    const data = response.data;

    setMovie(data);
    }catch(err){
      console.error(err.message);
    }
  }

  return (
    <div className='App'>
      <Form moviesearch={getMovie}/>
      <MovieDisplay movie={movie} />
    </div>

    
  )
}

export default App
