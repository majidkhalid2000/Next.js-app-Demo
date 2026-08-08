export default function RootLayout({ children }) {
  return (
    <div
      style={{
        width: "60%",
        marginTop: "100px",
        marginLeft: "100px",
        background: "#1d0ac5",
        fontSize: "20px",
        paddingLeft: "30px",
        color: "white",
        fontWeight: "500",
      }}
    >
      {children}
    </div>
  );
}
