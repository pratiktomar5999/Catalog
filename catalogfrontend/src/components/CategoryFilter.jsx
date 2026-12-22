
function CategoryFilter({ value, onChange }) {
    return (
        <div className="catalog-category-group">
            <label htmlFor="category" className="catalog-input-label">
                Category
            </label>
            <div className="catalog-category-wrapper">
                <select
                    id="category"
                    className="catalog-category-select"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}>
                    <option value="">All Categories</option>
                    <option value="TOOLS">Tools</option>
                    <option value="OFFICE">Office</option>
                    <option value="ELECTRONICS">Electronics</option>
                </select>
                <i className="bi bi-chevron-down category-dropdown-icon"></i>
            </div>
        </div>
    );
}

export default CategoryFilter;
