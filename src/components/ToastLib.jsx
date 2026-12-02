import { Toaster, toast  } from "sonner";
import Toast from "./Toast";
function ToastLib(){
    return (
        <>
           <button onClick={()=>toast.success("Added to cart !")}>
            Add to cart</button>
            <Toaster />
        </>
    )
}
export default ToastLib;