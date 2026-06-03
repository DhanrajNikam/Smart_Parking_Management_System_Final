import { useEffect, useMemo, useState } from "react";
import API from "../services/api";
import AdminLayout from "./AdminLayout";
import StatCard from "../components/ui/StatCard";

function Reviews() {
  const [stats, setStats] = useState({
    total_reviews: 0,
    average_rating: 0,
    five_star_reviews: 0,
    pending_replies: 0,
  });

  const [reviews, setReviews] = useState([]);
  const [replyDrafts, setReplyDrafts] = useState({});

  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [pendingFilter, setPendingFilter] = useState("all");

  useEffect(() => {
    fetchStats();
    fetchReviews();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await API.get("/admin/ratings-summary");
      setStats((prev) => ({ ...prev, ...(res.data || {}) }));
    } catch (error) {
      console.log("Reviews stats error:", error);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await API.get("/admin/recent-reviews");
      setReviews(res.data || []);
    } catch (error) {
      console.log("Reviews fetch error:", error);
    }
  };

  const renderStars = (rating) => {
    const r = Number(rating) || 0;
    const count = Math.max(0, Math.min(5, r));
    return "⭐".repeat(count);
  };

  const handleReplyChange = (reviewId, value) => {
    setReplyDrafts((prev) => ({
      ...prev,
      [reviewId]: value,
    }));
  };

  const handleSendReply = async (reviewId) => {
    try {
      const admin_reply = replyDrafts[reviewId] || "";

      await API.put(`/admin/reply-review/${reviewId}`, {
        admin_reply,
      });

      setReviews((prev) =>
        prev.map((r) =>
          r.id === reviewId
            ? {
                ...r,
                admin_reply,
              }
            : r
        )
      );

      setReplyDrafts((prev) => {
        const next = { ...prev };
        delete next[reviewId];
        return next;
      });

      setStats((prev) => {
        const pendingBefore = Number(prev.pending_replies) || 0;
        const wasPending =
          reviews.find((x) => x.id === reviewId)?.admin_reply == null ||
          String(
            reviews.find((x) => x.id === reviewId)?.admin_reply
          ).trim() === "";

        if (!wasPending) return prev;
        return { ...prev, pending_replies: Math.max(0, pendingBefore - 1) };
      });
    } catch (error) {
      console.log("Reply error:", error);
    }
  };

  const normalizedSearch = search.trim().toLowerCase();

  const filteredReviews = useMemo(() => {
    return reviews.filter((r) => {
      const hasReply =
        r.admin_reply !== null &&
        r.admin_reply !== undefined &&
        String(r.admin_reply).trim() !== "";

      if (pendingFilter === "pending" && hasReply) return false;
      if (pendingFilter === "replied" && !hasReply) return false;

      if (ratingFilter !== "all") {
        const target = Number(ratingFilter);
        const rr = Number(r.rating) || 0;
        if (rr !== target) return false;
      }

      if (!normalizedSearch) return true;

      const user = String(r.user_name || "").toLowerCase();
      const parking = String(r.parking_name || "").toLowerCase();
      const reviewText = String(r.review || "").toLowerCase();
      const replyText = String(r.admin_reply || "").toLowerCase();

      return (
        user.includes(normalizedSearch) ||
        parking.includes(normalizedSearch) ||
        reviewText.includes(normalizedSearch) ||
        replyText.includes(normalizedSearch)
      );
    });
  }, [reviews, normalizedSearch, ratingFilter, pendingFilter]);

  return (
    <AdminLayout>
      <div className="ps-admin-header">
        <h1 className="ps-page-title">Reviews</h1>
        <p className="ps-page-subtitle">
          Manage customer reviews and admin replies
        </p>
      </div>

      <div className="ps-section mt-2">
        <div className="ps-filter-bar">
          <div className="ps-search" style={{ marginBottom: 0 }}>
            <span className="ps-search__icon">🔎</span>
            <input
              className="ps-search__input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search reviews"
              aria-label="Search reviews"
            />
          </div>

          <select
            className="form-select"
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
            aria-label="Filter by rating"
          >
            <option value="all">Filter by Rating</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>

          <select
            className="form-select"
            value={pendingFilter}
            onChange={(e) => setPendingFilter(e.target.value)}
            aria-label="Filter pending replies"
          >
            <option value="all">Filter Pending Replies</option>
            <option value="pending">Pending</option>
            <option value="replied">Replied</option>
          </select>

          <button
            type="button"
            className="ps-btn ps-btn--outline"
            onClick={() => {
              setSearch("");
              setRatingFilter("all");
              setPendingFilter("all");
            }}
          >
            Clear
          </button>
        </div>
      </div>

      <div className="ps-section">
        <div className="ps-card">
          <div className="ps-card__body">
            <h5 className="ps-page-title mb-3" style={{ fontSize: "1.1rem" }}>
              Reviews
            </h5>

            <div className="ps-table-wrap">
              <div className="table-responsive">
                <table className="ps-table ps-table-cards align-middle">
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Parking</th>
                      <th>Rating</th>
                      <th>Review</th>
                      <th>Admin Reply</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredReviews.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="text-center py-4">
                          No reviews found.
                        </td>
                      </tr>
                    ) : (
                      filteredReviews.map((r) => {
                        const draft = replyDrafts[r.id] ?? "";

                        const hasReply =
                          r.admin_reply !== null &&
                          r.admin_reply !== undefined &&
                          String(r.admin_reply).trim() !== "";

                        return (
                          <tr key={r.id}>
                            <td>{r.user_name}</td>
                            <td>{r.parking_name}</td>
                            <td>
                              <span
                                style={{
                                  color: "#f59e0b",
                                  fontSize: "18px",
                                }}
                              >
                                {renderStars(r.rating)}
                              </span>
                            </td>
                            <td style={{ maxWidth: "250px" }}>{r.review}</td>
                            <td style={{ minWidth: "220px" }}>
                              {hasReply ? (
                                <div
                                  style={{
                                    background: "#f1f5f9",
                                    padding: "12px",
                                    borderRadius: "12px",
                                  }}
                                >
                                  {r.admin_reply}
                                </div>
                              ) : (
                                <textarea
                                  className="form-control"
                                  rows={2}
                                  value={draft}
                                  placeholder="Write reply..."
                                  onChange={(e) =>
                                    handleReplyChange(r.id, e.target.value)
                                  }
                                  style={{
                                    borderRadius: "12px",
                                  }}
                                />
                              )}
                            </td>
                            <td>
                              {hasReply ? (
                                <span className="badge bg-success p-2">
                                  Replied ✅
                                </span>
                              ) : (
                                <button
                                  className="btn btn-primary"
                                  style={{
                                    borderRadius: "12px",
                                    fontWeight: "600",
                                  }}
                                  onClick={() => handleSendReply(r.id)}
                                  disabled={
                                    String(replyDrafts[r.id] ?? "").trim()
                                      .length === 0
                                  }
                                >
                                  Send Reply
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              {/* Mobile friendly: show fewer columns by allowing horizontal scroll */}
              <div className="ps-table-mobile-hint">
                Tip: On mobile, swipe horizontally to view all columns.
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .ps-table-mobile-hint {
          display: none;
          margin-top: 10px;
          font-size: 12px;
          color: rgba(15, 23, 42, 0.6);
        }
        @media (max-width: 992px) {
          .ps-table-mobile-hint { display: block; }
        }
      `}</style>
    </AdminLayout>
  );
}

export default Reviews;

