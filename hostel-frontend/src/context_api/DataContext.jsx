import React, { createContext, useState } from "react";
import {
  getStudentComplaints,
  addComplaints,
  getComplaintsByWarden,
  updateComplaintStatusWarden
} from "../api/Hostelapi";

 export const DataContext = createContext();

const DataContextProvider = ({ children }) => {
  const [show,setShow]=useState(false);
  const [complaints, setComplaints] = useState([]);
  const [rollNo, setRollNumber] = useState("");
  const [block, setBlock] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [Name, setName] = useState("");
  const [CmpType, setCmpType] = useState("");
  const [Description, setDescription] = useState("");
  const [PhoneNumber, setPhoneNumber] = useState("");
  

 



 
  const handleAddComplaint = async (e) => {
  e.preventDefault();

  await addComplaints({
    Roll_Number: rollNo,
    Block: block,
    Room_Number: roomNumber,
    Name,
    Complaint_Type: CmpType,
    Description,
    Phone_Number: PhoneNumber
  });

alert("Complaint Raised Successfully!!")

  setRollNumber("");
  setBlock("");
  setRoomNumber("");
  setName("");
  setCmpType("");
  setDescription("");
  setPhoneNumber("");
};


 
 const fetchComplaintsByBlock = async (block) => {
  if (!block) {
    setComplaints([]);
    return;
  }

  try {
    const res = await getComplaintsByWarden(block);

  
    setComplaints(res.data);
  } catch (err) {
    console.log("Error fetching complaints by block", err);
    setComplaints([]);
  }
};


  const changeComplaintStatus = async (id, newStatus) => {
    try {
      setComplaints((prev) =>
        prev.map((c) =>
          c._id === id ? { ...c, Status: newStatus } : c
        )
      );
      await updateComplaintStatusWarden(id, newStatus);
    } catch (err) {
      console.log("Error updating status", err);
    }
  };

const fetchComplaints = async (rollNo) => {
  if (!rollNo) return;

  try {
    const res = await getStudentComplaints(rollNo);
    setComplaints(res.data);
    setShow(true);
  } catch (err) {
    console.log(err);
  }
};


  return (
    <DataContext.Provider
      value={{
        complaints,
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
        handleAddComplaint,
        fetchComplaintsByBlock,
        changeComplaintStatus,
        fetchComplaints,show,setShow
      
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export default DataContextProvider;




