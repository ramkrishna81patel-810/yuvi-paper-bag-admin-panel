import React, { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
    Search,
    Edit,
    Delete,
} from "@mui/icons-material";
import { getProduct } from "../../redux/feature/GetSlice";
import { Pagination, Stack } from "@mui/material";

const ProductList = () => {
    const dispatch = useDispatch();
    const { products, loading } = useSelector((state) => state || []);
    const [page, setPage] = useState(1);

    const limit = 10;

    const [search, setSearch] = useState("");

    const productList = products?.products?.data || [];
    const pagination = products?.products?.pagination || {};

    const filteredProducts = Array.isArray(productList)
        ? productList.filter((product) =>
            product?.Productname?.toLowerCase().includes(search.toLowerCase())
        )
        : [];

    console.log(products?.products
        ?.pagination, "filteredProducts");



    useEffect(() => {
        dispatch(getProduct({ page, limit }));
    }, [dispatch, page]);
    return (
        <div className="admin-table-panel">

            <div className="table-toolbar">
                <h3>All Products</h3>

                <div className="admin-search">
                    <Search />

                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className="admin-table-responsive">

                <table className="admin-data-table">

                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Image</th>
                            <th>Product Name</th>
                            <th>Category</th>
                            <th>Size</th>
                            <th>Price</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {loading ? (
                            <tr>
                                <td colSpan="8" className="empty-row">
                                    Loading products...
                                </td>
                            </tr>
                        ) : filteredProducts.length > 0 ? (

                            filteredProducts.map((product, index) => (
                                <tr key={product._id}>

                                    <td>{index + 1}</td>

                                    <td>
                                        <img
                                            src={product.image}
                                            alt={product.Productname}
                                            className="product-table-image"
                                        />
                                    </td>

                                    <td className="table-primary-text">
                                        {product.Productname}
                                    </td>

                                    <td>{product.category}</td>

                                    <td>{product.size}</td>

                                    <td>₹{product.price}</td>

                                    <td>
                                        <span
                                            className={`table-status ${product.isActive ? "active" : "inactive"
                                                }`}
                                        >
                                            {product.isActive ? "Active" : "Inactive"}
                                        </span>
                                    </td>

                                    <td>
                                        <div className="table-actions">

                                            <button className="edit-action">
                                                <Edit />
                                            </button>

                                            <button className="delete-action">
                                                <Delete />
                                            </button>

                                        </div>
                                    </td>

                                </tr>
                            ))

                        ) : (
                            <tr>
                                <td colSpan="8" className="empty-row">
                                    No products found.
                                </td>
                            </tr>
                        )}
                        <div className="admin-pagination">

                            <div className="pagination-info">
                                Showing {productList.length} of {pagination.totalProducts} products
                            </div>

                            <Stack spacing={2}>
                                <Pagination
                                    count={pagination.totalPages}
                                    page={page}
                                    onChange={(event, value) => setPage(value)}
                                    color="primary"
                                    shape="rounded"
                                />
                            </Stack>

                        </div>
                    </tbody>
                </table>

            </div>
        </div>
    );
};

export default ProductList;