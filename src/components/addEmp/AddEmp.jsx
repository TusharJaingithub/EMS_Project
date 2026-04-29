import { useState } from "react";
import CRUD_OP from "../services/Employee.services";
import { useNavigate, Link } from "react-router-dom";

const { addEmployee } = CRUD_OP;

export default function AddEmp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [dept, setDept] = useState("");
  const [empType, setEmpType] = useState("");
  const [salary, setSalary] = useState("");
  const [message, setMessage] = useState({ error: false, msg: "" });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !phone || !age || !address || !dept || !empType || !salary) {
      setMessage({ error: true, msg: "All fields are mandatory..." });
      return;
    }

    const newEmp = { name, email, phone, age, address, dept, salary, empType };

    try {
      await addEmployee(newEmp);
      setMessage({ error: false, msg: "New Employee added successfully..." });

      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (err) {
      console.log(err);
      setMessage({ error: true, msg: err.message });
    }

    setName("");
    setEmail("");
    setPhone("");
    setAge("");
    setAddress("");
    setDept("");
    setEmpType("");
    setSalary("");
  };

  return (
    <div
      className="container-fluid d-flex justify-content-center align-items-center"
      style={{ minHeight: "calc(100vh - 120px)", background: "#eaf3ff", paddingTop: "10px" }}
    >
      <div className="card shadow-lg border-0 rounded-4 p-4 w-100 my-4" style={{ maxWidth: "900px" }}>
        
        {/* Alert Message */}
        {message?.msg && (
          <div
            className={`alert ${message.error ? "alert-danger" : "alert-success"} d-flex justify-content-between align-items-center`}
            role="alert"
          >
            <span className="fw-semibold">{message.msg}</span>
            <button
              className="btn-close"
              onClick={() => setMessage({ error: false, msg: "" })}
            ></button>
          </div>
        )}

        <h3 className="text-center fw-bold text-primary mb-4">
          Add New Employee
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="row g-3">

            {/* Name */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter employee name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Email */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter employee email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Phone */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Phone</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            {/* Age */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Age</label>
              <input
                type="number"
                className="form-control"
                placeholder="Enter age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>

            {/* Address */}
            <div className="col-12">
              <label className="form-label fw-semibold">Address</label>
              <textarea
                className="form-control"
                rows="2"
                placeholder="Enter employee address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              ></textarea>
            </div>

            {/* Department */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Department</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter department"
                value={dept}
                onChange={(e) => setDept(e.target.value)}
              />
            </div>

            {/* Employee Type */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Employee Type</label>
              <select
                className="form-select"
                value={empType}
                onChange={(e) => setEmpType(e.target.value)}
              >
                <option value="">Select Employee Type</option>
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
                <option value="Intern">Intern</option>
              </select>
            </div>

            {/* Salary */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Salary</label>
              <input
                type="number"
                className="form-control"
                placeholder="Enter salary"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
              />
            </div>

          </div>

          {/* Buttons */}
          <div className="d-flex justify-content-center gap-3 mt-4">
            <button type="submit" className="btn btn-primary px-5 fw-bold">
              Submit
            </button>

            <button
              type="button"
              className="btn btn-outline-secondary px-5 fw-bold"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>

          <p className="text-center mt-4 mb-0">
            Go to <Link to="/" className="fw-bold text-decoration-none">Home</Link>
          </p>
        </form>
      </div>
    </div>
  );
}