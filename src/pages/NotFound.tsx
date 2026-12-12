const NotFound = () => (
  <div className="sec c" style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
    <div>
      <h2>404 – <b>Page not found</b></h2>
      <p className="sub">This destination doesn't exist.</p>
      <a className="btn" href="/">Back home</a>
    </div>
  </div>
);

export default NotFound;
