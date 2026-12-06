
import React, { useEffect, useState } from "react";

import {
    Box,
    Paper,
    Grid,
    Typography,
    TextField,
    Button,
    MenuItem,
    Divider,
    InputAdornment,
    CircularProgress,
    Alert
} from "@mui/material";

import RequestQuoteIcon from "@mui/icons-material/RequestQuote";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SaveIcon from "@mui/icons-material/Save";

import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

import "./Quotes.css";
import { addQuote, getQueueRequests } from "../../redux/services/QueutRequetService";
import { useDispatch, useSelector } from "react-redux";

const AddQuote = () => {
    const dispatch = useDispatch();
    const { queueRequests } = useSelector((state) => state.adminData);
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const requestId = searchParams.get("requestId");
    const [requests, setRequests] = useState([]);

    const [selectedRequestId, setSelectedRequestId] = useState(
        requestId || ""
    );

    const [formData, setFormData] = useState({
        quoteRequestId: requestId || "",
        unitPrice: "",
        currency: "INR",
        notes: "",
        validUntil: ""
    });

    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const today = new Date().toISOString().split("T")[0];
    useEffect(() => {
        dispatch(getQueueRequests());
    }, [requestId]);


    const selectedRequest = queueRequests.find(
        (item) => item._id === selectedRequestId
    );

    const handleRequestSelect = (e) => {
        const id = e.target.value;

        setFormData((prev) => ({
            ...prev,
            quoteRequestId: id
        }));

        const foundRequest = requests.find(
            (item) => item._id === id
        );

        // setSelectedRequest(foundRequest || null);
        setFormData((prev) => ({
            ...prev,
            quoteRequestId: id,
            unitPrice: ""
        }));
    };

    // FORM INPUT
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // CUSTOMER AND PRODUCT DETAILS
    const customer = selectedRequest?.customerId || {};
    const product = selectedRequest?.productId || {};
    const customDetails = selectedRequest?.customDetails || {};

    const productName =
        selectedRequest?.quoteType === "Custom" && !selectedRequest?.productId
            ? "Custom - Not Listed"
            : product.Productname || product.name || "Custom Requirement";

    const totalAmount =
        Number(formData.unitPrice || 0) *
        Number(selectedRequest?.quantity || 0);

    // CREATE QUOTE
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSubmitting(true);

            const quoteData = {
                quoteRequestId: formData.quoteRequestId,
                unitPrice: Number(formData.unitPrice),
                currency: formData.currency,
                notes: formData.notes,
                validUntil: formData.validUntil || null
            };

            const response = await dispatch(addQuote(quoteData)).unwrap();

            if (response?.success) {
                toast.success(
                    response.message || "Quotation created successfully."
                );

                navigate("/admin/quotes");
            } else {
                toast.error(response?.message || "Unable to create quote.");
            }

        } catch (err) {
            console.error("Create quote error:", err);

            toast.error(
                err?.message ||
                err?.response?.data?.message ||
                "Something went wrong."
            );

        } finally {
            setSubmitting(false);
        }
    };


    return (
        <Box className="add-quote-page">

            {/* PAGE HEADER */}
            <Box className="add-quote-header">
                <Box>
                    <Typography className="add-quote-title">
                        Create New Quote
                    </Typography>

                    <Typography className="add-quote-subtitle">
                        Prepare a quotation for customer request
                    </Typography>
                </Box>

                <Button
                    variant="outlined"
                    startIcon={<ArrowBackIcon />}
                    className="quote-back-btn"
                    onClick={() => navigate("/admin/quotes")}
                >
                    Back
                </Button>
            </Box>

            <Paper className="add-quote-card" elevation={0}>

                {error && (
                    <Alert severity="error" sx={{ mb: 3 }}>
                        {error}
                    </Alert>
                )}

                {loading ? (
                    <Box className="quote-loading">
                        <CircularProgress />
                        <Typography>Loading quote request details...</Typography>
                    </Box>
                ) : (
                    <form onSubmit={handleSubmit}>

                        {/* REQUEST SELECTION */}
                        <Box className="quote-section-heading">
                            <Box className="quote-section-icon">
                                <RequestQuoteIcon />
                            </Box>

                            <Box>
                                <Typography className="quote-section-title">
                                    Quote Request
                                </Typography>

                                <Typography className="quote-section-description">
                                    Select an accepted customer request
                                </Typography>
                            </Box>
                        </Box>

                        <Grid container spacing={2.5}>
                            <Grid item xs={12}>
                                <TextField
                                    select
                                    fullWidth
                                    label="Select Quote Request"
                                    name="quoteRequestId"
                                    value={formData.quoteRequestId}
                                    onChange={handleRequestSelect}
                                    required
                                >
                                    {queueRequests
                                        .filter((request) =>
                                            ["New", "Under Review"].includes(request.status)
                                        )
                                        .map((request) => (
                                            <MenuItem
                                                key={request._id}
                                                value={request._id}
                                            >
                                                {request.customerId?.customerName || "Customer"} -{" "}
                                                {request.quoteType} -{" "}
                                            </MenuItem>
                                        ))}
                                </TextField>
                            </Grid>
                        </Grid>

                        <Divider className="quote-divider" />

                        {/* CUSTOMER INFORMATION */}
                        <Box className="quote-section-heading">
                            <Box className="quote-section-icon">
                                <RequestQuoteIcon />
                            </Box>

                            <Box>
                                <Typography className="quote-section-title">
                                    Customer Information
                                </Typography>

                                <Typography className="quote-section-description">
                                    Automatically filled from quote request
                                </Typography>
                            </Box>
                        </Box>

                        <Grid container spacing={2.5}>
                            <Grid item xs={12} md={6}>
                                <TextField
                                    fullWidth
                                    label="Customer Name"
                                    value={customer.customerName || ""}
                                    InputProps={{ readOnly: true }}
                                />
                            </Grid>

                            <Grid item xs={12} md={6}>
                                <TextField
                                    fullWidth
                                    label="Company Name"
                                    value={customer.companyName || ""}
                                    InputProps={{ readOnly: true }}
                                />
                            </Grid>

                            <Grid item xs={12} md={6}>
                                <TextField
                                    fullWidth
                                    label="Email Address"
                                    value={customer.email || ""}
                                    InputProps={{ readOnly: true }}
                                />
                            </Grid>

                            <Grid item xs={12} md={6}>
                                <TextField
                                    fullWidth
                                    label="Mobile Number"
                                    value={customer.mobile || ""}
                                    InputProps={{ readOnly: true }}
                                />
                            </Grid>
                        </Grid>

                        <Divider className="quote-divider" />

                        {/* REQUEST DETAILS */}
                        <Box className="quote-section-heading">
                            <Box className="quote-section-icon">
                                <RequestQuoteIcon />
                            </Box>

                            <Box>
                                <Typography className="quote-section-title">
                                    Request Details
                                </Typography>

                                <Typography className="quote-section-description">
                                    Product and customer requirements
                                </Typography>
                            </Box>
                        </Box>

                        <Grid container spacing={2.5}>
                            <Grid item xs={12} md={6}>
                                <TextField
                                    fullWidth
                                    label="Quote Type"
                                    value={selectedRequest?.quoteType || ""}
                                    InputProps={{ readOnly: true }}
                                />
                            </Grid>

                            <Grid item xs={12} md={6}>
                                <TextField
                                    fullWidth
                                    label="Product / Custom Requirement"
                                    value={productName}
                                    InputProps={{ readOnly: true }}
                                />
                            </Grid>

                            <Grid item xs={12} md={6}>
                                <TextField
                                    fullWidth
                                    label="Requested Quantity"
                                    value={selectedRequest?.quantity || ""}
                                    InputProps={{ readOnly: true }}
                                />
                            </Grid>

                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    multiline
                                    rows={2}
                                    label="Customer Message"
                                    value={selectedRequest?.message || ""}
                                    InputProps={{ readOnly: true }}
                                />
                            </Grid>

                            {selectedRequest?.quoteType === "Custom" && (
                                <>
                                    <Grid item xs={12} md={6}>
                                        <TextField
                                            fullWidth
                                            label="Size"
                                            value={customDetails.size || ""}
                                            InputProps={{ readOnly: true }}
                                        />
                                    </Grid>

                                    <Grid item xs={12} md={6}>
                                        <TextField
                                            fullWidth
                                            label="Material"
                                            value={customDetails.material || ""}
                                            InputProps={{ readOnly: true }}
                                        />
                                    </Grid>

                                    <Grid item xs={12} md={6}>
                                        <TextField
                                            fullWidth
                                            label="GSM"
                                            value={customDetails.gsm || ""}
                                            InputProps={{ readOnly: true }}
                                        />
                                    </Grid>

                                    <Grid item xs={12} md={6}>
                                        <TextField
                                            fullWidth
                                            label="Printing"
                                            value={customDetails.printing || ""}
                                            InputProps={{ readOnly: true }}
                                        />
                                    </Grid>

                                    <Grid item xs={12} md={6}>
                                        <TextField
                                            fullWidth
                                            label="Handle Type"
                                            value={customDetails.handleType || ""}
                                            InputProps={{ readOnly: true }}
                                        />
                                    </Grid>
                                </>
                            )}
                        </Grid>

                        <Divider className="quote-divider" />

                        {/* PRICING */}
                        <Box className="quote-section-heading">
                            <Box className="quote-section-icon">
                                <SaveIcon />
                            </Box>

                            <Box>
                                <Typography className="quote-section-title">
                                    Quotation Pricing
                                </Typography>

                                <Typography className="quote-section-description">
                                    Enter unit price and currency
                                </Typography>
                            </Box>
                        </Box>

                        <Grid container spacing={2.5}>
                            <Grid item xs={12} md={6}>
                                <TextField
                                    fullWidth
                                    label="Unit Price"
                                    name="unitPrice"
                                    type="number"
                                    value={formData.unitPrice}
                                    onChange={handleChange}
                                    required
                                    inputProps={{ min: 0, step: "0.01" }}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                {formData.currency}
                                            </InputAdornment>
                                        )
                                    }}
                                />
                            </Grid>

                            <Grid item xs={12} md={6}>
                                <TextField
                                    select
                                    fullWidth
                                    label="Currency"
                                    name="currency"
                                    value={formData.currency}
                                    onChange={handleChange}
                                >
                                    <MenuItem value="INR">INR - Indian Rupee</MenuItem>
                                    <MenuItem value="USD">USD - US Dollar</MenuItem>
                                    <MenuItem value="AED">AED - UAE Dirham</MenuItem>
                                    <MenuItem value="EUR">EUR - Euro</MenuItem>
                                </TextField>
                            </Grid>
                        </Grid>

                        {/* SUMMARY */}
                        <Box className="quote-total-box">
                            <Box>
                                <Typography className="quote-total-label">
                                    Requested Quantity
                                </Typography>
                                <Typography className="quote-total-value">
                                    {selectedRequest?.quantity || 0}
                                </Typography>
                            </Box>

                            <Divider orientation="vertical" flexItem />

                            <Box>
                                <Typography className="quote-total-label">
                                    Unit Price
                                </Typography>
                                <Typography className="quote-total-value">
                                    {formData.currency} {Number(formData.unitPrice || 0).toFixed(2)}
                                </Typography>
                            </Box>

                            <Divider orientation="vertical" flexItem />

                            <Box>
                                <Typography className="quote-total-label">
                                    Total Amount
                                </Typography>
                                <Typography className="quote-total-amount">
                                    {formData.currency} {totalAmount.toFixed(2)}
                                </Typography>
                            </Box>
                        </Box>

                        <Divider className="quote-divider" />

                        {/* ADDITIONAL INFORMATION */}
                        <Box className="quote-section-heading">
                            <Box className="quote-section-icon">
                                <SaveIcon />
                            </Box>

                            <Box>
                                <Typography className="quote-section-title">
                                    Additional Information
                                </Typography>

                                <Typography className="quote-section-description">
                                    Set quotation validity and terms
                                </Typography>
                            </Box>
                        </Box>

                        <Grid container spacing={2.5}>
                            <Grid item xs={12} md={6}>
                                <TextField
                                    fullWidth
                                    type="date"
                                    label="Valid Until"
                                    name="validUntil"
                                    value={formData.validUntil}
                                    onChange={handleChange}
                                    InputLabelProps={{ shrink: true }}
                                    inputProps={{ min: today }}
                                />
                            </Grid>

                            <Grid item xs={12}>
                                <TextField
                                    fullWidth
                                    multiline
                                    rows={4}
                                    label="Notes / Terms & Conditions"
                                    name="notes"
                                    value={formData.notes}
                                    onChange={handleChange}
                                    placeholder="Enter quotation notes, delivery terms or special conditions..."
                                />
                            </Grid>
                        </Grid>

                        {/* FOOTER */}
                        <Box className="add-quote-footer">
                            <Button
                                variant="outlined"
                                className="quote-cancel-btn"
                                onClick={() => navigate("/admin/quotes")}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                variant="contained"
                                startIcon={
                                    submitting
                                        ? <CircularProgress size={18} color="inherit" />
                                        : <SaveIcon />
                                }
                                className="quote-submit-btn"
                                disabled={submitting || !selectedRequest}
                            >
                                {submitting ? "Creating..." : "Create Quote"}
                            </Button>
                        </Box>

                    </form>
                )}
            </Paper>
        </Box>
    );
};

export default AddQuote;
