import React, { useState ,useEffect } from "react";
function UserLIST(){
const [users,setusers]= useState([]);
useEffect(() =>{
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(res=>res.json())
    .then(data=>setusers(data))
    

}

,[])
return(
    <div>
        <h1>LIST OF USERS</h1>
        <ul>
            {users.map((user)=>(<li key={user.id}>{user.name}</li>))

            }
        </ul>
    </div>
)

} 

export default UserLIST;