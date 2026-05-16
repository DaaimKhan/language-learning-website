import React, { useState, useEffect } from "react";

export default function Setttings() {

  const [form, setForm] = useState({
    institute_name: "",
    username: "",
    phone: "",
    bio: "",
    profile_image: ""
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("institute_name", form.institute_name);
    data.append("username", form.username);
    data.append("phone", form.phone);
    data.append("bio", form.bio);

    if (image) {
      data.append("image", image);
    }

    try {
      const res = await fetch(
        "https://languagewala.in/save_profile.php",
        {
          method: "POST",
          body: data,
        }
      );

      const result = await res.json();

      if (result.status === "success") {
        alert("Profile Updated Successfully");
        if (result.image) {
          localStorage.setItem("profile_image", result.image);
        }
      } else {
        alert("Error Saving Profile");
      }

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {

    const fetchProfile = async () => {

      const uname = localStorage.getItem("username");

      if (!uname) {
        const altName = localStorage.getItem("instructor_name");
        if (altName) {
          setForm(prev => ({
            ...prev,
            username: altName
          }));
        }
        return;
      }

      try {
        const res = await fetch(
          `https://languagewala.in/get_profile.php?username=${uname}`
        );

        const result = await res.json();

        if (result.status === "success") {

          setForm({
            institute_name: result.data.first_name || "",
            username: result.data.username || "",
            phone: result.data.phone || "",
            bio: result.data.bio || "",
            profile_image: result.data.profile_image || ""
          });

          localStorage.setItem("username", result.data.username);
          localStorage.setItem("profile_image", result.data.profile_image);
        }

      } catch (err) {
        console.log(err);
      }
    };

    fetchProfile();

  }, []);



  return (
    <div className="col-xl-9 col-lg-12">
      <div className="section-setting-right section-right">
        <div className="box">
          <div className="widget-tabs style-small">
            <ul className="widget-menu-tab overflow-x-auto">
              <li className="item-title active">Profile</li>
              {/* <li className="item-title">Password</li>
              <li className="item-title">Social</li> */}
            </ul>
            <div className="widget-content-tab">
              <div className="widget-content-inner active">
                <form onSubmit={handleSubmit} className="shop-checkout">
                  <div className="row">
                    <div className="profile-wrap">

                      <div className="profile-img">
                        <img
                          src={
                            image
                              ? URL.createObjectURL(image)
                              : form.profile_image
                              ? `https://languagewala.in/uploads/${form.profile_image}?t=${Date.now()}`
                              : "/images/avatar/review-1.png"
                          }
                          alt="Profile"
                          width={101}
                          height={100}
                          style={{ borderRadius: "50%" }}
                        />
                      </div>

                      <div className="profile-info">
                        <h4>Your avatar</h4>
                        <label>PNG or JPG (Max 800px)</label>
                      </div>

                      <div className="profile-btn">

                        {/* REAL FILE INPUT */}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImage}
                          style={{ display: "block" }}   // 👈 IMPORTANT
                        />

                      </div>

                    </div>
                  </div>

                  <div className="cols">
                    <fieldset className="tf-field">
  <input
    className="tf-input style-1"
    type="text"
    name="institute_name"
    value={form.institute_name}
    onChange={handleChange}
    required
  />
  <label className="tf-field-label fs-15">
    Institute Name
  </label>
</fieldset>
<fieldset className="tf-field">
                      <input
                        className="tf-input style-1"
                        id="field1"
                        type="text"
                        name="username"
                        value={form.username}
                        readOnly   // 👈 IMPORTANT
                        tabIndex={2}
                      />
                      <label className="tf-field-label fs-15" htmlFor="field1">
                        Username
                      </label>
                    </fieldset>
                  </div>
                  <div className="cols">
                    
                    <fieldset className="tf-field">
                      <input
                        className="tf-input style-1"
                        id="field2"
                        type="text"
                        placeholder=""
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        tabIndex={2}
                        
                        aria-required="true"
                        required
                      />
                      <label className="tf-field-label fs-15" htmlFor="field2">
                        Phone Number
                      </label>
                    </fieldset>
                  </div>
                  
                  <fieldset className="tf-field">
                    <textarea
                      className="tf-input style-1"
                      name="bio"
                      value={form.bio}
                      onChange={handleChange}
                      rows={4}
                      placeholder=""
                      tabIndex={2}
                      aria-required="true"
                      required
                      
                    />
                    <label
                      className="tf-field-label type-textarea fs-15"
                      htmlFor=""
                    >
                      Description
                    </label>
                  </fieldset>

                  <button type="submit" className="tf-btn">
                    Update Profile <i className="icon-arrow-top-right" />
                  </button>
                </form>
                
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
