import { useContext, useEffect, useState } from "react";
import { DataContext } from "../context_api/DataContext";
import { useNavigate, useParams } from "react-router-dom";
import "./ViewComplaints.css";

const ViewComplaints = () => {
  const { complaints, fetchComplaintsByBlock } = useContext(DataContext);
  const navigate = useNavigate();
  const { block: paramBlock } = useParams(); 
  const [block, setBlock] = useState(paramBlock || "");

  
const handleLogout = () => {
    
    localStorage.removeItem("token"); 
    

    navigate("/"); 
  };

  useEffect(() => {
    if (block) fetchComplaintsByBlock(block);
  }, [block]);

  

  return (
    <div className="view-complaints">
      <h2 id="heading">Students Complaints</h2>

      
      <div className="filter">
        <label id="b1">Select Block :</label>
        <select value={block} onChange={(e) => setBlock(e.target.value)} id="select">
          <option value="">-- Select Block --</option>
          <option value="A">Block A</option>
          <option value="B">Block B</option>
          <option value="C">Block C</option>
          <option value="D">Block D</option>
        </select>
      </div>

    
      <div className="container">
        {complaints.length === 0 ? (
          <p id="para">No Complaints Found</p>
        ) : (
          complaints.map((c) => (
            <div className="one" key={c._id}>
              <p><b>Name:</b> {c.Name}</p>
              <p><b>Block:</b> {c.Block}</p>
              <p><b>Type:</b> {c.Complaint_Type}</p>
              <p><b>Status:</b> {c.Status}</p>

              <button
                className="btn"
                onClick={() => navigate(`/warden/complaint/${c._id}`)}
              >
                View Complaint
              </button>
          
            </div>
          ))
        )}
              <footer className="footer">
        <button onClick={handleLogout}>LOGOUT</button>
      </footer>
      </div>
    </div>
  );
};

export default ViewComplaints;
