// Admin Dashboard
import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {

  const [stats, setStats] = useState({
    users: 0,
    concerts: 0,
    bookings: 0
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {

      const res = await axios.get(
        "http://localhost:5000/api/admin/dashboard"
      );

      setStats(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container mt-4">

      <h2 className="mb-4">
        Admin Dashboard
      </h2>

      <div className="row">

        <div className="col-md-4">
          <div className="card text-center shadow">
            <div className="card-body">
              <h3>{stats.users}</h3>
              <p>Total Users</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-center shadow">
            <div className="card-body">
              <h3>{stats.concerts}</h3>
              <p>Total Concerts</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-center shadow">
            <div className="card-body">
              <h3>{stats.bookings}</h3>
              <p>Total Bookings</p>
            </div>
          </div>
        </div>

      </div>

      <div className="card mt-4 shadow">
        <div className="card-body">
          <h4>System Overview</h4>

          <table className="table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Count</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Users</td>
                <td>{stats.users}</td>
              </tr>

              <tr>
                <td>Concerts</td>
                <td>{stats.concerts}</td>
              </tr>

              <tr>
                <td>Bookings</td>
                <td>{stats.bookings}</td>
              </tr>
            </tbody>
          </table>

        </div>
      </div>

    </div>
  );
}