import React from "react";
import { Link } from "react-router-dom";

const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");

export default function InstituteCourses({ courses = [] }) {

  if (!Array.isArray(courses)) {
    return <p>No courses found</p>;
  }

  if (courses.length === 0) {
    return <p>No courses available</p>;
  }

  return (
    <div className="grid-list-items-3">

  {courses.map((c) => (

    <div key={c.id} className="course-item hover-img">

      {/* Image */}
      <div className="image">
        <div
          style={{
            width: "100%",
            aspectRatio: "1 / 1",   // 🔥 square box (responsive)
            overflow: "hidden",
            borderRadius: "8px"
          }}
        >
          <img
            src={`https://admin.languagewala.in/uploads/courses/${c.image}`}
            alt={c.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",   // 🔥 fit + crop
              display: "block"
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="content">

        <h6 className="title">
          <Link to={`/course/${slugify(c.title)}-${c.id}`}>
            {c.title}
          </Link>
        </h6>

        <p className="author">
          By {c.institute_name}
        </p>

        <div className="price">
          ₹{c.price}
        </div>

      </div>

    </div>

  ))}

</div>
  );
}
