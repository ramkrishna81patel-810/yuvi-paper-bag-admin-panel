
import React, { useEffect, useMemo, useState } from "react";
import {
    Box,
    Paper,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
    Chip,
    CircularProgress,
    Alert,
    Button,
    TextField,
    InputAdornment,
    MenuItem,
    IconButton,
    Tooltip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Divider
} from "@mui/material";

import {
    Search,
    Refresh,
    Visibility,
    Send,
    Description,
    CurrencyRupee,
    CheckCircle,
    PendingActions
} from "@mui/icons-material";
import Close from "@mui/icons-material/Close";
import Email from "@mui/icons-material/Email";

import { useDispatch, useSelector } from "react-redux";

import "./Quotes.css";
import { getAllQuotes, sendQuote } from "../../redux/services/QueutRequetService";
import { toast } from "react-toastify";
import { createOrder } from "../../redux/services/OrderService";
import { useNavigate } from "react-router-dom";

const QuotesList = () => {
    const dispatch = useDispatch();

    const {
        quotes = [],
        quotesLoading,
        quotesError,
        sendQuoteLoading,
        sendQuoteSuccess,
        sendQuoteError
    } = useSelector((state) => state.adminData);
    const navigate = useNavigate();

    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [selectedQuote, setSelectedQuote] = useState(null);
    const [viewOpen, setViewOpen] = useState(false);
    const [sendConfirmOpen, setSendConfirmOpen] = useState(false);
    const [sending, setSending] = useState(false);
    const [quoteToSend, setQuoteToSend] = useState(null);

    useEffect(() => {
        dispatch(getAllQuotes());
    }, [dispatch]);

    const handleRefresh = () => {
        dispatch(getAllQuotes());
    };

    const formatDate = (date) => {
        if (!date) return "-";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) return "-";

        return parsedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const formatAmount = (amount, currency = "INR") => {
        try {
            return new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency
            }).format(Number(amount) || 0);
        } catch {
            return `${currency} ${Number(amount) || 0}`;
        }
    };

    const getStatusClass = (status) => {
        switch (status) {
            case "Draft":
                return "draft";

            case "Sent":
                return "sent";

            case "Accepted":
                return "accepted";

            case "Rejected":
                return "rejected";

            case "Expired":
                return "expired";

            default:
                return "draft";
        }
    };

    const getCustomerName = (quote) => {
        const customer = quote.customerId;
        const request = quote.quoteRequestId;

        if (customer && typeof customer === "object") {
            return (
                customer.name ||
                customer.customerName ||
                request?.customerName ||
                "-"
            );
        }

        return request?.customerName || "-";
    };

    const getCustomerEmail = (quote) => {
        const customer = quote.customerId;
        const request = quote.quoteRequestId;

        if (customer && typeof customer === "object") {
            return customer.email || request?.email || "-";
        }

        return request?.email || "-";
    };

    const getProductName = (quote) => {
        const product = quote.productId;

        if (product && typeof product === "object") {
            return product.Productname || product.name || "Product";
        }

        const request = quote.quoteRequestId;

        if (request?.quoteType === "Custom") {
            return (
                request?.customDetails?.productName ||
                request?.customDetails?.name ||
                "Custom Product"
            );
        }

        return "Product";
    };

    const filteredQuotes = useMemo(() => {
        const safeQuotes = Array.isArray(quotes) ? quotes : [];

        return safeQuotes.filter((quote) => {
            const customerName = getCustomerName(quote).toLowerCase();
            const customerEmail = getCustomerEmail(quote).toLowerCase();
            const productName = getProductName(quote).toLowerCase();

            const searchMatch =
                customerName.includes(search.toLowerCase()) ||
                customerEmail.includes(search.toLowerCase()) ||
                productName.includes(search.toLowerCase());

            const statusMatch =
                statusFilter === "All" ||
                quote.status === statusFilter;

            return searchMatch && statusMatch;
        });
    }, [quotes, search, statusFilter]);

    const draftCount = quotes.filter(
        (quote) => quote.status === "Draft"
    ).length;

    const sentCount = quotes.filter(
        (quote) => quote.status === "Sent"
    ).length;

    const acceptedCount = quotes.filter(
        (quote) => quote.status === "Accepted"
    ).length;

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(Number(event.target.value));
        setPage(0);
    };

    const handleSearch = (value) => {
        setSearch(value);
        setPage(0);
    };

    const handleStatusFilter = (value) => {
        setStatusFilter(value);
        setPage(0);
    };

    // const handleViewQuote = (quote) => {
    //     console.log("View Quote:", quote);
    //     // Next step: Navigate to Quote Details page
    // };

    const handleViewQuote = (quote) => {
        setSelectedQuote(quote);
        setViewOpen(true);
    };

    const handleCloseView = () => {
        setViewOpen(false);
        setSelectedQuote(null);
    };
    const handleSendQuote = (quote) => {
        setQuoteToSend(quote);
        setSendConfirmOpen(true);
    };

    const paginatedQuotes = filteredQuotes.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
    );

    const confirmSendQuote = async () => {
        if (!quoteToSend?._id) return;

        try {
            setSending(true);

            const response = await dispatch(
                sendQuote(quoteToSend._id)
            ).unwrap();

            if (response?.success) {
                toast.success(
                    response.message || "Quotation sent successfully!"
                );

                setSendConfirmOpen(false);
                setQuoteToSend(null);

                await dispatch(getAllQuotes());
            } else {
                toast.error(response?.message || "Unable to send quotation.");
            }

        } catch (error) {
            toast.error(
                error?.message ||
                error?.data?.message ||
                "Failed to send quotation."
            );
        } finally {
            setSending(false);
        }
    };


    const handleCreateOrder = async (quote) => {
        try {
            const response = await dispatch(
                createOrder(quote._id)
            ).unwrap();

            toast.success(
                response.message || "Order created successfully"
            );

            navigate("/admin/orders");

        } catch (error) {
            toast.error(
                error?.message || "Unable to create order"
            );
        }
    };
    return (
        <Box className="quotes-page">

            {/* Header */}
            <Box className="quotes-header">
                <Box>
                    <Typography className="quotes-title">
                        Quotes Management
                    </Typography>

                    <Typography className="quotes-subtitle">
                        Manage and track all customer quotations
                    </Typography>
                </Box>

                <Button
                    variant="outlined"
                    startIcon={<Refresh />}
                    onClick={handleRefresh}
                    className="quotes-refresh-btn"
                    disabled={quotesLoading}
                >
                    Refresh
                </Button>
            </Box>

            {/* Summary Cards */}
            <Box className="quotes-stats-grid">

                <Paper className="quotes-stat-card">
                    <Box className="quotes-stat-icon blue">
                        <Description />
                    </Box>

                    <Box>
                        <Typography className="quotes-stat-label">
                            Total Quotes
                        </Typography>

                        <Typography className="quotes-stat-value">
                            {quotes.length}
                        </Typography>
                    </Box>
                </Paper>

                <Paper className="quotes-stat-card">
                    <Box className="quotes-stat-icon orange">
                        <PendingActions />
                    </Box>

                    <Box>
                        <Typography className="quotes-stat-label">
                            Draft Quotes
                        </Typography>

                        <Typography className="quotes-stat-value">
                            {draftCount}
                        </Typography>
                    </Box>
                </Paper>

                <Paper className="quotes-stat-card">
                    <Box className="quotes-stat-icon purple">
                        <Send />
                    </Box>

                    <Box>
                        <Typography className="quotes-stat-label">
                            Sent Quotes
                        </Typography>

                        <Typography className="quotes-stat-value">
                            {sentCount}
                        </Typography>
                    </Box>
                </Paper>

                <Paper className="quotes-stat-card">
                    <Box className="quotes-stat-icon green">
                        <CheckCircle />
                    </Box>

                    <Box>
                        <Typography className="quotes-stat-label">
                            Accepted Quotes
                        </Typography>

                        <Typography className="quotes-stat-value">
                            {acceptedCount}
                        </Typography>
                    </Box>
                </Paper>

            </Box>

            {/* Table Section */}
            <Paper className="quotes-table-card">

                <Box className="quotes-table-heading">
                    <Box>
                        <Typography className="quotes-table-title">
                            All Quotations
                        </Typography>

                        <Typography className="quotes-table-description">
                            View and manage customer quotation details
                        </Typography>
                    </Box>
                </Box>

                {/* Search and Filter */}
                <Box className="quotes-toolbar">

                    <TextField
                        placeholder="Search customer, email or product..."
                        size="small"
                        value={search}
                        onChange={(e) => handleSearch(e.target.value)}
                        className="quotes-search"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search fontSize="small" />
                                </InputAdornment>
                            )
                        }}
                    />

                    <TextField
                        select
                        size="small"
                        value={statusFilter}
                        onChange={(e) =>
                            handleStatusFilter(e.target.value)
                        }
                        className="quotes-filter"
                        label="Filter Status"
                    >
                        <MenuItem value="All">All Status</MenuItem>
                        <MenuItem value="Draft">Draft</MenuItem>
                        <MenuItem value="Sent">Sent</MenuItem>
                        <MenuItem value="Accepted">Accepted</MenuItem>
                        <MenuItem value="Rejected">Rejected</MenuItem>
                        <MenuItem value="Expired">Expired</MenuItem>
                    </TextField>

                </Box>

                {/* Error */}
                {quotesError && (
                    <Alert severity="error" sx={{ m: 2 }}>
                        {quotesError}
                    </Alert>
                )}

                {/* Table */}
                <TableContainer className="quotes-table-container">
                    <Table className="quotes-table">

                        <TableHead>
                            <TableRow>
                                <TableCell>QUOTE ID</TableCell>
                                <TableCell>CUSTOMER</TableCell>
                                <TableCell>PRODUCT</TableCell>
                                <TableCell>QUANTITY</TableCell>
                                <TableCell>UNIT PRICE</TableCell>
                                <TableCell>TOTAL AMOUNT</TableCell>
                                <TableCell>VALID UNTIL</TableCell>
                                <TableCell>STATUS</TableCell>
                                <TableCell>CREATED DATE</TableCell>
                                <TableCell align="center">ACTION</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>

                            {quotesLoading ? (
                                <TableRow>
                                    <TableCell colSpan={10}>
                                        <Box className="quotes-loading">
                                            <CircularProgress size={32} />
                                            <Typography>
                                                Loading quotations...
                                            </Typography>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            ) : paginatedQuotes.length > 0 ? (

                                paginatedQuotes.map((quote) => (
                                    <TableRow
                                        key={quote._id}
                                        hover
                                    >

                                        <TableCell>
                                            <Typography className="quote-id">
                                                #{quote._id?.slice(-6).toUpperCase()}
                                            </Typography>
                                        </TableCell>

                                        <TableCell>
                                            <Box className="quote-customer">
                                                <Typography className="quote-customer-name">
                                                    {getCustomerName(quote)}
                                                </Typography>

                                                <Typography className="quote-customer-email">
                                                    {getCustomerEmail(quote)}
                                                </Typography>
                                            </Box>
                                        </TableCell>

                                        <TableCell>
                                            <Typography className="quote-product">
                                                {getProductName(quote)}
                                            </Typography>
                                        </TableCell>

                                        <TableCell>
                                            {quote.quantity}
                                        </TableCell>

                                        <TableCell>
                                            {formatAmount(
                                                quote.unitPrice,
                                                quote.currency
                                            )}
                                        </TableCell>

                                        <TableCell>
                                            <Typography className="quote-total">
                                                {formatAmount(
                                                    quote.totalAmount,
                                                    quote.currency
                                                )}
                                            </Typography>
                                        </TableCell>

                                        <TableCell>
                                            {formatDate(quote.validUntil)}
                                        </TableCell>

                                        <TableCell>
                                            <Chip
                                                label={quote.status}
                                                className={`quote-status ${getStatusClass(quote.status)}`}
                                                size="small"
                                            />
                                        </TableCell>

                                        <TableCell>
                                            {formatDate(quote.createdAt)}
                                        </TableCell>

                                        <TableCell>
                                            <Box className="quote-actions">

                                                <Tooltip title="View Quote">
                                                    <IconButton
                                                        onClick={() =>
                                                            handleViewQuote(quote)
                                                        }
                                                        className="quote-view-btn"
                                                    >
                                                        <Visibility />
                                                    </IconButton>
                                                </Tooltip>

                                                {quote.status === "Draft" && (
                                                    <Tooltip title="Send Quote">
                                                        <IconButton
                                                            onClick={() =>
                                                                handleSendQuote(quote)
                                                            }
                                                            className="quote-send-btn"
                                                        >
                                                            <Send />
                                                        </IconButton>
                                                    </Tooltip>
                                                )}

                                                {quote.status === "Accepted" && (
                                                    <Button
                                                        variant="contained"
                                                        color="success"
                                                        size="small"
                                                        onClick={() => handleCreateOrder(quote)}
                                                    >
                                                        Create Order
                                                    </Button>
                                                )}

                                            </Box>
                                        </TableCell>

                                    </TableRow>
                                ))

                            ) : (
                                <TableRow>
                                    <TableCell colSpan={10}>
                                        <Box className="quotes-empty">
                                            <Description />
                                            <Typography>
                                                No quotations found
                                            </Typography>
                                            <Typography variant="body2">
                                                Try changing your search or filter.
                                            </Typography>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            )}

                        </TableBody>
                    </Table>
                </TableContainer>

                {/* Pagination */}
                <TablePagination
                    component="div"
                    count={filteredQuotes.length}
                    page={page}
                    onPageChange={handleChangePage}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    className="quotes-pagination"
                />

            </Paper>

            {/* View Quote Dialog */}
            <Dialog
                open={viewOpen}
                onClose={handleCloseView}
                fullWidth
                maxWidth="sm"
            >
                <DialogTitle className="quote-dialog-title">
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                        <Box>
                            <Typography fontWeight={700} fontSize={19}>
                                Quotation Details
                            </Typography>
                            <Typography fontSize={12} color="text.secondary">
                                Quote ID: #{selectedQuote?._id?.slice(-6).toUpperCase()}
                            </Typography>
                        </Box>

                        <IconButton onClick={handleCloseView}>
                            <Close />
                        </IconButton>
                    </Box>
                </DialogTitle>

                <Divider />

                <DialogContent>
                    {selectedQuote && (
                        <Box className="quote-details-content">

                            <Box className="quote-details-section">
                                <Typography className="quote-details-heading">
                                    Customer Information
                                </Typography>

                                <Typography>
                                    <strong>Name:</strong> {getCustomerName(selectedQuote)}
                                </Typography>

                                <Typography>
                                    <strong>Email:</strong> {getCustomerEmail(selectedQuote)}
                                </Typography>
                            </Box>

                            <Divider />

                            <Box className="quote-details-section">
                                <Typography className="quote-details-heading">
                                    Product Information
                                </Typography>

                                <Typography>
                                    <strong>Product:</strong> {getProductName(selectedQuote)}
                                </Typography>

                                <Typography>
                                    <strong>Quantity:</strong> {selectedQuote.quantity}
                                </Typography>
                            </Box>

                            <Divider />

                            <Box className="quote-details-section">
                                <Typography className="quote-details-heading">
                                    Pricing Details
                                </Typography>

                                <Typography>
                                    <strong>Unit Price:</strong>{" "}
                                    {formatAmount(selectedQuote.unitPrice, selectedQuote.currency)}
                                </Typography>

                                <Typography>
                                    <strong>Total Amount:</strong>{" "}
                                    {formatAmount(selectedQuote.totalAmount, selectedQuote.currency)}
                                </Typography>

                                <Typography>
                                    <strong>Valid Until:</strong>{" "}
                                    {formatDate(selectedQuote.validUntil)}
                                </Typography>
                            </Box>

                            <Divider />

                            <Box className="quote-details-section">
                                <Typography className="quote-details-heading">
                                    Additional Notes
                                </Typography>

                                <Typography>
                                    {selectedQuote.notes || "No additional notes"}
                                </Typography>
                            </Box>

                            <Box className="quote-details-status">
                                <Typography fontWeight={600}>
                                    Quote Status
                                </Typography>

                                <Chip
                                    label={selectedQuote.status}
                                    className={`quote-status ${getStatusClass(selectedQuote.status)}`}
                                />
                            </Box>

                        </Box>
                    )}
                </DialogContent>

                <DialogActions sx={{ p: 2 }}>
                    <Button onClick={handleCloseView} variant="outlined">
                        Close
                    </Button>
                </DialogActions>
            </Dialog>



            {/* Send Quote Confirmation Dialog */}
            <Dialog
                open={sendConfirmOpen}
                onClose={() => {
                    if (!sending) {
                        setSendConfirmOpen(false);
                        setQuoteToSend(null);
                    }
                }}
                fullWidth
                maxWidth="xs"
            >
                <DialogTitle>
                    <Box display="flex" alignItems="center" gap={1}>
                        <Email color="primary" />
                        <Typography fontWeight={700}>
                            Send Quotation
                        </Typography>
                    </Box>
                </DialogTitle>

                <DialogContent>
                    <Typography fontSize={14} color="text.secondary">
                        Are you sure you want to send this quotation to the customer?
                    </Typography>

                    {quoteToSend && (
                        <Box className="send-quote-summary">
                            <Typography fontWeight={600}>
                                {getCustomerName(quoteToSend)}
                            </Typography>

                            <Typography fontSize={13} color="text.secondary">
                                {getCustomerEmail(quoteToSend)}
                            </Typography>

                            <Typography mt={1} fontWeight={700}>
                                {formatAmount(
                                    quoteToSend.totalAmount,
                                    quoteToSend.currency
                                )}
                            </Typography>
                        </Box>
                    )}
                </DialogContent>

                <DialogActions sx={{ p: 2 }}>
                    <Button
                        variant="outlined"
                        onClick={() => {
                            setSendConfirmOpen(false);
                            setQuoteToSend(null);
                        }}
                        disabled={sending}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        onClick={confirmSendQuote}
                        disabled={sending}
                        startIcon={!sending ? <Send /> : null}
                    >
                        {sending ? "Sending..." : "Confirm & Send"}
                    </Button>
                </DialogActions>
            </Dialog>


        </Box>
    );
};

export default QuotesList;
