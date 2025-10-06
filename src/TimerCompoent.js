import react ,{useEffect,useState} from "react";
function TimerComponent() {
    const[running,setRunning]=useState(false);
    const[count,setCount]=useState(0);

    useEffect(() =>{
        let timer;

        if(running){
            timer= setInterval(()=>{
                setCount((prev) => prev+1);
                console.log("timer running");
            },1000);
        }
    
    return () =>{
        if(timer){
            clearInterval(timer);
            console.log("clear timer");
        }
    };
},[running]);

return (
    <div>
        <h1>Reac timer example</h1>
        <p>secods:{count}</p>
        <button onClick={()=> setRunning(true)}>Start timer</button>
        <button onClick={()=> setRunning(false)}>Stop timer</button>
        <button onClick={()=>{setCount(0);setRunning(false);}}>Reset</button>

    </div>
);
}
export default TimerComponent;

