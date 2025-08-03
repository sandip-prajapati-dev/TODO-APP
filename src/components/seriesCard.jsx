import styles from "./Netflix.module.css";
import styled from "styled-components";

// ✅ Moved OUTSIDE the component
const ButtonWatch = styled.button`
  background-color: ${(props) => (props.$rating >= 8.5 ? "#7dcea0" : "#f7dc6f")};
  padding: 1.2rem 2.4rem;
  border: none;
  cursor: pointer;
  font-size: 1.6rem;
  transition: all 0.3s ease-in-out;
  font-weight: bold;
`;

const Rating = styled.h3`
  font-size: 1.6rem;
  color: red;
  text-transform: capitalize; /* fixed typo: capitylize → capitalize */
`;

const SeriesCard = ({ curElem }) => {
  const { image_url, name, rating, description, cast, genre, watch_url } = curElem;

  const ratingClass = rating >= 8.5 ? styles.super_hit : styles.average;

  return (
    <li className={styles.card}>
      <div>
        <img
          src={image_url}
          alt={name}
          className="card-image"
          width="40%"
          height="40%"
        />
      </div>
      <div className={styles["card-content"]}>
        <div className="flex flex-col gap-6 py-[3.2rem] px-[1.2rem]">
        <h2>Name: {name}.</h2>
        <Rating>
          Rating:{" "}
          <span className={`${styles.rating} ${ratingClass}`}>{rating}</span>
        </Rating>
        <p className="text-3xl font-bold underline text-cyan-300">
          Description: {description}
        </p>
        <p>Genre: {genre.join(", ")}</p>
        <p>Cast: {cast.join(", ")}</p>
        <a href={watch_url} target="_blank" rel="noreferrer">
          <ButtonWatch $rating={rating}>Watch Now</ButtonWatch>
        </a>
      </div>
      </div>
    </li>
  );
};

export default SeriesCard;
