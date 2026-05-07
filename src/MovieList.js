import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import MovieCard from "./MovieCard";

function MovieList({ movies }) {
  return (
    <Container>
      <Row className="g-4 justify-content-center">
        {movies.length === 0 ? (
          <Col xs={12}>
            <div
              style={{
                textAlign: "center",
                color: "white",
                padding: "40px",
                backgroundColor: "rgba(255, 255, 255, 0.12)",
                borderRadius: "20px"
              }}
            >
              Aucun film ne correspond à votre recherche.
            </div>
          </Col>
        ) : (
          movies.map((movie, index) => (
            <Col
              key={index}
              xs={12}
              sm={10}
              md={6}
              lg={4}
              xl={3}
              className="d-flex justify-content-center"
            >
              <MovieCard {...movie} />
            </Col>
          ))
        )}
      </Row>
    </Container>
  );
}

export default MovieList;
