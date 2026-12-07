# Lab 9 - TanStack Table

## Run
    npm install
    npm run dev

## Structure
- src/data.js                     -> Q1 static product dataset (23 products)
- src/components/ProductTable.jsx -> Q1 columns + table, Q2 sorting/filtering, Q3 pagination

## Features
- Click a column header to sort (asc -> desc -> off). Arrow shows direction.
- Search box filters by product name or category; shows a message when nothing matches.
- Pagination: First / Previous / Next / Last, page-size selector (5, 10, 20), "Page X of Y".
- Pagination works together with sorting and filtering.
