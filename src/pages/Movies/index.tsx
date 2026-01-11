import { useNavigate } from "react-router-dom";
import BannerDetail from "../../components/BannerDetail";
import BannerMask from "../../components/BannerMask";
import ContentCard from "../../components/ContentCard";
import ImageBanner from "../../components/ImageBanner";
import ScrollableSection from "../../components/ScrollableSection";
import SectionItem from "../../components/ScrollableSection/SectionItem";
import useFetch from "../../Hooks/useFetch";
import useGenre from "../../Hooks/useGenre";
import { API_KEY } from "../../constants";
import useMapGenreIdToName from "../../Hooks/useMapGenreIdToName";

const Movies = () => {
  // hook navigate yang mengembalikan function
  const navigate = useNavigate();
  const { loading, data } = useFetch(
    `https://api.themoviedb.org/3/trending/movie/day?api_key=${API_KEY}`
  );
  console.log({ loading, data });

  const firstContent = data?.results?.[0] || {};

  const { genres } = useGenre();

  const genreNames = useMapGenreIdToName(firstContent.genre_ids, genres);
  return (
    <div>
      <ImageBanner
        src={`https://image.tmdb.org/t/p/original${firstContent.backdrop_path}`}
        alt={firstContent.title}
      />
      <BannerDetail
        title={firstContent.title}
        overview={firstContent.overview}
        releaseDate={firstContent.release_date}
        genres={genreNames}
        language={firstContent.original_language}
      />
      <BannerMask>
        <ScrollableSection title="Popular Movies">
          {!loading &&
            data &&
            data.results.map((content: any) => (
              <SectionItem key={content.id}>
                <ContentCard
                  onClick={() => navigate(`/movie/${content.id}`)}
                  title={content.title}
                  description={content.overview}
                  posterImage={`https://image.tmdb.org/t/p/w500${content.poster_path}`}
                  bannerImage={`https://image.tmdb.org/t/p/w500${content.backdrop_path}`}
                />
              </SectionItem>
            ))}
        </ScrollableSection>
      </BannerMask>
    </div>
  );
};

export default Movies;
