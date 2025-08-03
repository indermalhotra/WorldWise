import { useCity } from "../contexts/CityContext";
import CityItem from "./CityItem";
import Styles from "./CityList.module.css";
import Spinner from "./Spinner";

function CityList() {
    const {cities, isLoading} = useCity();
    console.log(cities,isLoading)
    if (isLoading){
        return <Spinner/>
    }

    return (
        <ul className={Styles.cityList}>
           {cities.map(city=><CityItem key={city.id} city={city}/>)}
        </ul>
    )
}

export default CityList
