import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:8080/api/applications";

function App() {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [applicationDate, setApplicationDate] = useState("");

  const [applications, setApplications] = useState([]);

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await axios.get(API_URL);
      setApplications(response.data);
    } catch (error) {
      console.error(error);
      alert("Cannot connect to backend");
    }
  };

  const clearForm = () => {
    setCompany("");
    setRole("");
    setStatus("Applied");
    setApplicationDate("");
    setEditingId(null);
  };

  const saveApplication = async () => {
    if (!company.trim() || !role.trim() || !applicationDate) {
      alert("Please fill all fields");
      return;
    }

    const application = {
      company,
      role,
      status,
      applicationDate,
    };

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, application);
      } else {
        await axios.post(API_URL, application);
      }

      clearForm();
      fetchApplications();
    } catch (error) {
      console.error(error);
      alert("Error saving application");
    }
  };

  const editApplication = (application) => {
    setCompany(application.company);
    setRole(application.role);
    setStatus(application.status);
    setApplicationDate(application.applicationDate || "");
    setEditingId(application.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const deleteApplication = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchApplications();
    } catch (error) {
      console.error(error);
      alert("Error deleting application");
    }
  };

  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      application.company
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      application.role
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" ||
      application.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const interviewCount = applications.filter(
    (application) => application.status === "Interview"
  ).length;

  const selectedCount = applications.filter(
    (application) => application.status === "Selected"
  ).length;

  const rejectedCount = applications.filter(
    (application) => application.status === "Rejected"
  ).length;

  return (
    <div className="container">
      <header>
        <h1>Job Application Tracker</h1>

        <p>
          Organize, manage and track your career opportunities
        </p>
      </header>

      <div className="stats">
        <div className="stat-card">
          <h2>{applications.length}</h2>
          <p>Total Applications</p>
        </div>

        <div className="stat-card">
          <h2>{interviewCount}</h2>
          <p>Interviews</p>
        </div>

        <div className="stat-card">
          <h2>{selectedCount}</h2>
          <p>Selected</p>
        </div>

        <div className="stat-card">
          <h2>{rejectedCount}</h2>
          <p>Rejected</p>
        </div>
      </div>

      <section className="form-section">
        <h2>
          {editingId
            ? "Edit Application"
            : "Add New Application"}
        </h2>

        <div className="form-grid">
          <input
            type="text"
            placeholder="Company Name"
            value={company}
            onChange={(event) =>
              setCompany(event.target.value)
            }
          />

          <input
            type="text"
            placeholder="Job Role"
            value={role}
            onChange={(event) =>
              setRole(event.target.value)
            }
          />

          <select
            value={status}
            onChange={(event) =>
              setStatus(event.target.value)
            }
          >
            <option>Applied</option>
            <option>Interview</option>
            <option>Selected</option>
            <option>Rejected</option>
          </select>

          <input
            type="date"
            value={applicationDate}
            onChange={(event) =>
              setApplicationDate(event.target.value)
            }
          />
        </div>

        <div className="form-buttons">
          <button
            className="primary-button"
            onClick={saveApplication}
          >
            {editingId
              ? "Update Application"
              : "Add Application"}
          </button>

          {editingId && (
            <button
              className="cancel-button"
              onClick={clearForm}
            >
              Cancel
            </button>
          )}
        </div>
      </section>

      <section className="applications-section">
        <div className="section-heading">
          <h2>My Applications</h2>

          <span>
            Showing {filteredApplications.length} applications
          </span>
        </div>

        <div className="search-filter">
          <input
            type="text"
            placeholder="Search company or job role..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

          <select
            value={filterStatus}
            onChange={(event) =>
              setFilterStatus(event.target.value)
            }
          >
            <option>All</option>
            <option>Applied</option>
            <option>Interview</option>
            <option>Selected</option>
            <option>Rejected</option>
          </select>
        </div>

        {filteredApplications.length === 0 ? (
          <div className="empty-message">
            No applications found.
          </div>
        ) : (
          filteredApplications.map((application) => (
            <div
              className="application-card"
              key={application.id}
            >
              <div className="application-info">
                <h3>{application.company}</h3>

                <p className="role">
                  {application.role}
                </p>

                <div className="application-details">
                  <span
                    className={`status ${application.status.toLowerCase()}`}
                  >
                    {application.status}
                  </span>

                  <span className="date">
                    {application.applicationDate ||
                      "No date"}
                  </span>
                </div>
              </div>

              <div className="action-buttons">
                <button
                  className="edit-button"
                  onClick={() =>
                    editApplication(application)
                  }
                >
                  Edit
                </button>

                <button
                  className="delete-button"
                  onClick={() =>
                    deleteApplication(application.id)
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default App;