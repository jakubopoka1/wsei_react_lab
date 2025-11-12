import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import AppContext from "../data/AppContext";
import { Container, Form, Button } from "react-bootstrap";

function EditForm() {
  const { id } = useParams();
  const { items = [], dispatch } = useContext(AppContext);
  const navigate = useNavigate();

  const person = items.find((p) => p.id === Number(id));

  if (!person) {
    return (
      <Container className="mt-4">
        <h2 className="text-danger">Nie znaleziono osoby o ID {id}</h2>
      </Container>
    );
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: person,
  });

  const onSubmit = (data) => {
    dispatch({ type: "edit", payload: { ...data, id: Number(id) } });
    navigate("/lab04");
  };

  return (
    <Container className="mt-4">
      <h2>Edytuj osobę</h2>

      <Form onSubmit={handleSubmit(onSubmit)}>
        <Form.Control type="hidden" value={id} {...register("id")} />

        <Form.Group className="mb-3">
          <Form.Label>Imię i nazwisko</Form.Label>
          <Form.Control
            {...register("name", { required: true, minLength: 2 })}
            isInvalid={errors.name}
          />
          {errors.name && (
            <Form.Text className="text-danger">Imię jest wymagane.</Form.Text>
          )}
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            {...register("email", { required: true })}
            isInvalid={errors.email}
          />
          {errors.email && (
            <Form.Text className="text-danger">Email jest wymagany.</Form.Text>
          )}
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Telefon</Form.Label>
          <Form.Control
            {...register("phone", { required: true })}
            isInvalid={errors.phone}
          />
          {errors.phone && (
            <Form.Text className="text-danger">
              Telefon jest wymagany.
            </Form.Text>
          )}
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Data urodzin</Form.Label>
          <Form.Control
            type="date"
            {...register("birthDate", { required: true })}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Photo URL</Form.Label>
          <Form.Control {...register("photo")} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Strona użytkownika</Form.Label>
          <Form.Control {...register("url")} />
        </Form.Group>

        <Button type="submit" variant="success">
          Zapisz zmiany
        </Button>
      </Form>
    </Container>
  );
}

export default EditForm;
