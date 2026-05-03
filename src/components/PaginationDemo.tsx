function PaginationDemo() {
    return <>
        <h1>Pagination Demo</h1>
        <div>
            <div>
                <label>Items Per Page</label>
                <select>
                    <option>5</option>
                    <option>10</option>
                    <option>15</option>
                    <option>20</option>
                </select>
            </div>
            <span>Total Items: </span>
        </div>
        <div>
            <button type="button">Previous</button>
            <div>
                <label>Page:</label>
                <select>
                    <option>1</option>
                </select>
                <span>of </span>
            </div>
             <button type="button">Next</button>
        </div>
        <div>
            <label>Showing items (Total on this page: )</label>
            <button type="button">1</button>
        </div>
    </>
}

export default PaginationDemo;
