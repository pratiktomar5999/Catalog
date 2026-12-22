
function Pagination({
    page,
    totalPages,
    onPageChange,
    size,
    onSizeChange
}) {
    return (
        <div className="custom-pagination">
            <div className="pagination-left">
                <span className="page-size-label">Rows per page</span>
                <select
                    className="page-size-select"
                    value={size}
                    onChange={(e) => onSizeChange(Number(e.target.value))}>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                </select>
            </div>
            <div className="pagination-navigation">
                <button
                    className="pagination-btn"
                    disabled={page === 0 || totalPages === 0}
                    onClick={() => onPageChange(page - 1)}
                >
                    ← Previous
                </button>
                <div className="pagination-info">
                    <span className="current-page">
                        {totalPages === 0 ? 0 : page + 1}
                    </span>
                    <span className="page-separator">/</span>
                    <span className="total-pages">{totalPages}</span>
                </div>
                <button
                    className="pagination-btn"
                    disabled={page + 1 >= totalPages}
                    onClick={() => onPageChange(page + 1)}>
                    Next →
                </button>
            </div>
        </div>
    );
}

export default Pagination;
