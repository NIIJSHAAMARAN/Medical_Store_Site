import React from "react";
import Navbar from "./components/Navbar";
function Home() {
  return (
    <div>
      <Navbar />

      <div className="container text-center mt-4">
        <h1 className="fw-bold text-primary">
          Medical Store Management Site
        </h1>
        <p className="text-muted">Manage medicines, stock and sales easily</p>
      </div>

      <div className="container mt-4">
        <div id="medicalCarousel" className="carousel slide" data-bs-ride="carousel">
          
          <div className="carousel-inner rounded shadow">

            <div className="carousel-item active">
              <img
                src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae"
                className="d-block w-100"
                style={{height:"420px", objectFit:"cover"}}
                alt="pharmacy"
              />
            </div>

            <div className="carousel-item">
              <img
                src="https://images.unsplash.com/photo-1588776814546-ec7e7c7b0d8b"
                className="d-block w-100"
                style={{height:"420px", objectFit:"cover"}}
                alt="medicine"
              />
            </div>

            <div className="carousel-item">
              <img
                src="https://images.unsplash.com/photo-1585435557343-3b092031a831"
                className="d-block w-100"
                style={{height:"420px", objectFit:"cover"}}
                alt="medical store"
              />
            </div>

          </div>

          <button className="carousel-control-prev" type="button" data-bs-target="#medicalCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
          </button>

          <button className="carousel-control-next" type="button" data-bs-target="#medicalCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
          </button>

        </div>
      </div>
    </div>
  );
}

export default Home;

