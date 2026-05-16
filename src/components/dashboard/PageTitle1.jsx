import React, { useEffect, useState } from "react";

export default function PageTitle1() {

  const [username, setUsername] = useState("Instructor");
  const [approved, setApproved] = useState(false);
  const [profileImg, setProfileImg] = useState("");

  const [stats, setStats] = useState({
    students: 0,
    total_courses: 0,
  });

  // 🔥 SINGLE SOURCE (PROFILE + APPROVAL + IMAGE)
  useEffect(() => {

    const fetchProfile = async () => {
      try {
        const uname = localStorage.getItem("username");
        if (!uname) return;

        const res = await fetch(
          `https://languagewala.in/get_profile.php?username=${uname}`
        );

        const result = await res.json();

        console.log("API FULL RESPONSE:", result);

        if (result.status === "success") {

          const data = result.data;

          console.log("DATA:", result.data);

          // ✅ Username
          setUsername(data.username || "Institute");
          localStorage.setItem("username", data.username);

          // ✅ Profile Image (with cache bust)
          if (data.profile_image) {
            const imgUrl =
              "https://languagewala.in/uploads/" +
              data.profile_image +
              "?t=" +
              Date.now();

            setProfileImg(imgUrl);
            localStorage.setItem("profile_image", data.profile_image);
          }

          // ✅ Approval
          const isActive = data.is_approved == 1;
          console.log("is_approved:", result.data?.is_approved);
          setApproved(isActive);
          localStorage.setItem("isApproved", isActive);
        }

      } catch (err) {
        console.log("Profile Fetch Error:", err);
      }
    };

    fetchProfile();

  }, []);

  // 🔥 STATS API
  useEffect(() => {

    const fetchStats = async () => {
      try {
        const user_id = localStorage.getItem("user_id");
        if (!user_id) return;

        const res = await fetch(
          `https://admin.languagewala.in/backend-php/get_instructor_courses.php?user_id=${user_id}&page=1`
        );

        const data = await res.json();

        if (!data.error) {

          const totalCourses = data.total || 0;

          const totalStudents = (data.courses || []).reduce(
            (sum, course) => sum + Number(course.total_students || 0),
            0
          );

          setStats({
            students: totalStudents,
            total_courses: totalCourses,
          });
        }

      } catch (err) {
        console.log("Stats API Error:", err);
      }
    };

    fetchStats();

  }, []);

  return (
    <div className="page-title style-9">
      <div className="tf-container">
        <div className="row items-center">

          <div className="col-lg-8">
            <div className="content">

              <div className="author-item">
                <div className="author-item-img">
                  <img
                    alt="profile"
                    src={
                      profileImg
                        ? profileImg
                        : "/images/avatar/review-1.png"
                    }
                    width={101}
                    height={100}
                    style={{ borderRadius: "50%" }}
                  />
                </div>
              </div>

              <div className="title">

                <h2 className="font-cardo fw-7">
                  Welcome, {username}
                </h2>

                <ul className="entry-meta mt-4 mb-4">

                  <li>
                    <div className="ratings">
                      <div className="number">4.9</div>
                      <i className="icon-star-1" />
                      <i className="icon-star-1" />
                      <i className="icon-star-1" />
                      <i className="icon-star-1" />
                      <div className="total">315,475 rating</div>
                    </div>
                  </li>

                  <li>
                    <i className="flaticon-user" />
                    {stats.students} Enrolled Students
                  </li>

                  <li>
                    <i className="flaticon-play-1" />
                    {stats.total_courses} Courses
                  </li>

                </ul>

              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="right-content">

              {approved ? (
                <a
                  className="tf-btn style-secondary"
                  // href="https://admin.languagewala.in/admin-panel/index.html"
                  onClick={() => {
                    const userId = localStorage.getItem("user_id");

                    if (!userId) {
                      alert("User not logged in");
                      return;
                    }

                    window.location.href = `https://admin.languagewala.in/backend-php/auto_login.php?user_id=${userId}`;
                  }}
                >
                  Create a New Course <i className="icon-arrow-top-right" />
                </a>
              ) : (
                <button
                  className="tf-btn style-secondary"
                  disabled
                  style={{
                    opacity: 0.5,
                    cursor: "not-allowed",
                  }}
                >
                  Waiting for Approval
                </button>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}