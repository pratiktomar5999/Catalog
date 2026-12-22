
import { useEffect, useRef, useState } from "react";

import { searchProducts } from "../../services/searchservice";

import SearchBar from "../SearchBar";
import CategoryFilter from "../CategoryFilter";
import ProductTable from "../ProductTable";
import Pagination from "../Pagination";
import "./Home.css";
function Home() {
  // Landing page state
    const [showCatalog, setShowCatalog] = useState(false);

    // Search states
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("");
    const [page, setPage] = useState(0);

    // Product states
    const [products, setProducts] = useState([]);
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    // API states
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Magnetic cursor state
    const searchRef = useRef(null);
    const catalogRef = useRef(null);

    const [magnet, setMagnet] = useState({
        x: 0,
        y: 0
    });

    const exploreRef = useRef(null);

    const [size, setSize] = useState(10);
    // Open catalog section
    const openCatalog = () => {
        setShowCatalog(true);
    };

    // Scroll to catalog when opened
    useEffect(() => {
        if (showCatalog) {
        catalogRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
        }
    }, [showCatalog]);

    // Search API with debounce
    useEffect(() => {
        if (!showCatalog) return;

        const controller = new AbortController();

        const timer = setTimeout(async () => {
        setLoading(true);
        setError("");

        try {
            const data = await searchProducts({
            q: query,
            category,
            page,
            size,
            signal: controller.signal
            });

            setProducts(data.items || []);
            setTotal(data.total || 0);
            setTotalPages(data.totalPages || 0);

        } catch (err) {
            if (
                err.name === "CanceledError" ||
                err.code === "ERR_CANCELED" ||
                err.name === "AbortError"
            ) {
                return;
            }

            setError(
                err.message || "Something went wrong, Try again..."
            );

            setProducts([]);
            setTotal(0);
            setTotalPages(0);
        } finally {
            if (!controller.signal.aborted) {
            setLoading(false);
            }
        }
        }, 300);

        return () => {
        clearTimeout(timer);
        controller.abort();
        };

    }, [showCatalog, query, category, page,size]);

    // Search handlers
    const handleQueryChange = (value) => {
        setQuery(value);
        setPage(0);
    };

    const handleCategoryChange = (value) => {
        setCategory(value);
        setPage(0);
    };

    const handleSizeChange = (newSize) => {
    setSize(newSize);
    setPage(0);
};

    // Magnetic cursor effect
    const handleMouseMove = (e) => {
        const rect = searchRef.current.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        setMagnet({
        x: x * 0.25,
        y: y * 0.25
        });
    };

    const resetMagnet = () => {
        setMagnet({ x: 0, y: 0 });
    };

    const [typedText, setTypedText] = useState("");

    useEffect(() => {
        const text = "SEARCH.";
        let index = 0;

        const timer = setInterval(() => {
            index++;
            setTypedText(text.slice(0, index));

            if (index >= text.length) {
                clearInterval(timer);
            }
        }, 100);

        return () => clearInterval(timer);
    }, []);

    return (
        <main className="home-page">

        {/* NAVBAR */}

        <nav className="navbar">
            <div className="brand">
            <span className="brand-dot"></span>
            CATALOG<span className="brand-light">.</span>
            </div>

            <div className="nav-credit">
            DESIGNED & DEVELOPED BY
            <span>PRATIK TOMAR</span>
            </div>
        </nav>


        {/* HERO SECTION */}

        <section className="hero">

            <div className="hero-content">
            <h1>
                CATALOG
                <br />
                <span className="typing-text">
                    {typedText}
                </span>
                {typedText.length < 7 && (
                    <span className="typing-cursor"></span>
                )}
            </h1>

            <p className="hero-description">
                Everything you're looking for,
                <br />
                just one search away.
            </p>

            {/* EXPLORE BUTTON */}

            <div className="search-area">

                <input
                    type="text"
                    placeholder="Discover your products..."
                    value={query}
                    onChange={(e) => handleQueryChange(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            openCatalog();
                        }
                    }}
                    aria-label="Discover products"
                />

                <button
                className="text-search"
                onClick={openCatalog}
                >
                Explore <span>↗</span>
                </button>

            </div>

            </div>


            {/* MAGNETIC SEARCH ICON */}

            <div className="magnetic-wrapper">

            <button
                ref={searchRef}
                className="magnetic-search"
                onMouseMove={handleMouseMove}
                onMouseLeave={resetMagnet}
                onClick={openCatalog}
                aria-label="Open catalog search"
                style={{
                transform: `translate(${magnet.x}px, ${magnet.y}px)`
                }}
            >

                <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                >
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 5 5" />
                </svg>

            </button>

            <span className="circle-caption">
                CLICK TO SEARCH
            </span>

            </div>

            <div className="hero-index">
            01 / DISCOVER
            </div>

        </section>


        {/* CATALOG SEARCH SECTION */}

        {showCatalog && (

            <section
            className="catalog-section"
            ref={catalogRef}
            >

            <div className="catalog-heading">

                <div>
                <span className="catalog-eyebrow">
                    PRODUCT DISCOVERY
                </span>

                <h2>
                    Explore the catalog<span>.</span>
                </h2>

                <p>
                    Search and explore products from our collection.
                </p>
                </div>

                <button
                className="close-catalog"
                onClick={() => setShowCatalog(false)}
                >
                Close
                </button>

            </div>


            {/* SEARCH AND CATEGORY FILTER */}

            <div className="catalog-card">

                <div className="row g-3 align-items-end">

                <div className="col-md-8">

                    <SearchBar
                    value={query}
                    onChange={handleQueryChange}
                    />

                </div>

                <div className="col-md-4">

                    <CategoryFilter
                    value={category}
                    onChange={handleCategoryChange}
                    />

                </div>

                </div>

                <hr className="catalog-divider" />


                {/* RESULTS HEADER */}

                <div className="results-heading">

                <h5>Products</h5>

                <span>
                    Total: {total}
                </span>

                </div>


                {/* LOADING */}

                {loading && (

                <div className="text-center py-5">

                    <div className="spinner-border text-success"></div>

                    <p className="mt-3 text-muted">
                    Loading products...
                    </p>

                </div>

                )}


                {/* ERROR */}

                {!loading && error && (
                <div className="alert alert-danger">
                    {error}
                </div>
                )}


                {/* EMPTY RESULTS */}

                {!loading && !error && products.length === 0 && (

                <div className="empty-results">

                    <i className="bi bi-search"></i>

                    <h5>No products found.</h5>

                    <p>
                    Try another search term or category.
                    </p>

                </div>

                )}


                {/* PRODUCT TABLE */}

                {!loading && !error && products.length > 0 && (

                <>

                    <ProductTable
                    products={products}
                    />

                    <Pagination
                        page={page}
                        totalPages={totalPages}
                        onPageChange={setPage}
                        size={size}
                        onSizeChange={handleSizeChange}
                    />

                </>

                )}

            </div>

            </section>

        )}


        {/* FOOTER */}

        <footer className="footer">

            <span>© 2026 CATALOG SEARCH</span>

            <span>MADE WITH PRECISION BY PRATIK TOMAR</span>

            <span>BUILT TO EXPLORE ↗</span>

        </footer>

        </main>
    );
}

export default Home;
