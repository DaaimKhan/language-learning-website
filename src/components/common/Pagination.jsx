// src/components/common/Pagination.jsx

import React, { useState, useEffect } from "react";

export default function Pagination({
  itemLength,
  itemPerPage,
  setPage,
}) {
  const [activePage, setActivePage] = useState(1);

  const totalPages = Math.ceil(itemLength / itemPerPage);

  useEffect(() => {
    setActivePage(1);
  }, [itemLength]);

  const handlePageClick = (page) => {
    if (page < 1 || page > totalPages) return;

    setActivePage(page);
    setPage(page);
  };

  const renderPages = () => {
    let pages = [];

    // First 5 pages
    for (let i = 1; i <= Math.min(5, totalPages); i++) {
      pages.push(
        <li
          key={i}
          className={activePage === i ? "active" : ""}
        >
          <a onClick={() => handlePageClick(i)}>{i}</a>
        </li>
      );
    }

    // dots
    if (totalPages > 6) {
      pages.push(
        <li key="dots">
          <a>...</a>
        </li>
      );
    }

    // last page
    if (totalPages > 5) {
      pages.push(
        <li
          key={totalPages}
          className={activePage === totalPages ? "active" : ""}
        >
          <a onClick={() => handlePageClick(totalPages)}>
            {totalPages}
          </a>
        </li>
      );
    }

    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <>
      {/* Prev */}
      <li onClick={() => handlePageClick(activePage - 1)}>
        <a>
          <i className="icon-arrow-left" />
        </a>
      </li>

      {/* Numbers */}
      {renderPages()}

      {/* Next */}
      <li onClick={() => handlePageClick(activePage + 1)}>
        <a>
          <i className="icon-arrow-right" />
        </a>
      </li>
    </>
  );
}