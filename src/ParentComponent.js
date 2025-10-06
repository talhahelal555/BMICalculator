import React,{createContext,useContent, useContext} from "react";

const infoContext=createContext();

function ChildComponent(){
const info=useContext(infoContext);
return<div>{info}</div>;
}

function ParentComponet(){
    const info="Hello, world!";
    return(
        <infoContext.Provider value={info}>
            <ChildComponent />
        </infoContext.Provider>
    );
}
export default ParentComponet;