import React from 'react';

const Main = () => {
  return (
    <main>
      <section className="hero-banner d-flex align-items-center justify-content-center text-center text-white">
        <div className="container">
          <h1 className="display-4 fw-bold">Unlocking the Future of Technology</h1>
          <p className="lead">Dive deep into the latest trends, innovations, and insights.</p>
          <button className="btn btn-primary btn-lg mt-3" id="exploreArticlesBtn">Explore Articles</button>
        </div>
      </section>

      <section className="container my-5" id="articlesSection">
        <h2 className="text-center mb-4">Latest Articles</h2>
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4" id="articlesContainer">
          {/* Articles will be dynamically injected here */}
        </div>
      </section>
    </main>
  );
};

export default Main;