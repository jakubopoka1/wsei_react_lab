import React from "react";
import MyContainer from "../components/MyContainer";
import PersonProfile from "../components/PersonProfile";

function Lab3Page({ data }) {
  return (
    <div className="p-4">
      <h2 className="mb-4">Laboratorium 3 – Lista osób</h2>
      <MyContainer element={PersonProfile} data={data} />
    </div>
  );
}

export default Lab3Page;
