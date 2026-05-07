import { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function AddMovie({ addMovie }) {
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: ""
  });

  const handleChange = event => {
    const { name, value } = event.target;

    setNewMovie({
      ...newMovie,
      [name]: value
    });
  };

  const handleSubmit = event => {
    event.preventDefault();

    if (
      newMovie.title.trim() === "" ||
      newMovie.description.trim() === "" ||
      newMovie.posterURL.trim() === "" ||
      newMovie.rating === ""
    ) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    addMovie({
      ...newMovie,
      rating: Number(newMovie.rating)
    });

    setNewMovie({
      title: "",
      description: "",
      posterURL: "",
      rating: ""
    });
  };

  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "28px",
        borderRadius: "24px",
        marginBottom: "35px",
        boxShadow: "0 12px 30px rgba(0, 0, 0, 0.18)"
      }}
    >
      <h3 style={{ fontWeight: "800", marginBottom: "20px", color: "#111827" }}>
        Ajouter un nouveau film
      </h3>

      <Form onSubmit={handleSubmit}>
        <Row className="g-3">
          <Col md={6}>
            <Form.Group>
              <Form.Label>Titre</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={newMovie.title}
                onChange={handleChange}
                placeholder="Titre du film"
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group>
              <Form.Label>Note</Form.Label>
              <Form.Control
                type="number"
                name="rating"
                value={newMovie.rating}
                onChange={handleChange}
                placeholder="Note sur 10"
                min="0"
                max="10"
              />
            </Form.Group>
          </Col>

          <Col md={12}>
            <Form.Group>
              <Form.Label>URL de l'affiche</Form.Label>
              <Form.Control
                type="text"
                name="posterURL"
                value={newMovie.posterURL}
                onChange={handleChange}
                placeholder="https://..."
              />
            </Form.Group>
          </Col>

          <Col md={12}>
            <Form.Group>
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={newMovie.description}
                onChange={handleChange}
                placeholder="Petite description du film"
              />
            </Form.Group>
          </Col>

          <Col md={12}>
            <Button type="submit" variant="primary" className="px-4 rounded-pill">
              Ajouter le film
            </Button>
          </Col>
        </Row>
      </Form>
    </div>
  );
}

export default AddMovie;
