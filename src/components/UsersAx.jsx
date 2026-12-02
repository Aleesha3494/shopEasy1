import {useState, useEffect} from 'react';
import axios from "axios";
function UsersAx(){
    const [users,setUsers]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState(null);
    useEffect(()=>{
        axios.get('https://jsonplaceholder.typicode.com/users').
        then((response)=>{
            setUsers(response.data);
            setLoading(false)
        })
        .catch((error)=>{
            setError(error.message);
            setLoading(false)
        })
    },[]);
    if(loading){
        return <h2>Loading Users...</h2>
    }
    if(error){
        return <h2>{error}</h2>
    }
    return (
        <>
        <h2>Fetching users</h2>
        <h2>Users List</h2>
        {
            users.map((user)=>(
                <div key={user.id}>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                    <p>{user.phone}</p>
                </div>
            ))
        }
        </>
    )
}
export default UsersAx;