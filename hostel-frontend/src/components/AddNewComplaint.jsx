import React, { useContext } from "react";
import { DataContext } from "../context_api/DataContext";
import './AddNewComplaint.css';
import { useNavigate } from "react-router-dom";

const AddNewComplaint = () => {
  const navigate=useNavigate()
  const {
    rollNo,
    setRollNumber,
    block,
    setBlock,
    roomNumber,
    setRoomNumber,
    Name,
    setName,
    CmpType,
    setCmpType,
    Description,
    setDescription,
    PhoneNumber,
    setPhoneNumber,
    handleAddComplaint
  } = useContext(DataContext);

const handleLogout = () => {
  
    localStorage.removeItem("token"); 
    

    navigate("/");
  };


  const handleMyComplaints=()=>{
    console.log("hii")
    navigate(`/students/complaints/${rollNo}`)
  }
  return (
    <div className="addcomplaint">
      <form onSubmit={handleAddComplaint}>

        <input
          type="text"
          placeholder="Roll Number"
          value={rollNo}
          onChange={(e) => setRollNumber(e.target.value)}
        />

        <br />

        <input
          type="text"
          placeholder="Name"
          value={Name}
          onChange={(e) => setName(e.target.value)}
        />

        <br />

        <input
          type="text"
          placeholder="Room Number"
          value={roomNumber}
          onChange={(e) => setRoomNumber(e.target.value)}
        />

        <br />

        <select value={block} onChange={(e) => setBlock(e.target.value)}>
          <option value="">Select Block</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
          <option value="D">D</option>
        </select>

        <br />

        <select value={CmpType} onChange={(e) => setCmpType(e.target.value)}>
          <option value="">Select Complaint</option>
          <option value="Electrical">Electrical</option>
          <option value="Plumbing">Plumbing</option>
          <option value="HouseKeeping">HouseKeeping</option>
          <option value="Carpentry">Carpentry</option>
        </select>

        <br />

        <textarea
          placeholder="Description"
          value={Description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <br />

        <input
          type="text"
          placeholder="Phone Number"
          value={PhoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
        />
        <button type="submit">
          RAISE A COMPLAINT
        </button>

        <button type="button" onClick={handleMyComplaints}> VIEW MY COMPLAINTS</button>


      </form>
      <footer className="footer">
        <button onClick={handleLogout}>LOGOUT</button>
      </footer>
    </div>
  );
};

export default AddNewComplaint;
