import { useEffect } from "react";

function Timer(){
    useEffect (()=> {
       const timer= setInterval(() => {
        console.log("Timer is running");
    },1000);


    return () => {
        clearInterval(timer);
        console.log("Cleanup Timer");
    };
}, []);

    return (
        <div>
            <h1>Timer component</h1>
        </div>
    );

}
export default Timer;