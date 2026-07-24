import React from "react";

function TrainersPage() {
  const trainers = [
    {
      name: "John Smith",
      specialization: "Spoken English"
    },
    {
      name: "Sarah Johnson",
      specialization: "IELTS Trainer"
    },
    {
      name: "David Miller",
      specialization: "Public Speaking Coach"
    }
  ];

  return (
    <div className="container py-5">
      <h1 className="text-center fw-bold mb-5">
        Expert <span className="text-danger">Trainers</span>
      </h1>

      <div className="row">
        {trainers.map((trainer, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card shadow border-0 text-center">
              <div className="card-body">
                <i className="fa-solid fa-user-tie fs-1 text-danger mb-3"></i>
                <h5>{trainer.name}</h5>
                <p>{trainer.specialization}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TrainersPage;