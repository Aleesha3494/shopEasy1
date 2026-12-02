import {useState} from "react";
function Toast(){
    const[message,setMessage] = useState("");
    function showToast(){
       setMessage("Product Added to Cart Successfully");
       setTimeout(() => {
          setMessage("");
       }, 3000);
    }
    return (
        <>
        <h2>Toast Notification example</h2>
        <button onClick={showToast}>Add to Cart</button>
        {
            message && (
                <div className="toast">
                    {message}
                </div>
            )
        }
        
        </>
    )
}
export default Toast;