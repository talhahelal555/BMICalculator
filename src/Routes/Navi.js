import React from "react";

import { useNavigate } from "react-router-dom";

function Navi(){
    const navigate=useNavigate();

    const goToAbout = () =>{
        navigate("/about");
    };
    return (
        <div>
            <h2>Home page</h2>
            <button onClick={goToAbout}>Go To About Page</button>
        </div>
    );
}
export default Navi;