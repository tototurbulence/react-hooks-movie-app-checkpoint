import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";

function MovieCard({ title, description, posterURL, rating }) {
  return (
    <Card
      style={{
        width: "18rem",
        minHeight: "100%",
        border: "none",
        borderRadius: "22px",
        overflow: "hidden",
        boxShadow: "0 12px 30px rgba(0, 0, 0, 0.18)",
        backgroundColor: "#ffffff"
      }}
    >
      <Card.Img
        variant="top"
        src={posterURL}
        alt={title}
        style={{
          height: "330px",
          objectFit: "cover"
        }}
      />

      <Card.Body style={{ padding: "22px" }}>
        <div className="d-flex justify-content-between align-items-start mb-3">
          <Card.Title
            style={{
              fontSize: "1.25rem",
              fontWeight: "800",
              color: "#111827",
              marginRight: "10px"
            }}
          >
            {title}
          </Card.Title>

          <Badge bg="warning" text="dark" pill>
            ⭐ {rating}
          </Badge>
        </div>

        <Card.Text
          style={{
            color: "#4b5563",
            lineHeight: "1.7",
            fontSize: "0.95rem"
          }}
        >
          {description}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
