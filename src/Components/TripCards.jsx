import React, { useState, useEffect } from 'react';
import { Row, Col } from 'reactstrap';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';

const TripCards = () => {
  const [modal, setModal] = useState(false);


  // initial for seeing design
  const defaultTrips = [
    {
      id: 1,
      trip: 'Paris Trip',
      date: '2025-06-10',
      endDate: '2025-06-15',
      image: '/images/paris.jpg', 
      activities: 5,
    },
  ];

  const [trips, setTrips] = useState(() => {
    const saved = localStorage.getItem('trips');
    return saved ? JSON.parse(saved) : defaultTrips;
  });

  const [formData, setFormData] = useState({
    trip: '',
    date: '',
    endDate: '',
    image: null,
  });

  const toggle = () => setModal(!modal);

  // Save trips to localStorage whenever trips change
  useEffect(() => {
    localStorage.setItem('trips', JSON.stringify(trips));
  }, [trips]);

  // Handle input change
  function handleChange(e) {
    const { name, value, files } = e.target;
    if (name === 'image' && files.length > 0) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(files[0]);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  }

  // Save new trip
  const handleSave = () => {
    if (!formData.trip || !formData.date || !formData.endDate) {
      alert('Please fill all fields');
      return;
    }

    const newTrip = {
      id: Date.now(),
      ...formData,
      activities: 0,
    };

    setTrips([...trips, newTrip]);
    setFormData({ trip: '', date: '', endDate: '', image: null });
    toggle();
  };

  // Delete trip
  const handleDelete = (id) => {
    const updated = trips.filter((t) => t.id !== id);
    setTrips(updated);
  };

  return (
    <>
      <Row>
        <div className="head d-flex justify-content-between align-items-center">
          <h2>My Trips</h2>
          <button onClick={toggle} className="btn btn-primary">
            + Create New Trip
          </button>
        </div>
      </Row>

      <Row className="mt-4">
        {trips.map((trip) => (
          <Col md="4" key={trip.id}>
            <div className="cards-trip">
              <div className="position-relative">
                {trip.image && (
                  <img
                    src={trip.image}
                    alt={trip.trip}
                    style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                  />
                )}
                <h6 className="date">
                  {trip.date} - {trip.endDate}
                </h6>
              </div>
              <div className="details">
                <p>{trip.trip}</p>
                <span>{trip.activities} Activities Planned</span>
                <div className="buttons-div mt-2">
                  <button>View</button>
                  <button className="orange">Edit</button>
                  <button className="red" onClick={() => handleDelete(trip.id)}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </Col>
        ))}
      </Row>

      {/* Modal */}
      <Modal size="lg" isOpen={modal} toggle={toggle}>
        <ModalHeader toggle={toggle}>Create New Trip</ModalHeader>
        <ModalBody>
          <form>
            <Row className="g-3">
              <Col md="4">
                <div className="form-inp">
                  <label>Trip Name</label>
                  <input
                    name="trip"
                    value={formData.trip}
                    onChange={handleChange}
                    placeholder="Trip Name"
                    type="text"
                    className="form-control"
                  />
                </div>
              </Col>
              <Col md="4">
                <div className="form-inp">
                  <label>Start Date</label>
                  <input
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    type="date"
                    className="form-control"
                  />
                </div>
              </Col>
              <Col md="4">
                <div className="form-inp">
                  <label>End Date</label>
                  <input
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    type="date"
                    className="form-control"
                  />
                </div>
              </Col>
              <Col md="6">
                <div className="form-inp">
                  <label>Image</label>
                  <input
                    name="image"
                    onChange={handleChange}
                    type="file"
                    className="form-control"
                  />
                </div>
              </Col>
            </Row>
          </form>
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={handleSave}>
            Save
          </Button>
          <Button color="secondary" onClick={toggle}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};

export default TripCards;
