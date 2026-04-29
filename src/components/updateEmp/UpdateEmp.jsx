import { useEffect, useState } from "react";
import CRUD_OP from "../services/Employee.services";
import { useNavigate, Link, useLocation } from "react-router-dom";

const { updateEmployee } = CRUD_OP;

export default function UpdateEmp() {
  const location = useLocation();
  const state = location.state;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [dept, setDept] = useState("");
  const [empType, setEmpType] = useState("");
  const [salary, setSalary] = useState("");
  const [message, setMessage] = useState({ error: false, msg: "" });
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const id = state?.id;

  useEffect(() => {
    if (state) {
      setName(state.name || "");
      setEmail(state.email || "");
      setPhone(state.phone || "");
      setAge(state.age || "");
      setAddress(state.address || "");
      setDept(state.dept || "");
      setEmpType(state.empType || "");
      setSalary(state.salary || "");
    }
  }, [state]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!id) {
      setMessage({ error: true, msg: "Invalid Employee ID" });
      return;
    }

    if (!name || !email || !phone || !age || !address || !dept || !empType || !salary) {
      setMessage({ error: true, msg: "All fields are mandatory..." });
      return;
    }

    const updateEmp = {
      name,
      email,
      phone,
      age,
      address,
      dept,
      salary,
      empType,
    };

    try {
      setLoading(true);

      await updateEmployee(id, updateEmp);

      setMessage({
        error: false,
        msg: "Employee updated successfully...",
      });

      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (err) {
      console.log(err);
      setMessage({ error: true, msg: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid d-flex justify-content-center align-items-center main-content">
      <div
        className="card shadow-lg border-0 rounded-4 p-4 w-100 my-4 bg-white"
        style={{ maxWidth: "900px" }}
      >
        {/* Alert */}
        {message.msg && (
          <div
            className={`alert ${
              message.error ? "alert-danger" : "alert-success"
            } d-flex justify-content-between align-items-center`}
          >
            <span className="fw-semibold">{message.msg}</span>
            <button
              className="btn-close"
              onClick={() => setMessage({ error: false, msg: "" })}
            ></button>
          </div>
        )}

        <h3 className="text-center fw-bold text-primary mb-4">
          Update Employee
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="row g-3">

            {/* Name */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Name</label>
              <input
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter employee name"
              />
            </div>

            {/* Email */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter employee email"
              />
            </div>

            {/* Phone */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Phone</label>
              <input
                className="form-control"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter phone number"
              />
            </div>

            {/* Age */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Age</label>
              <input
                type="number"
                className="form-control"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Enter age"
              />
            </div>

            {/* Address */}
            <div className="col-12">
              <label className="form-label fw-semibold">Address</label>
              <textarea
                className="form-control"
                rows="2"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter employee address"
              />
            </div>

            {/* Department */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Department</label>
              <input
                className="form-control"
                value={dept}
                onChange={(e) => setDept(e.target.value)}
                placeholder="Enter department"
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
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="Enter salary"
              />
            </div>

          </div>

          {/* Buttons */}
          <div className="d-flex justify-content-center gap-3 mt-4">
            <button
              type="submit"
              className="btn btn-primary px-5 fw-bold"
              disabled={loading}
            >
              {loading ? "Updating..." : "Submit"}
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
            Go to{" "}
            <Link to="/" className="fw-bold text-decoration-none">
              Home
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}