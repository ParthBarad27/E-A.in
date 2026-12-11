'use client';

export default function ErrorPage({ reset }) {
  return (
    <section className="container page-section">
      <div className="empty-panel" role="alert">
        <h1>Something went wrong</h1>
        <p>Please try again. No private application details are shown here.</p>
        <button className="button button-primary" type="button" onClick={() => reset()}>Try again</button>
      </div>
    </section>
  );
}
