
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
    Box,
    Button,
    Card,
    Chip,
    CircularProgress,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow,
    TextField,
    Typography
} from "@mui/material";



import { toast } from "react-toastify";
import "./orders.css";
import { getAllOrders, sendOrderEmail, updateOrderStatus } from "../../redux/services/OrderService";

const statusOptions = [
    "Confirmed",
    "In Production",
    "Ready",
    "Dispatched",
    "Delivered",
    "Cancelled"
];

const emailTypes = {
    Confirmed: "confirmed",
    "In Production": "production",
    Ready: "ready",
    Dispatched: "dispatched",
    Delivered: "delivered"
};

const Orders = () => {
    const dispatch = useDispatch();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [totalOrders, setTotalOrders] = useState(0);

    const [updatingId, setUpdatingId] = useState(null);
    const [emailLoadingId, setEmailLoadingId] = useState(null);

    const fetchOrders = async () => {
        try {
            setLoading(true);

            const response = await dispatch(
                getAllOrders({
                    page: page + 1,
                    limit: rowsPerPage,
                    search,
                    status: statusFilter
                })
            ).unwrap();

            setOrders(response.data || []);
            setTotalOrders(
                response.pagination?.totalOrders || 0
            );

        } catch (error) {
            toast.error(error?.message || "Unable to fetch orders");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [page, rowsPerPage, statusFilter]);

    const handleSearch = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await dispatch(
                getAllOrders({
                    page: 1,
                    limit: rowsPerPage,
                    search,
                    status: statusFilter
                })
            ).unwrap();

            setPage(0);
            setOrders(response.data || []);
            setTotalOrders(response.pagination?.totalOrders || 0);

        } catch (error) {
            toast.error(error?.message || "Search failed");
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (order, newStatus) => {
        try {
            setUpdatingId(order._id);

            await dispatch(
                updateOrderStatus({
                    id: order._id,
                    orderStatus: newStatus,
                    note: `Status changed to ${newStatus}`
                })
            ).unwrap();

            toast.success("Order status updated successfully");

            await fetchOrders();

        } catch (error) {
            toast.error(
                error?.message || "Unable to update status"
            );
        } finally {
            setUpdatingId(null);
        }
    };

    const handleSendEmail = async (order) => {
        const emailType = emailTypes[order.orderStatus];

        if (!emailType) {
            toast.error("Email is not available for this status");
            return;
        }

        try {
            setEmailLoadingId(order._id);

            const response = await dispatch(
                sendOrderEmail({
                    id: order._id,
                    emailType
                })
            ).unwrap();

            toast.success(
                response.message || "Customer email sent successfully"
            );

        } catch (error) {
            toast.error(
                error?.message || "Unable to send email"
            );
        } finally {
            setEmailLoadingId(null);
        }
    };

    const getStatusColor = (status) => {
        const colors = {
            Confirmed: "primary",
            "In Production": "info",
            Ready: "success",
            Dispatched: "warning",
            Delivered: "success",
            Cancelled: "error"
        };

        return colors[status] || "default";
    };

    const getNextStatuses = (status) => {
        const next = {
            Confirmed: ["In Production", "Cancelled"],
            "In Production": ["Ready", "Cancelled"],
            Ready: ["Dispatched", "Cancelled"],
            Dispatched: ["Delivered"],
            Delivered: [],
            Cancelled: []
        };

        return next[status] || [];
    };

    return (
        <Box className="orders-page">

            {/* HEADER */}
            <Box className="orders-header">
                <Box>
                    <Typography variant="h5" fontWeight={700}>
                        Order Management
                    </Typography>

                    <Typography color="text.secondary">
                        Manage customer orders and production updates
                    </Typography>
                </Box>
            </Box>

            {/* SUMMARY */}
            <Card className="orders-summary-card">
                <Typography color="text.secondary">
                    Total Orders
                </Typography>

                <Typography variant="h4" fontWeight={800}>
                    {totalOrders}
                </Typography>
            </Card>

            {/* FILTERS */}
            <Card className="orders-table-card">

                <Box className="orders-filters">

                    <Box
                        component="form"
                        onSubmit={handleSearch}
                        className="orders-search"
                    >
                        <TextField
                            size="small"
                            fullWidth
                            placeholder="Search order number or product..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <Button type="submit" variant="contained">
                            Search
                        </Button>
                    </Box>

                    <FormControl size="small" className="orders-status-filter">
                        <InputLabel>Status</InputLabel>

                        <Select
                            value={statusFilter}
                            label="Status"
                            onChange={(e) => {
                                setStatusFilter(e.target.value);
                                setPage(0);
                            }}
                        >
                            <MenuItem value="All">All Orders</MenuItem>

                            {statusOptions.map((status) => (
                                <MenuItem key={status} value={status}>
                                    {status}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                </Box>

                {/* TABLE */}
                <TableContainer>
                    <Table>

                        <TableHead>
                            <TableRow>
                                <TableCell>Order Number</TableCell>
                                <TableCell>Customer</TableCell>
                                <TableCell>Product</TableCell>
                                <TableCell>Quantity</TableCell>
                                <TableCell>Total Amount</TableCell>
                                <TableCell>Payment</TableCell>
                                <TableCell>Order Status</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>

                            {loading ? (
                                <TableRow>
                                    <TableCell colSpan={8} align="center">
                                        <CircularProgress size={30} />
                                    </TableCell>
                                </TableRow>
                            ) : orders.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={8} align="center">
                                        No orders found
                                    </TableCell>
                                </TableRow>
                            ) : (

                                orders.map((order) => (
                                    <TableRow key={order._id} hover>

                                        <TableCell>
                                            <strong>{order.orderNumber}</strong>
                                        </TableCell>

                                        <TableCell>
                                            <Typography fontWeight={600}>
                                                {order.customerId?.customerName || "N/A"}
                                            </Typography>

                                            <Typography variant="caption" color="text.secondary">
                                                {order.customerId?.email || ""}
                                            </Typography>
                                        </TableCell>

                                        <TableCell>
                                            {order.productName}
                                        </TableCell>

                                        <TableCell>
                                            {order.quantity}
                                        </TableCell>

                                        <TableCell>
                                            {order.currency} {order.totalAmount}
                                        </TableCell>

                                        <TableCell>
                                            <Chip
                                                size="small"
                                                label={order.paymentStatus}
                                                color={
                                                    order.paymentStatus === "Paid"
                                                        ? "success"
                                                        : order.paymentStatus === "Partial"
                                                            ? "warning"
                                                            : "default"
                                                }
                                            />
                                        </TableCell>

                                        <TableCell>
                                            <Box className="order-status-cell">

                                                <Chip
                                                    size="small"
                                                    color={getStatusColor(order.orderStatus)}
                                                    label={order.orderStatus}
                                                />

                                                {getNextStatuses(order.orderStatus).length > 0 && (
                                                    <FormControl size="small" className="order-status-select">
                                                        <Select
                                                            value=""
                                                            displayEmpty
                                                            disabled={updatingId === order._id}
                                                            onChange={(e) =>
                                                                handleStatusChange(
                                                                    order,
                                                                    e.target.value
                                                                )
                                                            }
                                                        >
                                                            <MenuItem value="" disabled>
                                                                Update
                                                            </MenuItem>

                                                            {getNextStatuses(order.orderStatus).map((status) => (
                                                                <MenuItem key={status} value={status}>
                                                                    {status}
                                                                </MenuItem>
                                                            ))}
                                                        </Select>
                                                    </FormControl>
                                                )}

                                            </Box>
                                        </TableCell>

                                        <TableCell>
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                disabled={
                                                    !emailTypes[order.orderStatus] ||
                                                    emailLoadingId === order._id
                                                }
                                                onClick={() => handleSendEmail(order)}
                                            >
                                                {emailLoadingId === order._id
                                                    ? "Sending..."
                                                    : "Send Email"}
                                            </Button>
                                        </TableCell>

                                    </TableRow>
                                ))

                            )}

                        </TableBody>
                    </Table>
                </TableContainer>

                {/* PAGINATION */}
                <TablePagination
                    component="div"
                    count={totalOrders}
                    page={page}
                    rowsPerPage={rowsPerPage}
                    onPageChange={(event, newPage) => setPage(newPage)}
                    onRowsPerPageChange={(event) => {
                        setRowsPerPage(Number(event.target.value));
                        setPage(0);
                    }}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                />

            </Card>
        </Box>
    );
};

export default Orders;
