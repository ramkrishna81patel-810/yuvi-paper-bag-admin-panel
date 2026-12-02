import React, { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
    Search,
    Edit,
    Delete,
} from "@mui/icons-material";
import { getProduct } from "../../redux/feature/GetSlice";
import { Pagination, Stack } from "@mui/material";
import DeleteProductModal from "../modals/DeleteProductModal";

const ProductList = ({ open, setOpen, setEditProductId, editProductId }) => {
    const dispatch = useDispatch();
    const { products, loading } = useSelector((state) => state || []);
    const [page, setPage] = useState(1);

    const [deleteOpen, setDeleteOpen] = useState(false);
    const [deleteProductId, setDeleteProductId] = useState(null);
    const [selectedProduct, setselectedProduct] = useState(null);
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
                                    <td>{(page - 1) * limit + index + 1}</td>

                                    <td>
                                        {product.image ? (
                                            <img
                                                src={`${process.env.REACT_APP_IMAGE_URL}${product.image}`}
                                                alt={product.Productname}
                                                className="product-table-image"
                                            />
                                        ) : (
                                            <div className="no-product-image">
                                                No Image
                                            </div>
                                        )}
                                    </td>

                                    <td className="table-primary-text">
                                        {product.Productname}
                                    </td>

                                    <td>{product.category}</td>
                                    <td>{product.size}</td>
                                    <td className="product-price">
                                        ₹{product.price}
                                    </td>

                                    <td>
                                        <span className={`table-status ${product.isActive ? "active" : "inactive"}`}>
                                            {product.isActive ? "Active" : "Inactive"}
                                        </span>
                                    </td>

                                    <td>
                                        <div className="table-actions">
                                            <button
                                                className="edit-action"
                                                title="Edit Product"
                                                onClick={() => {
                                                    setEditProductId(product._id);
                                                    setOpen(true);
                                                }}
                                            >
                                                <Edit />
                                            </button>

                                            <button
                                                className="delete-action"
                                                title="Delete Product"
                                                onClick={() => {
                                                    setDeleteProductId(product._id);
                                                    setselectedProduct(product);
                                                    setDeleteOpen(true);
                                                }}
                                            >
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
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="admin-pagination">
                <div className="pagination-info">
                    Showing {filteredProducts.length} of {pagination.totalProducts} products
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

            {/* Delete Modal */}
            <DeleteProductModal
                open={deleteOpen}
                setOpen={setDeleteOpen}
                productId={deleteProductId}
                handleClose={() => setDeleteOpen(false)}
                onDeleteSuccess={() => {
                    dispatch(getProduct({ page, limit }));
                }}
                product={selectedProduct}
            />

        </div>
    );
};

export default ProductList;