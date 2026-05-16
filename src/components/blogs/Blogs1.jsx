// langaugewala/src/components/blogs/Blogs1.jsx

import React, { useEffect, useState } from "react";
import Pagination from "../common/Pagination";
import { Link } from "react-router-dom";

// const items = ["Portuguese", "UK English", "Spanish"];

export default function Blogs1() {
  const [currentCategory, setcurrentCategory] = useState("");
  const [blogs, setBlogs] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 16; // 4x4 cards

  useEffect(() => {
    fetch("https://languagewala.in/admin/backend-php/get_blogs.php")
      .then((res) => res.json())
      .then((data) => {
        setBlogs(data);
        setFiltered(data);
      });
  }, []);

  useEffect(() => {
    let result = [];

    if (currentCategory === "") {
      result = blogs;
    } else {
      result = blogs.filter(
        (item) =>
          item.category &&
          item.category.toLowerCase() === currentCategory.toLowerCase()
      );
    }

    setFiltered(result);
    setCurrentPage(1); // reset page when filter changes
  }, [currentCategory, blogs]);

  // Pagination Logic
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentBlogs = filtered.slice(indexOfFirst, indexOfLast);

  return (
    <section className="tf-spacing tf-spacing-1 page-blog-grid">
      <div className="tf-container">
        <div className="row">
          <div className="col-12">
            <div className="tabs-with-filter style-row">
              <ul className="widget-menu-tab mb-40 overflow-x-auto">
                <li
                  className={`item-title h4 fw-5 ${
                    currentCategory === "" ? "active" : ""
                  }`}
                  onClick={() => setcurrentCategory("")}
                >
                  All
                </li>

                {/* {items.map((item, index) => (
                  <li
                    key={index}
                    className={`item-title h4 fw-5 ${
                      currentCategory === item ? "active" : ""
                    }`}
                    onClick={() => setcurrentCategory(item)}
                  >
                    {item}
                  </li>
                ))} */}
              </ul>

              <div className="widget-content-tab">
                <div className="widget-content-inner active">
                  <div className="grid-layout-4">
                    {currentBlogs.map((blog, index) => (
                      <div className="blog-article-item hover-img" key={index}>
                        <div className="article-thumb image-wrap">
                          <img
                            src={`https://languagewala.in/admin/admin-panel/assets/blog_images/${blog.featured_image}`}
                            alt={blog.title}
                            className="w-100"
                          />
                        </div>

                        <div className="article-content">
                          <div className="article-label">
                            <Link to={`/blog/${blog.slug}`}>
                              {blog.category || ""}
                            </Link>
                          </div>

                          <h5 className="fw-5">
                            <Link to={`/blog/${blog.slug}`}>
                              {blog.title}
                            </Link>
                          </h5>

                          <div className="meta">
                            <div className="meta-item">
                              <i className="flaticon-calendar" />
                              <p>{blog.created_at}</p>
                            </div>

                            {/* <div className="meta-item">
                              <i className="flaticon-message" />
                              <p>0</p>
                            </div> */}

                            <div className="meta-item">
                              <i className="flaticon-user-1" />
                              <p>Admin</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <ul className="wg-pagination justify-center">
              <Pagination
                itemLength={filtered.length}
                itemPerPage={itemsPerPage}
                setPage={setCurrentPage}
              />
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}