// Concert listing
import { useEffect, useState } from "react";
import axios from "axios";

export default function Concerts() {
  const [concerts, setConcerts] = useState([]);

  useEffect(() => {
    fetchConcerts();
  }, []);

  const fetchConcerts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/concerts"
      );

      setConcerts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const bookTicket = (id) => {
    alert(`Booking concert ID: ${id}`);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Available Concerts</h2>

      <div className="row">
        {concerts.map((concert) => (
          <div className="col-md-4 mb-4" key={concert.id}>
            <div className="card shadow">
              <div className="card-body">
                <h5>{concert.title}</h5>

                <p>
                  <strong>Venue:</strong> {concert.venue}
                </p>

                <p>
                  <strong>Date:</strong> {concert.event_date}
                </p>

                <p>
                  <strong>Price:</strong> $
                  {concert.price}
                </p>

                <button
                  className="btn btn-primary"
                  onClick={() =>
                    bookTicket(concert.id)
                  }
                >
                  Book Ticket
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}