
import React, { useEffect, useState } from "react";

import {
  Add,
  Close,
  Inventory2,
} from "@mui/icons-material";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";


import { toast } from "react-toastify";

import "./Products.css";
import { useDispatch } from "react-redux";
import { addProduct, editProduct, getProduct, getProductById } from "../../redux/feature/GetSlice";
import ProductList from "./ProductList";

const initialForm = {
  Productname: "",
  category: "",
  size: "",
  price: "",
  status: "Active",
};

const Products = () => {
  const dispatch = useDispatch();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState(initialForm);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [editProductId, setEditProductId] = useState(null);


  // Form Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    if (editProductId) {
      dispatch(getProductById(editProductId))
        .unwrap()
        .then((response) => {
          const singleProduct = response?.data;
          console.log(singleProduct, 'singleProductsingleProduct')

          setForm({
            Productname: singleProduct.Productname || "",
            category: singleProduct.category || "",
            size: singleProduct.size || "",
            price: singleProduct.price ?? "",
            status: singleProduct.status || "Active",
          });

          setPreview(`${process.env.REACT_APP_IMAGE_URL}${singleProduct.image}` || "");
        })
        .catch((error) => {
          console.error("Failed to fetch product details:", error);
        });
    }
  }, [editProductId, dispatch]);
  // Image Change
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.warning("Please select a valid image");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.warning("Image size must be less than 5MB");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // Add Product

  const handleSubmit = async () => {
    try {
      setSubmitting(true);

      const formData = new FormData();

      formData.append("Productname", form.Productname);
      formData.append("category", form.category);
      formData.append("size", form.size);
      formData.append("price", form.price);
      formData.append("status", form.status);

      // Image binary
      if (image) {
        formData.append("image", image, image.name);
      }

      // Debug FormData
      console.log("Image File:", image);
      console.log("Image Type:", image?.type);
      console.log("Image Size:", image?.size);

      for (const [key, value] of formData.entries()) {
        console.log(
          key,
          value instanceof File
            ? {
              name: value.name,
              type: value.type,
              size: value.size,
            }
            : value
        );
      }

      if (editProductId) {
        const response = await dispatch(
          editProduct({
            productId: editProductId,
            productData: formData,
          })
        ).unwrap();

        toast.success(response.message || "Product updated successfully");
      } else {
        const response = await dispatch(addProduct(formData)).unwrap();

        toast.success(response.message || "Product added successfully");
      }

      handleClose();

      dispatch(getProduct({ page: 1, limit: 10 }));

    } catch (error) {
      toast.error(error || "Failed to save product");
    } finally {
      setSubmitting(false);
    }
  };


  const handleClose = () => {
    setOpen(false);
    setForm(initialForm);
    setImage(null);
    setPreview("");
  };





  return (
    <div className="admin-page products-page">

      {/* Page Heading */}
      <div className="page-heading">

        <div>
          <h1>Products</h1>
          <p>Manage your Yuvi Paper Bag products.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => setOpen(true)}
        >
          <Add /> Add Product
        </button>

      </div>

      {/* Summary */}
      <div className="page-summary">

        <div className="summary-card">

          <Inventory2 />

          <div>
            <h2>{products.length}</h2>
            <p>Total Products</p>
          </div>

        </div>

      </div>

      {/* Product List */}
      <ProductList
        open={open}
        setOpen={setOpen}
        setEditProductId={setEditProductId}
        editProductId={editProductId}

      />

      {/* Add Product Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
      >

        <DialogTitle>
          Add New Product

          <button
            className="dialog-close"
            onClick={handleClose}
          >
            <Close />
          </button>
        </DialogTitle>

        <DialogContent>

          <div className="product-form">

            <TextField
              fullWidth
              label="Product Name"
              name="Productname"
              value={form.Productname}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              label="Category"
              name="category"
              value={form.category}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              label="Size"
              name="size"
              value={form.size}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              label="Price"
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
            />

            <TextField
              select
              fullWidth
              label="Status"
              name="status"
              value={form.status || "Active"}
              onChange={handleChange}
            >
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Inactive">Inactive</MenuItem>
            </TextField>


            <TextField
              fullWidth
              label="Product Description"
              name="description"
              value={form.description || ""}
              onChange={handleChange}
            />
            {/* Product Image */}
            <div className="product-image-upload">

              <label>Product Image</label>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
              {console.log("Image Preview URL:", preview)}
              {preview && (
                <div className="image-preview">
                  <img
                    src={preview}
                    alt="Product Preview"
                  />
                </div>
              )}

            </div>

          </div>

        </DialogContent>

        <DialogActions>

          <Button
            onClick={handleClose}
            disabled={submitting}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={submitting}
          >
            {submitting ? "Saving..." : "Save Product"}
          </Button>

        </DialogActions>

      </Dialog>

    </div>
  );
};

export default Products;
