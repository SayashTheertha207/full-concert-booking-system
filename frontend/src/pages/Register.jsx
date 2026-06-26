// Register page
import { useState } from "react";
import axios from "axios";

export default function Register() {

 const [form,setForm]=useState({
   name:"",
   email:"",
   password:""
 });

 const submit=async(e)=>{
   e.preventDefault();

   await axios.post(
     "http://localhost:5000/api/auth/register",
     form
   );

   alert("Registered");
 };

 return (
  <div className="container mt-5">

   <h2>Register</h2>

   <form onSubmit={submit}>

    <input
      className="form-control mb-2"
      placeholder="Name"
      onChange={(e)=>
      setForm({...form,name:e.target.value})}
    />

    <input
      className="form-control mb-2"
      placeholder="Email"
      onChange={(e)=>
      setForm({...form,email:e.target.value})}
    />

    <input
      type="password"
      className="form-control mb-2"
      placeholder="Password"
      onChange={(e)=>
      setForm({...form,password:e.target.value})}
    />

    <button className="btn btn-success">
      Register
    </button>

   </form>

  </div>
 );
}