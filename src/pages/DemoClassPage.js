import React from "react";

function DemoClassPage() {
  return (
    <div className="container py-5">
      <div className="card border-0 shadow-lg p-5 text-center">
        <h1 className="fw-bold">
          Book Your <span className="text-danger">Free Demo Class</span>
        </h1>

        <p className="text-muted mt-3">
          Experience our live learning environment before enrolling.
        </p>

        <form className="mt-4">
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Your Name"
          />

          <input
            type="email"
            className="form-control mb-3"
            placeholder="Your Email"
          />

          <input
            type="tel"
            className="form-control mb-3"
            placeholder="Phone Number"
          />

          <button className="btn btn-danger">
            Book Demo Class
          </button>
        </form>
      </div>
    </div>
  );
}

export default DemoClassPage;