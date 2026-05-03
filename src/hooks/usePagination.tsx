import { useState, useCallback } from "react";
import type { Pagination, PaginationInputPros } from "../types/pagination";

function usePagination({ totalItems, itemsPerPage, initialPage }: PaginationInputPros): Pagination {

    //state- render this hook onchange of currentPage. 
    const [currentPage, setCurrentPage] = useState(initialPage);

    //varaible which gets updated on every render, these all are derived values from the other input props
    //update when input prop/hooks' state changes
    const endIndex = currentPage * itemsPerPage;
    const startIndex = (currentPage * itemsPerPage) - (endIndex - 1);
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    const canNextPage = currentPage < totalPages;
    const canPrevPage = currentPage > 1;

    const nextPage = useCallback(()=>{
        console.log("inside usepagination hook next page");
        setCurrentPage(prevPage => prevPage + 1)
    },[]);//empty dependency array, loads during component mounting

    const prevPage = useCallback(()=>{
        setCurrentPage(prevPage => prevPage - 1)
    },[]);

    const setPage = useCallback((pageNumber: number) => {
        setCurrentPage(pageNumber);
    },[]);

    return {
        setPage: setPage,
        currentPage: currentPage,
        totalPages: totalPages,
        startIndex: startIndex,
        endIndex: endIndex,
        itemsOnCurrentPage: itemsPerPage,//TODO: update the 
        nextPage: nextPage,
        prevPage: prevPage,
        canNextPage: canNextPage,
        canPrevPage: canPrevPage
    }
  }

export default usePagination;

