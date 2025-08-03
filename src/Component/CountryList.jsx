import CountryItem from "./CountryItem";
import Styles from "./CountryList.module.css";
import Spinner from "./Spinner";
import {getUniqueItems} from "../Functions/Functions"
import { useCity } from "../contexts/CityContext";

function CountryList() {
  const {cities, isLoading} = useCity();
  
  let countries = getUniqueItems(cities, "country");

  console.log(countries)

  if (isLoading) {
    return <Spinner />;
  }

  console.log(countries);
  return (
    <ul className={Styles.countryList}>
      {countries.map((country) => (
        <CountryItem key={country.id} country={country} />
      ))}
    </ul>
  );
}

export default CountryList;
