import React from "react";
 
const items=["milk", "tea","coffee","black cofee"];

const ItemList = () => (
    <ul>
        {
            items.map(item => (
                <li key ={item}>{item}</li>
            ))
        }
    </ul>
);
export default ItemList;