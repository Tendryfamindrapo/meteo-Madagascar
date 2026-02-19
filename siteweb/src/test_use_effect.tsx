import { useEffect } from "react";

function Name (){
    useEffect(() => {
        const interval = setInterval(() => {console.log("interval actif")},1000);

        return() => clearInterval(interval);
        //console.log("bonjour randrianaivo tendry famindrapo")
    },[]);

    return(
        <p>ity no test anle function vo voalohany</p>
    )
}

export default Name;