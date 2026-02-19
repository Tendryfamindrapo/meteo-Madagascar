import { useState } from "react";

function Click(){

    const[count,setCount] = useState(0);

    return(
        <div>
            <h1>vous pouvez clique sur cette chiffre pour l'augmenter</h1>
            <p>pour incrementer ce ci {count}</p>
            <button onClick={() => setCount(count + 1)}>incrementation +</button>
            <button onClick={() => setCount(count - 1)}>decrementation -</button>
        </div>
    )
}

export default Click;