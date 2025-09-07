import React, { useEffect, useState } from 'react';
import './Player.css';
import backIcon from '../../assets/back_arrow_icon.png';
import { useParams, useNavigate } from 'react-router-dom';

const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(true); // ✅ loading state

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization:
        'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiZmE2NjFhYTUwMjM5ZmViMTEwOGI4ZDliOWFkNTI0OSIsIm5iZiI6MTc1NjU3NTc4Ni4yNiwic3ViIjoiNjhiMzM4MmE2ZTY1ODBiZTI0Mzk3NWIxIiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.fF8RmDONrTxfoyFyFUkoF47QcQeH-L2i6tgANgojZIQ',
    },
  };

  useEffect(() => {
    setLoading(true); // start loading

    fetch(
      `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
      options
    )
      .then((res) => res.json())
      .then((res) => {
        if (!res.results || res.results.length === 0) {
          setApiData(null);
          return;
        }

        const officialTrailer = res.results.find(
          (video) =>
            video.name.toLowerCase().includes('official trailer') &&
            video.site === 'YouTube'
        );

        const normalTrailer = res.results.find(
          (video) => video.type === 'Trailer' && video.site === 'YouTube'
        );

        const fallback = res.results.find((video) => video.site === 'YouTube');

        setApiData(officialTrailer || normalTrailer || fallback || null);
      })
      .catch((err) => {
        console.error(err);
        setApiData(null);
      })
      .finally(() => setLoading(false)); // ✅ stop loading
  }, [id]);

  return (
    <div className="player">
      <img
        src={backIcon}
        alt="Back"
        onClick={() => navigate(-1)}
        style={{ cursor: 'pointer' }}
      />

      {loading ? (
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading trailer...</p>
        </div>
      ) : apiData?.key ? (
        <>
          <iframe
            width="90%"
            height="90%"
            src={`https://www.youtube.com/embed/${apiData.key}`}
            title={apiData.name}
            frameBorder="0"
            allowFullScreen
          ></iframe>
          <div className="player-info">
            <p>{apiData.published_at?.slice(0, 10)}</p>
            <p>{apiData.name}</p>
            <p>{apiData.type}</p>
          </div>
        </>
      ) : (
        <p>No trailer available</p>
      )}
    </div>
  );
};

export default Player;
