import React from 'react'
import NavigationBar from './NavigationBar'

const Home = () => {
  return (
    <div>
      <NavigationBar />

      <div className="container mt-5">
        <div className="row align-items-center">

          <div className="col-md-6">
            <h1 className="text-danger fw-bold">
              Donate Blood, Save Lives ❤️
            </h1>

            <p className="mt-3 fs-5">
              Blood donation is a simple act of kindness that can save lives.
              Join our Blood Donor App to connect donors with people in need.
            </p>

            <button className="btn btn-danger btn-lg mt-3">
              Become a Donor
            </button>
          </div>

          <div className="col-md-6 text-center">
            <img
              src="https://img.freepik.com/free-vector/blood-donation-concept-illustration_114360-2878.jpg"
              alt="Blood Donation"
              className="img-fluid rounded"
            />
          </div>

        </div>

        <hr className="my-5" />

        <div className="row text-center">

          <div className="col-md-4">
            <div className="card shadow p-3">
              <h3 className="text-danger">🩸 Donate</h3>
              <p>
                Register yourself as a blood donor and help save lives.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow p-3">
              <h3 className="text-danger">🔍 Find Donors</h3>
              <p>
                Search for blood donors based on blood group and city.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow p-3">
              <h3 className="text-danger">❤️ Save Lives</h3>
              <p>
                Every blood donation can save up to three lives.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}

export default Home