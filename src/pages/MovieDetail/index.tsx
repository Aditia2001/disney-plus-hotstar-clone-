import { useNavigate, useParams } from "react-router-dom";
import BannerDetail from "../../components/BannerDetail";
import BannerMask from "../../components/BannerMask";
import ContentCard from "../../components/ContentCard";
import ImageBanner from "../../components/ImageBanner";
import ScrollableSection from "../../components/ScrollableSection";
import SectionItem from "../../components/ScrollableSection/SectionItem";
import useFetch from "../../Hooks/useFetch";
import { API_KEY } from "../../constants";

const MovieDetail = () => {
  // hook navigate yang mengembalikan function
  const navigate = useNavigate();
  // useParamg mengembalikan sebuah objek
  const { id } = useParams();

  const { data } = useFetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`
  );

  const { data: similarMoviesData } = useFetch(
    `https://api.themoviedb.org/3/movie/${id}/similar?api_key=${API_KEY}`
  );

  console.log(similarMoviesData);
  let titleScrollable: string = "";

  return (
    <div>
      <ImageBanner
        src={`https://image.tmdb.org/t/p/original${data?.backdrop_path}`}
        alt={data?.title}
      />
      <BannerDetail
        title={data?.title}
        overview={data?.overview}
        releaseDate={data?.release_date}
        genres={data?.genres?.map((genreItem: any) => ({
          id: genreItem.id,
          name: genreItem.name,
        }))}
        language={data?.original_language}
      />
      <BannerMask>
        {similarMoviesData?.total_results === 0
          ? (titleScrollable = "There Is No Similar Movie Yet")
          : (titleScrollable = "Similar Movie")}
        <ScrollableSection title={titleScrollable}>
          {similarMoviesData?.results.map((movieItem: any) => (
            <SectionItem key={movieItem.id}>
              <ContentCard
                onClick={() => navigate(`/movie/${movieItem.id}`)}
                title={movieItem.title}
                description={movieItem.overview}
                posterImage={`https://image.tmdb.org/t/p/original${movieItem?.poster_path}`}
                bannerImage={`https://image.tmdb.org/t/p/original${movieItem?.backdrop_path}`}
              />
            </SectionItem>
          ))}
        </ScrollableSection>
      </BannerMask>
    </div>
  );
};

export default MovieDetail;
