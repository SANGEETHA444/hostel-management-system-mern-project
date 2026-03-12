import { Navigate, Route,Routes } from 'react-router-dom'
import './App.css'

import ViewComplaints from './components/Viewcomplaints'
import DataContextProvider from './context_api/DataContext'
import ComplaintDetails from './components/ComplaintDetails'
import AddNewComplaint from './components/AddNewComplaint'
import { useState } from 'react'
import Login from './components/Login'
import Signup from './components/Signup'
import Home from './components/Home'
import Navbar from './components/Navbar'
import ViewStudentComplaints from './components/ViewStudentComplaints'


function App() {
  const [user,setUser]=useState(null);
  return (
    <DataContextProvider>
      
       <Navbar />
      <Routes>
         
        <Route path="/" element={<Home/>}></Route>
  <Route path="/login" element={<Login setUser={setUser} />} />

  <Route
    path="/warden/complaints/:block"
    element={<ViewComplaints />}
  />

  <Route
    path="/warden/complaint/:id"
    element={<ComplaintDetails />}
  />

  <Route
    path="/students/complaints"
    element={<AddNewComplaint />}
  />

  <Route path="/signup" element={<Signup />} />
  <Route path="/students/complaints/:rollNo" element={<ViewStudentComplaints/>}/>

</Routes>

    </DataContextProvider>
  )
}

export default App
