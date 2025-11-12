import { Button, Container, Form, FormControl } from "react-bootstrap";
import { useState, useContext } from "react";
import AppContext from "../data/AppContext";
import { useNavigate } from "react-router-dom";

function AddForm() {
  const { dispatch } = useContext(AppContext);
  const [errors, setErrors] = useState([]);
  const [isSending, setSending] = useState(false);
  const navigate = useNavigate();

  const onSubmitFunction = async (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const newPerson = Object.fromEntries(data.entries());

    const localErrors = [];
    if (!newPerson.name || newPerson.name.length < 2)
      localErrors.push("Imię jest wymagane.");
    if (!newPerson.email || !newPerson.email.includes("@"))
      localErrors.push("Email jest niepoprawny.");
    if (!newPerson.phone || newPerson.phone.length < 6)
      localErrors.push("Telefon jest wymagany.");

    if (localErrors.length > 0) {
      setErrors(localErrors);
      return;
    }

    setSending(true);
    await new Promise((r) => setTimeout(r, 500));

    dispatch({
      type: "add",
      payload: {
        ...newPerson,
        id: Date.now(),
        rating: 0,
        check: false,
      },
    });

    setSending(false);
    e.target.reset();
    setErrors([]);

    navigate("/lab04");
  };

  return (
    <Container className="mt-4">
      <h2>Dodaj nową osobę</h2>

      <div className="text-danger">
        {errors.map((e, i) => (
          <p key={i}>{e}</p>
        ))}
      </div>

      <Form onSubmit={onSubmitFunction}>
        <Form.Group className="mb-3">
          <Form.Label>Imię i nazwisko</Form.Label>
          <FormControl name="name" required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <FormControl name="email" type="email" required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Telefon</Form.Label>
          <FormControl name="phone" required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Data urodzin</Form.Label>
          <FormControl name="birthDate" type="date" required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Photo URL</Form.Label>
          <FormControl name="photo" />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Strona użytkownika</Form.Label>
          <FormControl name="url" />
        </Form.Group>

        <Button type="submit" disabled={isSending}>
          Dodaj
        </Button>
      </Form>
    </Container>
  );
}

export default AddForm;
