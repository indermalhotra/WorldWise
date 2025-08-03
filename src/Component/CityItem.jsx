import { Link } from "react-router-dom";
import style from "./CityItem.module.css";
import { useCity } from "../contexts/CityContext";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    //weekday: "long",
  }).format(new Date(date));

function CityItem({ city }) {
  const {currentCity, deleteCity} = useCity();
  const { cityName, emoji, date, id, position } = city;
  const {lat, lng} = position;

  function deleteCityHandler(e){
    console.log(id);
    e.preventDefault();
    deleteCity(id);
  }

  return (
    <li >
      <Link className={`${style.cityItem} ${currentCity.id === id ? style["cityItem--active"] :""}`} to={`${id}?lat=${lat}&lng=${lng}`}>
        <span className={style.emoji}>{emoji}</span>
        <h2 className={style.name}>{cityName}</h2>
        <time className={style.date}>{formatDate(date)}</time>
        <button className={style.deleteBtn} onClick={deleteCityHandler}>&times;</button>
      </Link>
    </li>
  );
}

export default CityItem;
