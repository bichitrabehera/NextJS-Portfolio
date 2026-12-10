"use client";
import Snowfall from "react-snowfall";
const Navbar = () => {
  return (
    <div>
      <Snowfall
        snowflakeCount={10}
        wind={[5,5]}
        speed={[5, 5]}
        color="gray"
        style={{
          position: "fixed",
          width: "100vw",
          height: "100vh",
        }}
      />
    </div>
  );
};

export default Navbar;
