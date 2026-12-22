
function ProductTable({ products }) {
    const formatPrice = (priceCents) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(priceCents / 100);

    return (
        <div className="product-table-wrapper">
            <table className="product-table">
                <thead>
                    <tr>
                        <th>PRODUCT ID</th>
                        <th>PRODUCT NAME</th>
                        <th>CATEGORY</th>
                        <th className="price-column">PRICE</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((product) => (
                        <tr key={product.id}>
                            <td className="product-id">
                                #{product.id}
                            </td>

                            <td className="product-name">
                                {product.name}
                            </td>

                            <td>
                                <span className="product-category">
                                    {product.category}
                                </span>
                            </td>

                            <td className="product-price">
                                {formatPrice(product.priceCents)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ProductTable;
