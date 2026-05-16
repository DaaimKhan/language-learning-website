import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import REview from "./Review";
import ReplayForm from "./ReplayForm";

export default function BlogSingle() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    fetch("https://languagewala.in/admin/backend-php/get_blogs.php")
      .then((res) => res.json())
      .then((data) => {
        const singleBlog = data.find((item) => item.slug === slug);

        if (singleBlog) {
          singleBlog.content = singleBlog.content
            .replace(/<p>&nbsp;<\/p>/gi, "")
            .replace(/<p><br><\/p>/gi, "")
            .replace(/<p>\s*<\/p>/gi, "");

          setBlog(singleBlog);
        }
      });
  }, [slug]);

  if (!blog) return <h2>Loading...</h2>;

  return (
    <section className="tf-spacing">
      <div className="page-blog-single">
        {/* IMAGE */}
        <div className="image-head">
          <img
            className="w-100 lazyload"
            src={`https://languagewala.in/admin/admin-panel/assets/blog_images/${blog.featured_image}`}
            alt={blog.title}
            width={2700}
            height={1050}
          />
        </div>

        <div className="blog-single-wrap">
          <div className="blog-single-content">
            {/* META */}
            <div className="meta wow fadeInUp">
              <div className="meta-item">
                <i className="flaticon-calendar" />
                <p>{blog.created_at}</p>
              </div>

              {/* <div className="meta-item">
                <i className="flaticon-message" />
                <p>14</p>
              </div> */}

              <a href="#" className="meta-item">
                <i className="flaticon-user-1" />
                <p>Admin</p>
              </a>
            </div>

            {/* TITLE */}
            <h2 className="font-cardo fw-7 wow fadeInUp">
              {blog.title}
            </h2>

            {/* CONTENT */}
            <div
              className="old-blog-style wow fadeInUp"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            ></div>
          </div>

          {/* SHARE */}
          <div className="bottom flex items-center justify-between gap-20 flex-wrap">
            <div className="share flex items-center gap-20p">
              <h6 className="fw-5">Share this post</h6>

              <ul className="tf-social-icon flex items-center gap-10">
                <li><a href="https://www.facebook.com/Linguapol.in?mibextid=LQQJ4d"><i className="flaticon-facebook-1" /></a></li>
                {/* <li><a href="#"><i className="icon-twitter" /></a></li> */}
                <li><a href="https://www.instagram.com/linguapol_in?igsh=MzRlODBiNWFlZA%3D%3D"><i className="flaticon-instagram" /></a></li>
                <li><a href="https://www.youtube.com/@linguapol"><i className="flaticon-linkedin-1" /></a></li>
              </ul>
            </div>

          </div>

          

        </div>
      </div>
    </section>
  );
}