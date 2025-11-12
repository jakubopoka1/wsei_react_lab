import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import ProfileGrid from "../components/ProfileGrid";
import AppContext from "../data/AppContext";

function Lab04() {
  const navigate = useNavigate();
  const { items } = useContext(AppContext);

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Lab 04</h1>
      <div className="d-flex gap-3 mb-4">
        <button
          className="btn btn-primary"
          onClick={() => navigate("/lab04/add")}
        >
          Dodaj nową osobę
        </button>

        <button
          className="btn btn-warning"
          onClick={() => navigate("/lab04/edit")}
        >
          Edytuj osobę
        </button>
      </div>
      <ProfileGrid people={items} columns={5} />
    </div>
  );
}

export default Lab04;
