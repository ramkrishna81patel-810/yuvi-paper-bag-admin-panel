
import React, { useEffect, useState } from "react";
import {
  Search,
  Visibility,
  Description,
  Add,
  CheckCircle,
  Cancel
} from "@mui/icons-material";

import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import "./Quotes.css";

const Quotes = () => {
  const navigate = useNavigate();

  const [quotes, setQuotes] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState("");

  // GET ALL QUOTE REQUESTS
  const getQuotes = async () => {
    try {
      setLoading(true);

      // const response = await API.get("/quote-request/getall");

      // const result = response.data?.data || response.data?.requests || [];

      // setQuotes(Array.isArray(result) ? result : []);
    } catch (error) {
      console.error("Get quote requests error:", error);
      setQuotes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getQuotes();
  }, []);

  // ACCEPT / REJECT REQUEST
  const updateStatus = async (id, status) => {
    try {
      setActionLoading(id);

      // await API.put(`/quote-request/update/${id}`, {
      //   status
      // });

      await getQuotes();

      if (selectedQuote?._id === id) {
        setSelectedQuote((prev) => ({
          ...prev,
          status
        }));
      }
    } catch (error) {
      console.error("Update status error:", error);
      alert(error.response?.data?.message || "Unable to update request status");
    } finally {
      setActionLoading("");
    }
  };

  const filteredQuotes = quotes.filter((q) => {
    const customer = q.customerId || {};

    const searchText = [
      customer.customerName,
      customer.companyName,
      customer.email,
      q.quoteType,
      q.productId?.Productname,
      q.productId?.name
    ].join(" ").toLowerCase();

    return searchText.includes(search.toLowerCase());
  });

  const getCustomerName = (q) =>
    q.customerId?.customerName || "N/A";

  const getProductName = (q) => {
    if (q.quoteType === "Custom" && !q.productId) {
      return "Custom - Not Listed";
    }

    return q.productId?.Productname ||
      q.productId?.name ||
      "Custom Requirement";
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "New":
        return "info";
      case "Under Review":
        return "warning";
      case "Quotation Created":
        return "success";
      case "Completed":
        return "success";
      case "Cancelled":
        return "error";
      default:
        return "default";
    }
  };

  return (
    <div className="admin-page">

      {/* HEADER */}
      <div className="page-heading">
        <div>
          <h1>Quote Requests</h1>
          <p>Manage customer quotation requests.</p>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="quote-summary-grid">
        <div>
          <h2>{quotes.length}</h2>
          <p>Total Requests</p>
        </div>

        <div>
          <h2>{quotes.filter(q => q.status === "New").length}</h2>
          <p>New Requests</p>
        </div>

        <div>
          <h2>{quotes.filter(q => q.status === "Under Review").length}</h2>
          <p>Under Review</p>
        </div>

        <div>
          <h2>{quotes.filter(q => q.status === "Quotation Created").length}</h2>
          <p>Quotation Created</p>
        </div>
      </div>

      {/* TABLE */}
      <div className="admin-table-panel">

        <div className="table-toolbar">
          <h3>All Quote Requests</h3>

          <div className="quote-toolbar-actions">
            <div className="admin-search">
              <Search />
              <input
                type="text"
                placeholder="Search customer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <Button
              variant="contained"
              startIcon={<Add />}
              className="add-quote-btn"
              onClick={() => navigate("/admin/quotes/add")}
            >
              Add Quote
            </Button>
          </div>
        </div>

        <div className="admin-table-responsive">
          <table className="admin-data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Customer</th>
                <th>Request Type</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="empty-row">
                    Loading quote requests...
                  </td>
                </tr>
              ) : filteredQuotes.length === 0 ? (
                <tr>
                  <td colSpan="8" className="empty-row">
                    No quote requests found.
                  </td>
                </tr>
              ) : (
                filteredQuotes.map((q, index) => (
                  <tr key={q._id}>
                    <td>{index + 1}</td>

                    <td>
                      <strong>{getCustomerName(q)}</strong>
                      <br />
                      <small>{q.customerId?.email || "N/A"}</small>
                    </td>

                    <td>{q.quoteType || "Product"}</td>

                    <td>{getProductName(q)}</td>

                    <td>{q.quantity}</td>

                    <td>
                      {q.createdAt
                        ? new Date(q.createdAt).toLocaleDateString("en-IN")
                        : "N/A"}
                    </td>

                    <td>
                      <Chip
                        size="small"
                        label={q.status}
                        color={getStatusColor(q.status)}
                      />
                    </td>

                    <td>
                      <div className="quote-action-buttons">

                        {q.status === "New" && (
                          <Button
                            size="small"
                            variant="contained"
                            color="success"
                            disabled={actionLoading === q._id}
                            startIcon={<CheckCircle />}
                            onClick={() => updateStatus(q._id, "Under Review")}
                          >
                            Accept
                          </Button>
                        )}

                        {q.status === "Under Review" && (
                          <>
                            <Button
                              size="small"
                              variant="contained"
                              className="create-quote-action"
                              onClick={() =>
                                navigate(`/admin/quotes/add?requestId=${q._id}`)
                              }
                            >
                              Create Quote
                            </Button>

                            <Button
                              size="small"
                              color="error"
                              disabled={actionLoading === q._id}
                              startIcon={<Cancel />}
                              onClick={() => updateStatus(q._id, "Cancelled")}
                            >
                              Reject
                            </Button>
                          </>
                        )}

                        {q.status === "Quotation Created" && (
                          <Chip
                            size="small"
                            color="success"
                            label="Quote Created"
                          />
                        )}

                        <button
                          type="button"
                          className="quote-view-btn"
                          onClick={() => setSelectedQuote(q)}
                        >
                          <Visibility />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* VIEW DIALOG */}
      <Dialog
        open={Boolean(selectedQuote)}
        onClose={() => setSelectedQuote(null)}
        fullWidth
        maxWidth="sm"
      >
        {selectedQuote && (
          <>
            <DialogTitle>
              <Description /> Quote Request Details
            </DialogTitle>

            <DialogContent dividers>
              <div className="quote-details">
                <p><strong>Customer:</strong> {selectedQuote.customerId?.customerName || "N/A"}</p>
                <p><strong>Company:</strong> {selectedQuote.customerId?.companyName || "N/A"}</p>
                <p><strong>Email:</strong> {selectedQuote.customerId?.email || "N/A"}</p>
                <p><strong>Mobile:</strong> {selectedQuote.customerId?.mobile || "N/A"}</p>
                <p><strong>Quote Type:</strong> {selectedQuote.quoteType}</p>
                <p><strong>Product:</strong> {getProductName(selectedQuote)}</p>
                <p><strong>Quantity:</strong> {selectedQuote.quantity}</p>
                <p><strong>Message:</strong> {selectedQuote.message || "N/A"}</p>
                <p><strong>Status:</strong> {selectedQuote.status}</p>

                {selectedQuote.customDetails && (
                  <>
                    {/* <Divider sx={{ my: 2 }} /> */}
                    <h4>Custom Details</h4>
                    <p><strong>Size:</strong> {selectedQuote.customDetails.size || "N/A"}</p>
                    <p><strong>Material:</strong> {selectedQuote.customDetails.material || "N/A"}</p>
                    <p><strong>GSM:</strong> {selectedQuote.customDetails.gsm || "N/A"}</p>
                    <p><strong>Printing:</strong> {selectedQuote.customDetails.printing || "N/A"}</p>
                    <p><strong>Handle Type:</strong> {selectedQuote.customDetails.handleType || "N/A"}</p>
                  </>
                )}
              </div>
            </DialogContent>

            <DialogActions>
              <Button onClick={() => setSelectedQuote(null)}>
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

    </div>
  );
};

export default Quotes;
