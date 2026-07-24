import React from "react";

function SuccessStoriesPage() {
  const stories = [
    {
      name: "Rahul Sharma",
      role: "Software Engineer",
      text: "WellTalk helped me improve my communication skills and crack interviews."
    },
    {
      name: "Priya Verma",
      role: "MBA Student",
      text: "My confidence improved drastically after joining WellTalk."
    },
    {
      name: "Amit Singh",
      role: "Working Professional",
      text: "Public speaking is no longer a fear for me."
    }
  ];

  return (
    <div className="container py-5">
      <h1 className="text-center fw-bold mb-5">
        Success <span className="text-danger">Stories</span>
      </h1>

      <div className="row">
        {stories.map((story, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card shadow border-0 h-100">
              <div className="card-body">
                <h5>{story.name}</h5>
                <small className="text-muted">{story.role}</small>
                <p className="mt-3">{story.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SuccessStoriesPage;