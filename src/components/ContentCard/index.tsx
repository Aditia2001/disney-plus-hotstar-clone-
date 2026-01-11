import styles from "./index.module.css";

interface Props {
  title: string;
  description: string;
  posterImage: string;
  bannerImage: string;
  onClick?: () => void;
}

const ContentCard = (props: Props) => {
  const { title, description, posterImage, bannerImage, onClick } = props;
  return (
    <div className={styles.container} onClick={onClick}>
      <div className={styles.content}>
        <div className={styles.poster}>
          <img width="100%" src={posterImage} />
        </div>
      </div>

      <div className={styles.detail}>
        <div className={styles.bannerWrapper}>
          <img width="100%" src={bannerImage} alt="" />
        </div>
        <div className={styles.detailWrapper}>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
};

export default ContentCard;
