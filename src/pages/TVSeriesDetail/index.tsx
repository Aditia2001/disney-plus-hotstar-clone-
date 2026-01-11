import { useParams } from "react-router-dom";
import BannerDetail from "../../components/BannerDetail";
import BannerMask from "../../components/BannerMask";
import ImageBanner from "../../components/ImageBanner";
import styles from "./index.module.css";
import EpisodeItem from "./EpisodeItem";
import useFetch from "../../Hooks/useFetch";
import { API_KEY } from "../../constants";
import { useEffect, useState } from "react";

interface PropsGenre {
  id: number;
  name: string;
}
const TVSeriesDetail = () => {
  const [activeSeason, setActiveSeason] = useState(1);
  const { id } = useParams();

  const { data, loading } = useFetch(
    `https://api.themoviedb.org/3/tv/${id}?api_key=${API_KEY}`
  );

  console.log((data?.seasons[0]?.season_number === 0) === false);

  useEffect(() => {
    data?.seasons[0]?.season_number === 0
      ? setActiveSeason(0)
      : setActiveSeason(1);
  }, [loading]);

  const { data: seasonData } = useFetch(
    `https://api.themoviedb.org/3/tv/${id}/season/${activeSeason}?api_key=${API_KEY}`
  );

  // hook navigate yang mengembalikan function

  return (
    <div>
      <ImageBanner
        alt={data?.name}
        src={`https://image.tmdb.org/t/p/original${data?.backdrop_path}`}
      />
      <BannerDetail
        title={data?.name}
        overview={data?.overview}
        releaseDate={data?.first_air_date}
        genres={data?.genres?.map((genreItem: PropsGenre) => ({
          id: genreItem.id,
          name: genreItem.name,
        }))}
        language={data?.original_language}
      />
      <BannerMask>
        <h1 className={styles.seasonTitle}> Seasons</h1>
        <div className={styles.tabSection}>
          {data?.seasons?.map((seasonItem: any) => {
            return (
              <span
                data-active={seasonItem.season_number === activeSeason}
                key={seasonItem.id}
                onClick={() => setActiveSeason(seasonItem.season_number)}
              >
                {seasonItem.name}
              </span>
            );
          })}
        </div>
        <div>
          {seasonData?.episodes?.map((episode: any) => {
            return (
              <EpisodeItem
                key={episode.id}
                imageUrl={`https://image.tmdb.org/t/p/w500${episode.still_path}`}
                title={episode.name}
                season={episode.season_number}
                episode={episode.episode_number}
                date={episode.air_date}
                desc={episode.overview}
                duration={episode.runtime + "m"}
              />
            );
          })}
        </div>
      </BannerMask>
    </div>
  );
};

export default TVSeriesDetail;
