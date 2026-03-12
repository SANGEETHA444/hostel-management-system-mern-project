import { useNavigate, useParams } from "react-router-dom";
import { useContext, useState } from "react";
import { DataContext } from "../context_api/DataContext";
import './ComplaintDetails.css';

const ComplaintDetails = () => {
  const nav=useNavigate();
  const { id } = useParams();
  const { complaints, changeComplaintStatus } = useContext(DataContext);
  const Navigate=useNavigate()

  const complaint = complaints.find(c => c._id === id);
  const [selectedStatus, setSelectedStatus] = useState(complaint?.Status || "Pending");

  if (!complaint) {
    return <h3>Complaint not found</h3>;
  }

  const handleSelectChange = (e) => {
    setSelectedStatus(e.target.value);
  };

  const handleUpdateClick = () => {
    changeComplaintStatus(id, selectedStatus);
    alert(`Status updated to "${selectedStatus}"`);
    Navigate("/warden/complaints/:block")
  };

  const handleBack=()=>{
     Navigate("/warden/complaints/:block")
  }

  return (
    <div className="complaint-details">
  <h2>Complaint Details</h2>

  <div className="info-row name-row"><b>Name:</b> <span>{complaint.Name}</span></div>
  <div className="info-row"><b>Roll Number:</b> <span>{complaint.Roll_Number}</span></div>
  <div className="info-row"><b>Block:</b> <span>{complaint.Block}</span></div>
  <div className="info-row"><b>Room No:</b> <span>{complaint.Room_Number}</span></div>
  <div className="info-row"><b>Type:</b> <span>{complaint.Complaint_Type}</span></div>
  <div className="info-row"><b>Description:</b> <span>{complaint.Description}</span></div>
  <div className="info-row"><b>Phone:</b> <span>{complaint.Phone_Number}</span></div>

  <div className="status-section">
    <label><b>Status:</b></label>
    <select value={selectedStatus} onChange={handleSelectChange}>
      <option value="Pending">Pending</option>
      <option value="Viewed">Viewed</option>
      <option value="Resolved">Resolved</option>
    </select>
  </div>

  <button onClick={handleUpdateClick}>Update Status</button>
  <footer>
  <button onClick={handleBack}>BACK</button>
</footer>
</div>


  )
};

export default ComplaintDetails;




