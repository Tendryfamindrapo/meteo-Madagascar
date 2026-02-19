import { useState,useEffect} from "react";

type Toetraandro = {
    temperature_2m: number;
    windspeed: number;
};

function Toetraandro(){
    const[toetra, settoetrandro] = useState<Toetraandro |null>(null);

    useEffect((){
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`)

    .then(res => res.json());
    .then(data => {
        console.log("donne de l'api",data);
        settoetrandro (data.curent_weather)});
    });

    .catch (err = console.error("tsy mety io",err))

    return(
        <div>
             <h1>NY TOETRANDRO MANERANA NY NOSY</h1>
                {toetra?
                    (
                        <>
                            <p>temperature: {toetra.temperature_2m}°C</p>
                            <p>vent : {toetra.windspeed}km/h</p>
                        </>
                    )
                }
        </div>
    );
}