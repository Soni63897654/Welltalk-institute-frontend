import React from "react";

function VideoGalleryPage() {
  return (
    <div className="container py-5">
      <h1 className="text-center fw-bold mb-5">
        Live Class <span className="text-danger">Clips</span>
      </h1>

      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="ratio ratio-16x9">
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Video 1"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="ratio ratio-16x9">
            <iframe
              src="https://www.youtube.com/embed/ysz5S6PUM-U"
              title="Video 2"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoGalleryPage;