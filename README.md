# SearchHub Catalog

A responsive product catalog application that allows users to search, filter, and browse products efficiently.

## Tech Stack

- **Backend:** Java Spring Boot (Port `8080`)
- **Database:** MongoDB
- **Frontend:** React.js
- **HTTP Client:** Axios
- **UI Framework:** Bootstrap

## Architecture

The application follows a frontend-backend architecture:

- React provides the user interface and communicates with the backend through REST APIs.
- Spring Boot handles product search, filtering, validation, and pagination.
- MongoDB stores product information.
- The frontend uses relative `/api` routes through the Vite development proxy.

## Key Features

- Product search using name-prefix matching.
- Filter products by category.
- Server-side pagination.
- Display product prices in USD.
- Debounced search for improved performance.
- Loading, empty-result, and error handling.
- Responsive and user-friendly interface.

## Running the Application

### 1. Start MongoDB

Ensure MongoDB is running locally or update the backend database configuration.

### 2. Start the Backend

Run the Spring Boot application on port `8080`.

```bash
cd catalog\catalog
mvn spring-boot:run
```
### 3. Data Population
Data Seeding: Automatically seeds MongoDB with sample products on application startup when the collection is empty. Includes test cases for prefix search, categories, inactive products, and duplicate names, along with 50,000 sample products. Data is inserted in batches of 1,000 to improve insertion efficiency.

### 4. Start the Frontend

Navigate to the React frontend directory:

```bash
npm install
npm run dev
```

The frontend should be accessible at `http://localhost:5173`.

## API Endpoints

### Search Products — `GET /api/products/search`

Searches active products by name prefix and category with server-side pagination.

**Authentication:** Requires `VIEWER` or `ADMIN` bearer JWT.

**Example:**
```http
GET /api/products/search?q=alpha&category=TOOLS&page=0&size=2
```

**Query Parameters:**

| Parameter | Default | Description |
|---|---|---|
| `q` | Empty | Trimmed, case-insensitive literal name-prefix search (max 80 characters). |
| `category` | Empty | Exact category: `TOOLS`, `OFFICE`, or `ELECTRONICS`. |
| `page` | `0` | Zero-based page number (0–1000). |
| `size` | `20` | Page size (1–100). |

**Search Rules:**
- Only active products (`active=true`) are returned.
- Name and category filters are combined using AND.
- Results are sorted by `nameKey` and `_id` ascending.
- Filtering, sorting, and pagination are performed in MongoDB.
- `total` is the exact matching count; `totalPages` is calculated using `ceil(total/size)`.
- Invalid parameters return `400 Bad Request`.

**Success Response:** `200 OK`

Returns `items`, `total`, and `totalPages`.