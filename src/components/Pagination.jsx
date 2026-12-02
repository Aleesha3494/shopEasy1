import {useState} from 'react';
function Pagination(){
    const products=[
        "Laptop","Mobile","Headphones","Keyboard","Mouse","Monitor","Printer","Speaker","Camera","Tablet"
    ];
    const itemsPerPage=3;
    const[currentPage,setCurrentPage]=useState(1);
    const totalPages= Math.ceil(products.length/itemsPerPage);
    const startIndex=(currentPage-1)*itemsPerPage;
    const visibleProducts=products.slice(startIndex,startIndex+itemsPerPage);
    return(
        <>
        <h2>ShopEasy Products Pagination</h2>
        {
            visibleProducts.map((product)=>(
                    <p>{product}</p>
            ))
        }
        <button disabled={currentPage===1} 
        onClick={()=>setCurrentPage(currentPage-1)}>
            Previous
        </button>
        <span>
            Page{currentPage} of {totalPages}
        </span>
        <button disabled={currentPage===totalPages} 
        onClick={()=>setCurrentPage(currentPage+1)}>
            Next
        </button>
        </>
    )
}
export default Pagination;