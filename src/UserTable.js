import React from "react";
const user=[
    {id:1, name:"ABC",age:25,phone_NO:"9304598239"},
     {id:2, name:"XYZ",age:30 ,phone_NO:"9304598239"}
];
const tbStyle={
    border:"3px solid #ddd",
    padding:"8px",
    textAlign:"center"
};
 const UserTable =()=>(
    <table style={tbStyle}>
        <thead>
            <tr style={tbStyle}>
                <th style={tbStyle}>ID</th>
                <th style={tbStyle}>Name</th>
                <th style={tbStyle}>Age</th>
                <th style={tbStyle}>PHONE_NO</th>
            </tr>
        </thead>
        <tbody style={{color:"red"}}>
            {user.map(u=>(
                <tr key={u.id}>
                    <td style={tbStyle}>{u.id}</td>
                     <td style={tbStyle}>{u.name}</td>
                      <td style={tbStyle}>{u.age}</td>
                     <td style={tbStyle}>{u.phone_NO}</td>
                </tr>
            ))}
        </tbody>
    </table>
 );
 export default UserTable;