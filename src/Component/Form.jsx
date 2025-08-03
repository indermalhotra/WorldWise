// "https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=0&longitude=0"

import { useState, useEffect, useReducer } from "react";

import styles from "./Form.module.css";
import Button from "./Button";
import BackButton from "./BackButton";
import { useLngLnt } from "../hooks/useLngLnt";
import axios from "axios";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useCity } from "../contexts/CityContext";
import { useNavigate } from "react-router-dom";

export function convertToEmoji(countryCode) {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt());
  return String.fromCodePoint(...codePoints);
}

const BASE_URL = "https://api.bigdatacloud.net/data/reverse-geocode-client";

const formIntialState = {
  cityName:"",
  country:"",
  date: new Date(),
  notes:""
}

const formReducer = (state, action) => {
  switch(action.type){
    case "city": return {...state, cityName:action.payload.city, country:action.payload.country};
    case "date": return {...state, date:action.payload};
    case "notes": return {...state, notes:action.payload};
    default:
      throw new Error("unknow case");
  }
}

function Form() {
  const [formState, dispatch] = useReducer(formReducer, formIntialState)
  const { lat, lng } = useLngLnt();
  const {createCity, isLoading} = useCity();
  const navigate = useNavigate();

  console.log(formState);

  useEffect(() => {
    console.log(`${BASE_URL}?latitude=${lat}&longitude=${lng}`)
    const getCity = async () => {
      if(!lat && !lng) return;
      try {
        const mapData = await axios(
          `${BASE_URL}?latitude=${lat}&longitude=${lng}`
        );
        if(!mapData.data.countryCode){
          throw new Error("Why you are going in sea ⛵");
        }

        console.log(mapData)
        
        dispatch({type:"city", payload:{city:mapData.data.city || mapData.data.locality, country:mapData.data.countryName || ""}})
      } catch (err) {
        console.log(err.message)
      }
    };
    getCity()
  }, [lat, lng]);

  

  async function handleSubmit(e){
    e.preventDefault();
    if(formState.cityName === "" || formState.date === "" || formState.notes === "") return;
    
    const newCity =  {
      "cityName": formState.cityName,
      "country": formState.country,
      "emoji": "🇵🇹",
      "date": formState.date,
      "notes": formState.notes,
      "position": {
        "lat": lat,
        "lng": lng
      },
    }

    await createCity(newCity);
    navigate("/app/cities")

  }

  return (
    <form
      className={`${styles.form} ${isLoading ? styles.loading : ""}`}
      onSubmit={handleSubmit}
    >
      <div className={styles.row}>
        <label htmlFor="cityName">City name</label>
        <input
          id="cityName"
          onChange={(e) => {dispatch({type:"city", payload:e.target.value})}}
          value={formState.cityName}
        />
        {/* <span className={styles.flag}>{emoji}</span> */}
      </div>

      <div className={styles.row}>
        <label >When did you go to {formState.cityName}?</label>
        <DatePicker selected={formState.date} onChange = {date=>dispatch({type:"date", payload:date})} dateFormat="dd/MM/yyyy"/>
        
      </div>

      <div className={styles.row}>
        <label htmlFor="notes">Notes about your trip to {formState.cityName}</label>
        <textarea
          id="notes"
          onChange={(e) => {dispatch({type:"notes" , payload:e.target.value})}}
          value={formState.notes}
        />
      </div>

      <div className={styles.buttons}>
        <Button type={"primary"}>Add</Button>
        <BackButton />
      </div>
    </form>
  );
}

export default Form;
