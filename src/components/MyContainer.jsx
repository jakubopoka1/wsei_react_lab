import React, { useContext } from "react";
import { Container, Row, Col } from "react-bootstrap";
import AppContext from "../data/AppContext";

function MyContainer({ element: Element }) {
  const { items, dispatch } = useContext(AppContext);

  return (
    <Container className="mt-4">
      <Row>
        {items.map((item) => (
          <Col key={item.id} xs={12} md={6} lg={4}>
            <Element {...item} dispatch={dispatch} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default MyContainer;
