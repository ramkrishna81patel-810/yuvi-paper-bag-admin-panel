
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
import { addProduct } from "../../redux/feature/GetSlice";
import ProductList from "./ProductList";

const initialForm = {
  name: "",
  category: "",
  size: "",
  price: "",
  isActive: true,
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



  // Form Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: name === "isActive" ? value === "true" : value,
    }));
  };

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
      const formData = new FormData();

      formData.append("Productname", form.Productname);
      formData.append("category", form.category);
      formData.append("size", form.size);
      formData.append("price", form.price);
      formData.append("isActive", form.isActive);


      if (image instanceof File) {
        console.log(image, 'imageimageimage')
        formData.append("image", image);
      }


      // Check FormData
      for (const [key, value] of formData.entries()) {
        console.log(key, value);
      }

      const response = await dispatch(addProduct(formData)).unwrap();

      toast.success(response.message || "Product added successfully");

      handleClose();

    } catch (error) {
      toast.error(error || "Failed to add product");
    }
  };

  // Close Dialog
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
              name="isActive"
              value={String(form.isActive)}
              onChange={handleChange}
            >
              <MenuItem value="true">Active</MenuItem>
              <MenuItem value="false">Inactive</MenuItem>
            </TextField>

            {/* Product Image */}
            <div className="product-image-upload">

              <label>Product Image</label>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />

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
