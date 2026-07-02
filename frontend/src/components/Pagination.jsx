import React from "react";

const Pagination = ({ page, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1
  );

  return (
    <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 32 }}>
      <button className="btn btn-outline btn-sm" disabled={page === 1} onClick={() => onPageChange(page - 1)}>
        Prev
      </button>
      {pages.map((p, idx) => (
        <React.Fragment key={p}>
          {idx > 0 && pages[idx - 1] !== p - 1 && <span style={{ alignSelf: "center" }}>…</span>}
          <button
            className={`btn btn-sm ${p === page ? "btn-primary" : "btn-outline"}`}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        </React.Fragment>
      ))}
      <button className="btn btn-outline btn-sm" disabled={page === totalPages} onClick={() => onPageChange(page + 1)}>
        Next
      </button>
    </div>
  );
};

export default Pagination;
