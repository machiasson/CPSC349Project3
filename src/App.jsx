import React, { useEffect, useState } from "react";
const API_KEY="42fc6169abc1aa504f115e38d4ad140b";
const IMG="https://image.tmdb.org/t/p/w500";
export default function App(){
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(1);
  const [movies, setMovies] = useState([]);
  const [request, setRequest] = useState("");
  const [sortby, setSortby] = useState("release_date.asc");
  useEffect(() => {
    getMovies();
  }, [request, sortby, page]);
  async function getMovies(){
    let moviesAcc = [];
    let pagecount = page;
    let totalPages = total;
    while(moviesAcc.length < 20 && pagecount <= totalPages){
      let url = request
        ? `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${request}&page=${pagecount}`
        : `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&sort_by=${sortby}&page=${pagecount}`;
      const data = await (await fetch(url)).json();
      totalPages = data.total_pages;
      let movs = data.results.filter(x => x.poster_path);
      if (request) {
        movs = sortMovies(movs);
      }
      moviesAcc = moviesAcc.concat(movs);
      pagecount++;
    }
    setTotal(totalPages);
    setMovies(moviesAcc.slice(0,20));
  }
  function sortMovies(movs){
    return movs.sort((a,b) => {
      if (sortby === "release_date.asc") {
        return new Date(a.release_date) - new Date(b.release_date);
      } else if (sortby === "release_date.desc") {
        return new Date(b.release_date) - new Date(a.release_date);
      } else if (sortby === "vote_average.asc") {
        return a.vote_average - b.vote_average;
      } else if (sortby === "vote_average.desc") {
        return b.vote_average - a.vote_average;
      }
    });
  }
  return (
    <>
      <header>
        <div className="title">
          <h1>Movie Explorer</h1>
        </div>
        <div className="controlbar">
          <div className="controls">
            <input
              type="text"
              placeholder="Search movies"
              value={request}
              onChange={(e)=>{setPage(1); setRequest(e.target.value)}}
            />
            <select
              value={sortby}
              onChange={(e)=>{setPage(1); setSortby(e.target.value)}}
            >
              <option value="release_date.asc">Release Date (Asc)</option>
              <option value="release_date.desc">Release Date (Desc)</option>
              <option value="vote_average.asc">Rating (Asc)</option>
              <option value="vote_average.desc">Rating (Desc)</option>
            </select>
          </div>
        </div>
      </header>
      <main>
        <div id="movies">
          {movies.map((x,i)=>(
            <div className="movie" key={i}>
              <img src={IMG + x.poster_path} />
              <h3>{x.title}</h3>
              <p>Release Date: {x.release_date || "N/A"}</p>
              <p>Rating: {x.vote_average}</p>
            </div>
          ))}
        </div>
      </main>
      <footer>
        <button onClick={()=> page>1 && setPage(page-1)}>←</button>
        <span>Page {page} of {total}</span>
        <button onClick={()=> page<total && setPage(page+1)}>→</button>
      </footer>
    </>
  );
}