import React from "react";

function GalleryPage() {
  const images = [
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952",
    "https://images.unsplash.com/photo-1543269865-cbf427effbad",
    "https://images.unsplash.com/photo-1552664730-d307ca884978",
  ];

  return (
    <div className="container py-5">
      <h1 className="text-center fw-bold mb-4">
        Our <span className="text-danger">Gallery</span>
      </h1>

      <div className="row g-4">
        {images.map((img, index) => (
          <div className="col-md-4" key={index}>
            <img
              src={img}
              alt=""
              className="img-fluid rounded shadow"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default GalleryPage;