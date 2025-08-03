import { useState } from "react"

const usePosition = () => {
    const [isLoding, setIsLoding] = useState(false);
    const [position, setPosition] = useState(null);

    const getPosition = () => {
        setIsLoding(true)
       navigator.geolocation.getCurrentPosition((position)=>{
            setPosition([position.coords.latitude, position.coords.longitude]);
            setIsLoding(false);
        })
    }

    return {isLoding, position, getPosition}
}

export {usePosition}