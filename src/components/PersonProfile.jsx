import React, { useContext } from "react";
import { Card, Button, Form } from "react-bootstrap";
import RatingBar from "./RatingBar";
import AppContext from "../data/AppContext";

function PersonProfile({ name, id, rating, check }) {
  const { dispatch } = useContext(AppContext);

  const handleEdit = () => {
    console.log(`Edit user ${id}`);
  };

  const handleCheck = () => {
    dispatch({ type: "check", id });
  };

  const handleDelete = () => {
    dispatch({ type: "delete", id });
  };

  const handleRate = () => {
    dispatch({ type: "rate", id });
  };

  return (
    <Card style={{ width: "18rem" }} className="border mb-3 p-3 ms-3">
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Form.Check
          type="checkbox"
          label="Zaznacz"
          checked={check || false}
          onChange={handleCheck}
          className="mb-2"
        />
        <RatingBar rate={rating || 0} />
        <div className="d-flex flex-column gap-2 mt-3">
          <Button variant="warning" onClick={handleEdit}>
            Edit
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
          <Button variant="success" onClick={handleRate}>
            Rate ({rating || 0})
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default PersonProfile;
