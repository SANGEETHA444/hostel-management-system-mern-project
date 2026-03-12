
import "./ViewStudentComplaints.css"
import React, { useContext, useEffect } from "react";
import { DataContext } from "../context_api/DataContext";
import { useNavigate, useParams } from "react-router-dom";

const ViewStudentComplaints = () => {
    const nav=useNavigate();
  const { rollNo } = useParams(); 

  const { complaints, show, fetchComplaints } = useContext(DataContext);

  useEffect(() => {
    if (rollNo) {
      fetchComplaints(rollNo);
    }
  }, [rollNo]);

  const handleBack=()=>{
    nav("/students/complaints")
  }
  return (
    <div className="view-complaints">
      <h2>Complaints of Student {rollNo}</h2>

   
      {show && complaints.length === 0 && (
        <p>No complaints found</p>
      )}

      
      {show &&
        complaints.map((c) => (
          <div key={c._id} className="complaint-card">
            <p><b>Type:</b> {c.Complaint_Type}</p>
            <p><b>Description:</b> {c.Description}</p>
            <p><b>Status:</b> {c.Status}</p>
          </div>
        ))}
        <footer>
            <button onClick={handleBack}>BACK</button>
        </footer>
    </div>
  );
};

export default ViewStudentComplaints;
