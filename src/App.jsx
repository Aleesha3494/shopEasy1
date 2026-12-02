import {useState, useEffect,useCallback,useRef} from 'react';
import { createContext,useContext } from 'react';
import './App.css'
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import ProductList from './components/ProductList';
import Toast from './components/Toast';
import ToastLib from './components/ToastLib';
import ProductSearch from './components/ProductSearch';
import Users from './components/Users';
import UsersAx from './components/UsersAx';
import Pagination from './components/Pagination';
const UserContext=createContext();
function UseRefEx(){
  const inputRef = useRef();
  function focusInput(){
    inputRef.current.focus();
  }
  return (
    <>
    <input ref={inputRef}/>
    <button onClick={focusInput}>Focus</button>
    </>
  )
}
function UseCallBack(){
   const [count, setCount]= useState(0);
   const showMessage = useCallback(()=>{
    console.log("Count is : ",count);
   });
   return (
    <>
    <h2>Count : {count}</h2>
    <button onClick={()=>setCount(count + 1)}>Increase Count</button>
    <button onClick={showMessage}>Show Message</button>
    </>
   )
}
function UseMemoEx(){
     const [count, setCount]= useState(0);
     const [number, setNumber] = useState(5);
     const square = useMemo(()=>{
      console.log("Calculating square...");
      return number * number;
     },[number]);
     function changeNum(){
      setCount(count + 1)
     }
     function changeSq(){
      setNumber(number + 1)
     }
     return(
      <>
         <h2>Count : {count}</h2>
        <h2>Number : {number}</h2>
        <h2>Square : {square}</h2>
        <button onClick={changeNum}>Increase Count</button>
        <button onClick={changeSq}>Increase Number</button>
      </>
     )
}
function UseEffectDemo(){
   const [count, setCount] = useState(0);
   const[isOn,setIsOn] = useState(false);
    function increase(){
      setCount(count + 1);
    }
    function setStatus(){
        setIsOn(!isOn);
      }
    useEffect(()=>{
      document.title = `Count : ${count}`;
    },[isOn])
    return (
      <>
        <p>Count : {count}</p>
        <button onClick={increase}>Increase</button>
        <p>
      Status : {isOn ? "ON" : "OFF"}
      <button onClick={setStatus}>Change Status</button>
        </p>
      </>
    )
}
function UserStateDemo(){
      const [count, setCount] = useState(0);
      const[isOn,setIsOn] = useState(false);
      function setStatus(){
        setIsOn(!isOn);
      }
  function increment(){
    setCount(count + 1);
    console.log("Counter = ",count);
  }
  return (
  <>
    <h1>This is from UserStateDemo Component</h1>
    <p>Count: {count}</p>
    <button onClick={increment}>increase</button>
     <p>
      Status : {isOn ? "ON" : "OFF"}
      <button onClick={setStatus}>Change Status</button>
     </p>
    </>
  )
}
function Person({name,course}){


  return(
    <>
    <h1>This is from Person Component</h1>
    <Student name={name} course= {course}/>
    </>
  )
}
function Student(details){
  return (
    <>

    <h1>Student Details</h1>
    <h2>{details.name}</h2>
    <h2>{details.course}</h2>
    </>
  )
}
function Child(){
  const user = useContext(UserContext);
  return(
    <>
    <h3>Student NAme: {user.name}</h3>
    <h3>Student Course: {user.course}</h3>
    
    </>
  )
}
function MiddleCom(){
  return (
    <>
        <h2>Middle Component</h2>
        <Child />
    
    </>
  );
}
function App() {
  const user = {
    name: "Gazi S",
    course: "CSE AI/ML"
  }
  let name = "Gazi S";
  const [selectedProduct,setSelectedProduct] = useState(null);

  return (
    <>
    
    <h1>Context API Example</h1>
    <UserContext.Provider value = {user}>
      <MiddleCom />
    </UserContext.Provider>
    <UseRefEx />
    <Person name={name} course="CSE"/>
    <Pagination />


    <Users />
    <UsersAx />
    <Header />
    <Toast />
    <ToastLib />
    <Hero />
    <Categories />
    <ProductList />
    <ProductSearch />
    
    </>
  )
}
export default App