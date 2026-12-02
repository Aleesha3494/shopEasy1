import{useState,useEffect} from 'react';
function Users(){
    const [users,setUsers]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState(null);
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users').
        then((reponse)=>{
            if(!reponse.ok){
                throw new Error("Something went wrong");
            }
            return reponse.json();
        }).then((data)=>{
            setUsers(data);
            setLoading(false);
        }).catch((error)=>{
            setError(error.message);
            setLoading(false);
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
export default Users;