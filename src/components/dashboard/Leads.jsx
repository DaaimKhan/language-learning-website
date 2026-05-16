import React, { useEffect, useState } from "react";

export default function InstructorLeads() {

  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const user_id = localStorage.getItem("user_id");


    if (!user_id) {
      setLoading(false);
      return;
    }

    fetch(`https://languagewala.in/get-my-leads.php?user_id=${user_id}`)
      .then(res => res.json())
      .then(data => {

        if (data.status === true) {
          setLeads(data.leads);
        }

        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch Error:", err);
        setLoading(false);
      });

  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="col-xl-9 col-lg-12">
      <div className="section-my-courses-right section-right">
        <div className="row">
          <div style={{ padding: "10px" }}>

            <h2 style={{ marginBottom: "10px" }}>Leads</h2>

            {leads.length === 0 && <p>No leads found</p>}

            {leads.length > 0 && (

              <table
              width="100%"
              border="1"
              cellPadding="5"
              style={{
                borderCollapse: "collapse",
                tableLayout: "fixed", // 👈 MAIN FIX
                width: "100%"
              }}
            >
              <thead style={{ background: "#eee" }}>
                <tr>
                  <th style={{ width: "15%" }}>Name</th>
                  <th style={{ width: "20%" }}>Email</th>
                  <th style={{ width: "15%" }}>Phone</th>
                  <th style={{ width: "20%" }}>Course</th>
                  <th style={{ width: "15%" }}>Source</th>
                  <th style={{ width: "15%" }}>Date</th>
                </tr>
              </thead>

              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id}>
                    <td style={{ wordBreak: "break-word" }}>{lead.name}</td>

                    <td style={{ wordBreak: "break-word" }}>
                      {lead.email}
                    </td>

                    <td style={{ wordBreak: "break-word" }}>
                      {lead.phone}
                    </td>

                    <td style={{ wordBreak: "break-word" }}>
                      {lead.course}
                    </td>

                    <td style={{ wordBreak: "break-word" }}>
                      {lead.source}
                    </td>

                    <td style={{ wordBreak: "break-word" }}>
                      {new Date(lead.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}