import React,{useState} from "react";

function BuggyCounter(){
    const[count,setCount] = useState(0);

    if(count === 5){
        throw new Error("I crashed");
    }

    return (
        <div>
            <h3>Buggy Counter</h3>
            <p>click the button to increase the counter.At 5</p>
            <p>Coount:{count}</p>
            <button onClick={()=> setCount(count +1)}>Increase</button>
        </div>
    );
}
export default BuggyCounter;