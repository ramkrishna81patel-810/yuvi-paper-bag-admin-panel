
import React, { useState } from "react";

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    IconButton,
} from "@mui/material";

import {
    Close,
    WarningAmber,
} from "@mui/icons-material";

import { useDispatch } from "react-redux";
import { toast } from "react-toastify";


import "./modal.css";
import { deleteProduct } from "../../redux/feature/GetSlice";

const DeleteProductModal = ({
    open,
    setOpen,
    productId,
    handleClose,
    onDeleteSuccess,
    product
}) => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const handleDelete = async () => {
        try {
            setLoading(true);

            await dispatch(deleteProduct(productId)).unwrap();

            toast.success("Product deleted successfully");

            handleClose();
            onDeleteSuccess?.();

        } catch (error) {
            toast.error(error || "Failed to delete product");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog
            open={open}
            onClose={loading ? undefined : handleClose}
            maxWidth="xs"
            fullWidth
            className="delete-modal"
        >
            <DialogTitle className="delete-modal-title">
                Delete Product

                <IconButton
                    onClick={handleClose}
                    disabled={loading}
                    className="delete-close-btn"
                >
                    <Close />
                </IconButton>
            </DialogTitle>

            <DialogContent className="delete-modal-content">

                <div className="delete-icon-wrapper">
                    <WarningAmber className="delete-warning-icon" />
                </div>

                <Typography className="delete-heading">
                    Are you sure?
                </Typography>

                <Typography className="delete-description">
                    Do you really want to delete{" "}
                    <strong>
                        {product?.Productname || product?.name || "this product"}
                    </strong>
                    ? This action cannot be undone.
                </Typography>

            </DialogContent>

            <DialogActions className="delete-modal-actions">

                <Button
                    variant="outlined"
                    onClick={handleClose}
                    disabled={loading}
                    className="delete-cancel-btn"
                >
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    color="error"
                    // startIcon={<DeleteOutline />}
                    onClick={handleDelete}
                    disabled={loading || !productId}
                    className="delete-confirm-btn"
                >
                    {loading ? "Deleting..." : "Delete"}
                </Button>

            </DialogActions>
        </Dialog>
    );
};

export default DeleteProductModal;
