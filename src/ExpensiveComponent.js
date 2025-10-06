import {useMemo,useState} from "react";

const ExpensiveComponent=({num=5})=>{
    const expensiveCalcualtion=(n)=>{
        console.log("Calculating...");
        return n*2;
    };
    const memoizedValue=useMemo(()=>expensiveCalcualtion(num),[num]);

    return <h2>Result:{memoizedValue}</h2>;

};
export default ExpensiveComponent;