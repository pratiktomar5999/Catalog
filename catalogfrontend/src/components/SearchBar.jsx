
function SearchBar({ value, onChange }) {
    return (
        <div className="catalog-search-group">
            <label htmlFor="productSearch" className="catalog-input-label">
                Search products
            </label>

            <div className="catalog-search-input-wrapper">
                <i className="bi bi-search catalog-search-icon"></i>

                <input
                    id="productSearch"
                    type="text"
                    className="catalog-search-input"
                    placeholder="Search by product name..."
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                />

                {value && (
                    <button
                        type="button"
                        className="clear-search-btn"
                        onClick={() => onChange("")}
                        aria-label="Clear search"
                    >
                        <i className="bi bi-x-circle"></i>
                    </button>
                )}
            </div>
        </div>
    );
}

export default SearchBar;
