import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

const CityContext = createContext();
const BASE_URL = "http://localhost:9000";

function CityProvider({children}) {
  const [cities, setCities] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentCity, setCurrentCity] = useState({})

  useEffect(() => {
    const getCities = async () => {
      setIsLoading(true);
      try {
        const cities = await axios(`${BASE_URL}/cities`);
        console.log(cities);
        setCities(cities.data);
        setIsLoading(false);
      } catch (err) {
        console.log(err.message);
        setIsLoading(false);
      }
    };
    getCities();
  }, []);

  async function getCity(id){
    setIsLoading(true)
    try{
        const currentCity = await axios(`${BASE_URL}/cities/${id}`);
        setCurrentCity(currentCity.data);
        setIsLoading(false)
    }catch(err){
        console.log(err);
    }finally{
        setIsLoading(false)
    }
  }

  async function createCity(newCity){
    setIsLoading(true)
    try{
      const addCity = await axios.post(`${BASE_URL}/cities`, newCity);
      setCities(cities=>{return [...cities, addCity.data]})
    }catch(err){
      console.log(err.message)
    }finally{
      setIsLoading(false)
    }
  }

  async function deleteCity(id){
    try{
      await axios.delete(`${BASE_URL}/cities/${id}`);
      setCities(cities=>cities.filter(city =>city.id !==id))
    }catch(err){
      console.log(err.message);
    }
  }

  return <CityContext.Provider value={{cities, isLoading, getCity, currentCity, createCity, deleteCity}}>
    {children}
  </CityContext.Provider>
}

function useCity(){
    const context = useContext(CityContext);
    return context;
}

export {CityProvider, useCity}
