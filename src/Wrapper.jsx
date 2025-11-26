function Wrapper({ children }) {
  return (
    <div
      style={{
        color: "green",
        border: "5px solid black",
        margin: "10px",
        padding: "10px",
        width: "30%",
        textAlign: "center",
        backgroundColor: "lightgrey",
      }}
    >
      {children}
    </div>
  );
}
export default Wrapper;
