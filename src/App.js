import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Container from "react-bootstrap/Container";
import MovieList from "./MovieList";
import Filter from "./Filter";
import AddMovie from "./AddMovie";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Black Panther",
      description:
        "T'Challa revient au Wakanda pour prendre sa place de roi et protéger son peuple.",
      posterURL:
        "https://m.media-amazon.com/images/I/81G+2LJQJeL._AC_SY679_.jpg",
      rating: 8
    },
    {
      title: "Inception",
      description:
        "Un voleur spécialisé dans l'extraction de secrets entre dans les rêves pour accomplir une mission complexe.",
      posterURL:
        "https://m.media-amazon.com/images/I/91Rc8cAmnAL._AC_SY679_.jpg",
      rating: 9
    },
    {
      title: "Interstellar",
      description:
        "Une équipe d'explorateurs voyage à travers un trou de ver pour trouver un nouveau foyer pour l'humanité.",
      posterURL:
        "https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SY679_.jpg",
      rating: 9
    },
    {
      title: "The Batman",
      description:
        "Batman enquête sur une série de crimes qui révèlent la corruption profonde de Gotham City.",
      posterURL:
        "https://m.media-amazon.com/images/I/81w4kHjHq8L._AC_SY679_.jpg",
      rating: 8
    }
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");

  const addMovie = movie => {
    setMovies([...movies, movie]);
  };

  const filteredMovies = movies.filter(movie => {
    const titleMatches = movie.title
      .toLowerCase()
      .includes(titleFilter.toLowerCase());

    const ratingMatches =
      ratingFilter === "" || movie.rating >= Number(ratingFilter);

    return titleMatches && ratingMatches;
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #111827, #1d4ed8)",
        padding: "45px 20px"
      }}
    >
      <Container>
        <header style={{ textAlign: "center", color: "white", marginBottom: "40px" }}>
          <h1 style={{ fontSize: "3rem", fontWeight: "900", marginBottom: "12px" }}>
            Movie App React Hooks
          </h1>

          <p style={{ color: "#dbeafe", fontSize: "1.15rem" }}>
            Ajoutez vos films préférés et filtrez-les par titre ou par note.
          </p>
        </header>

        <AddMovie addMovie={addMovie} />

        <Filter
          titleFilter={titleFilter}
          ratingFilter={ratingFilter}
          setTitleFilter={setTitleFilter}
          setRatingFilter={setRatingFilter}
        />

        <MovieList movies={filteredMovies} />
      </Container>
    </div>
  );
}

export default App;
