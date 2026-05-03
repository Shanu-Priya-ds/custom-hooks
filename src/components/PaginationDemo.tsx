import { useState, type ChangeEvent } from "react";
import { items } from "../data/items";
import usePagination from "../hooks/usePagination";
import type { Pagination } from "../types/pagination";

function PaginationDemo() {

    //states
    const totalItems= items.length;
    const [itemsPerPage, setItemsPerPage] = useState<number>(5);
    const initialPage:number = 1;

    //use custom hooks for pagination

    const pagination:Pagination = usePagination({totalItems,itemsPerPage,initialPage});

    const updateItemsPerPage = (e:React.ChangeEvent<HTMLSelectElement>)=>{
        setItemsPerPage(Number(e.target.value));
    }

    function getPageItems (){
        const pagesItems = [];
        for(let i=pagination.startIndex; i<pagination.endIndex; i++){
            pagesItems.push(<li key ={i}>{items[i]}</li>)
        }
            
        return <ol>{pagesItems}</ol>;
    }

    const handleNextPage = () =>{
        if(pagination.canNextPage)
        pagination.nextPage();
    }
     const handlePrevPage = () =>{
        if(pagination.canPrevPage)
        pagination.prevPage();
    }

    const handleUpdatePage = (e:React.ChangeEvent<HTMLSelectElement | HTMLButtonElement>)=>{
        pagination.setPage(Number(e.target.value));
    }

    return <>
        <h1>Pagination Demo</h1>
        <div>
            <div>
                <label>Items Per Page</label>
                <select value={itemsPerPage} onChange={updateItemsPerPage}>
                    <option>5</option>
                    <option>10</option>
                    <option>15</option>
                    <option>20</option>
                </select>
            </div>
            <span>Total Items: {totalItems}</span>
        </div>
        {getPageItems()}
        <div>
            <button type="button" onClick={handlePrevPage}>Previous</button>
            <div>
                <label>Page:</label>
                <select value={pagination.currentPage} onChange={handleUpdatePage}>
                    {Array.from({length:pagination.totalPages},(_,i)=>(<option key={i} value={i+1}>{i+1}</option>))}
                </select>
                <span>of </span>
            </div>
             <button type="button" onClick={handleNextPage}>Next</button>
        </div>
        <div>
            <label>Showing items 1 - {pagination.totalPages} (Total on this page: {pagination.totalPages} )</label>
            {Array.from({length:pagination.totalPages},(_,i)=>(<button key={i} value={i+1} onClick={()=>pagination.setPage(i+1)}>{i+1}</button>))}
        </div>
    </>
}

export default PaginationDemo;
