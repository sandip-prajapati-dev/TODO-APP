import seriesData from '../api/seriesData';
import SeriesCard from "./seriesCard"; // Make sure this is a default export

const Netflixseries = () => {     //parent class = Netflixseries
  return (
    <ul className="grid grid-three-cols">
      {seriesData.map((curElem) => (                    //child class =seeisCard
        <SeriesCard key={curElem.id} curElem={curElem} /> //curElem = props
      ))}
    </ul>
  );
};

export default Netflixseries;
