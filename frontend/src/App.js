import { useEffect } from "react";

function App() {
  useEffect(() => {
    window.location.replace("/aerosync.html");
  }, []);
  return (
    <div style={{
      background: "#0A0F1E",
      color: "#E8ECF5",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "system-ui, sans-serif",
      letterSpacing: "0.18em",
      fontSize: 12
    }} data-testid="aerosync-loader">
      LOADING AEROSYNC…
    </div>
  );
}

export default App;
