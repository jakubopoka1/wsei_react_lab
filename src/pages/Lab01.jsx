import React from "react";
import ProfileGrid from "../components/ProfileGrid";
import { people } from "../module-data";

function Lab01() {
  return (
    <>
      <h1 style={{ textAlign: "center" }}>Lista użytkowników</h1>
      <ProfileGrid people={people} columns={5} />
    </>
  );
}

export default Lab01;
