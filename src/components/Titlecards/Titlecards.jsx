import React, { useEffect, useRef, useState } from 'react'
import './Titlecards.css';
import { Link } from 'react-router-dom';

const Titlecards = ({ title, category }) => {
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef();

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiZmE2NjFhYTUwMjM5ZmViMTEwOGI4ZDliOWFkNTI0OSIsIm5iZiI6MTc1NjU3NTc4Ni4yNiwic3ViIjoiNjhiMzM4MmE2ZTY1ODBiZTI0Mzk3NWIxIiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.fF8RmDONrTxfoyFyFUkoF47QcQeH-L2i6tgANgojZIQ'
    }
  };

  // Fetch data
  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`,
      options
    )
      .then(res => res.json())
      .then(res => setApiData(res.results || []))
      .catch(err => console.error(err));
  }, [category]);

  // Handle mouse wheel → horizontal scroll
  const handleWheel = (event) => {
    event.preventDefault();
    if (cardsRef.current) {
      cardsRef.current.scrollLeft += event.deltaY;
    }
  };

  return (
    <div className='title-cards'>
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div 
        className='card-list' 
        ref={cardsRef}
        onWheel={handleWheel}
      >
        {apiData.map((card, index) => (
          <Link to={`/player/${card.id}`} className='card' key={index}>
            <img 
              src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`} 
              alt={card.original_title} 
            />
            <p>{card.original_title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Titlecards;
