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
import useAuthState from "../../Hooks/useAuthState";

const Home = () => {
  // hook navigate yang mengembalikan function
  const navigate = useNavigate();
  const { loading, data } = useFetch(
    `https://api.themoviedb.org/3/trending/all/day?api_key=${API_KEY}`
  );
  console.log({ loading, data });

  const firstContent = data?.results?.[0] || {};

  const { genres } = useGenre();

  const genreNames = useMapGenreIdToName(firstContent.genre_ids, genres);

  const auth = useAuthState();

  const sectionTitle = auth
    ? `Hi ${auth.displayName}, recommended for you`
    : "recomended for you";
  return (
    <div>
      <ImageBanner
        src={`https://image.tmdb.org/t/p/original${firstContent.backdrop_path}`}
        alt={firstContent.title || firstContent.name}
      />
      <BannerDetail
        title={firstContent.title ?? firstContent.name}
        overview={firstContent.overview}
        releaseDate={firstContent.release_date || firstContent.first_air_date}
        genres={genreNames}
        language={firstContent.original_language}
      />
      <BannerMask>
        <ScrollableSection title={sectionTitle}>
          {!loading &&
            data &&
            data.results.map((content: any) => (
              <SectionItem key={content.id}>
                <ContentCard
                  onClick={() =>
                    navigate(
                      `/${content.media_type === "movie" ? "movie" : "tv"}/${
                        content.id
                      }`
                    )
                  }
                  title={content.title ?? content.original_name}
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

export default Home;
