import { useState } from "react";
import ContentCard from "../../components/ContentCard";
import styles from "./index.module.css";
import useFetch from "../../Hooks/useFetch";
import { API_KEY } from "../../constants";
import useDebounce from "../../Hooks/useDebounce";
import { useNavigate } from "react-router-dom";

const Search = () => {
  const [search, setSearch] = useState("");

  const deBounceSearch = useDebounce(search);

  const { data: movieData, loading: movieLoading } = useFetch(
    `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${deBounceSearch}`
  );

  const { data: tvData, loading: tvLoading } = useFetch(
    `https://api.themoviedb.org/3/search/tv?api_key=${API_KEY}&query=${deBounceSearch}`
  );

  const handleChange = (e: any) => {
    setSearch(e.target.value);
  };

  const navigate = useNavigate();
  return (
    <div>
      <div className={styles.searchBar}>
        <span className="material-symbols-outlined">search</span>
        <input
          value={search}
          onChange={handleChange}
          type="text"
          placeholder="Movies, shows, and more"
        />
      </div>
      {movieLoading || tvLoading ? (
        <div>
          <h1
            style={{
              color: "white",
              textAlign: "center",
            }}
          >
            Loading...
          </h1>
        </div>
      ) : (
        <>
          <h1
            style={{
              color: "white",
              textAlign: "center",
            }}
          >
            Movies
          </h1>
          <div className={styles.contentGrid}>
            {movieData?.results &&
              movieData.results.length > 0 &&
              movieData.results.map((movieItem: any) => (
                <ContentCard
                  key={movieItem.id}
                  title={movieItem.title}
                  description={movieItem.overview}
                  posterImage={`https://image.tmdb.org/t/p/w500${movieItem.poster_path}`}
                  bannerImage={`https://image.tmdb.org/t/p/w500${movieItem.backdrop_path}`}
                  onClick={() => navigate(`/movie/${movieItem.id}`)}
                />
              ))}
          </div>

          <h1
            style={{
              color: "white",
              textAlign: "center",
            }}
          >
            Tv Series
          </h1>
          <div className={styles.contentGrid}>
            {tvData?.results &&
              tvData.results.length > 0 &&
              tvData.results.map((tvItem: any) => (
                <ContentCard
                  title={tvItem.name}
                  description={tvItem.overview}
                  posterImage={`https://image.tmdb.org/t/p/w500${tvItem.poster_path}`}
                  bannerImage={`https://image.tmdb.org/t/p/w500${tvItem.backdrop_path}`}
                  onClick={() => navigate(`/tv/${tvItem.id}`)}
                />
              ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Search;
