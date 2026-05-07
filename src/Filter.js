import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function Filter({ titleFilter, ratingFilter, setTitleFilter, setRatingFilter }) {
  return (
    <div
      style={{
        backgroundColor: "rgba(255, 255, 255, 0.12)",
        padding: "25px",
        borderRadius: "22px",
        marginBottom: "35px",
        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)"
      }}
    >
      <Row className="g-3">
        <Col md={8}>
          <Form.Group>
            <Form.Label style={{ color: "white", fontWeight: "700" }}>
              Filtrer par titre
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="Exemple : Black Panther"
              value={titleFilter}
              onChange={event => setTitleFilter(event.target.value)}
            />
          </Form.Group>
        </Col>

        <Col md={4}>
          <Form.Group>
            <Form.Label style={{ color: "white", fontWeight: "700" }}>
              Note minimale
            </Form.Label>
            <Form.Control
              type="number"
              min="0"
              max="10"
              placeholder="Exemple : 8"
              value={ratingFilter}
              onChange={event => setRatingFilter(event.target.value)}
            />
          </Form.Group>
        </Col>
      </Row>
    </div>
  );
}

export default Filter;
