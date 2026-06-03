function PageNotFound() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column"
      }}
    >
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>We could not find what you were looking for.</p>
    </div>
  );
}

export default PageNotFound;