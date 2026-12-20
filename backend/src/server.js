
const express = require("express");
const cors = require("cors");
const { randomUUID } = require("crypto");

const { getMovies, saveMovies } = require("./utils/movieStorage");

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

// -------------------------------------
// VALIDATION HELPERS
// -------------------------------------

const validStatuses = ["PLANNED", "WATCHING", "WATCHED"];

const allowedFields = [
  "title",
  "releaseYear",
  "genre",
  "duration",
  "director",
  "posterUrl",
  "description",
  "status",
  "rating",
  "review",
  "isFavorite"
];

function isValidObject(value) {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value)
  );
}

function validateMovieFields(movie) {
  if (!isValidObject(movie)) {
    return "Movie data must be a valid object";
  }

  if (
    typeof movie.title !== "string" ||
    !movie.title.trim()
  ) {
    return "Movie title is required";
  }

  if (!validStatuses.includes(movie.status)) {
    return "Invalid movie status";
  }

  if (
    movie.rating !== undefined &&
    movie.rating !== null &&
    movie.rating !== ""
  ) {
    const rating = Number(movie.rating);

    if (!Number.isInteger(rating) || rating < 1 || rating > 10) {
      return "Rating must be a number between 1 and 10";
    }
  }

  if (
    movie.releaseYear !== undefined &&
    movie.releaseYear !== null &&
    movie.releaseYear !== ""
  ) {
    const year = Number(movie.releaseYear);

    if (
      !Number.isInteger(year) ||
      year < 1888 ||
      year > new Date().getFullYear()
    ) {
      return "Invalid release year";
    }
  }

  if (
    movie.duration !== undefined &&
    movie.duration !== null &&
    movie.duration !== ""
  ) {
    const duration = Number(movie.duration);

    if (!Number.isInteger(duration) || duration <= 0) {
      return "Duration must be a positive number";
    }
  }

  if (
    movie.isFavorite !== undefined &&
    typeof movie.isFavorite !== "boolean"
  ) {
    return "isFavorite must be a boolean";
  }

  const stringFields = [
    "genre",
    "director",
    "posterUrl",
    "description",
    "review"
  ];

  for (const field of stringFields) {
    if (
      movie[field] !== undefined &&
      typeof movie[field] !== "string"
    ) {
      return `${field} must be a string`;
    }
  }

  return null;
}

// -------------------------------------
// HOME ROUTE
// -------------------------------------

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Movie Watchlist API is running!"
  });
});

// -------------------------------------
// HEALTH CHECK
// -------------------------------------

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "OK",
    message: "Server is healthy"
  });
});

// -------------------------------------
// GET ALL MOVIES + SEARCH + FILTERS
// -------------------------------------

app.get("/api/movies", async (req, res) => {
  try {
    let movies = await getMovies();

    const { search, genre, year, status, rating } = req.query;

    if (search) {
      movies = movies.filter((movie) =>
        movie.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (genre) {
      movies = movies.filter((movie) =>
        (movie.genre || "").toLowerCase() === genre.toLowerCase()
      );
    }

    if (year) {
      movies = movies.filter(
        (movie) => String(movie.releaseYear) === String(year)
      );
    }

    if (status) {
      movies = movies.filter(
        (movie) => movie.status === status.toUpperCase()
      );
    }

    if (rating !== undefined) {
      movies = movies.filter(
        (movie) => Number(movie.rating) === Number(rating)
      );
    }

    return res.status(200).json({
      success: true,
      count: movies.length,
      data: movies
    });

  } catch (error) {
    console.error("Get movies error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve movies"
    });
  }
});

// -------------------------------------
// GET MOVIE BY ID
// -------------------------------------

app.get("/api/movies/:id", async (req, res) => {
  try {
    const movies = await getMovies();

    const movie = movies.find(
      (item) => item.id === req.params.id
    );

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: movie
    });

  } catch (error) {
    console.error("Get movie error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve movie"
    });
  }
});

// -------------------------------------
// POST - ADD NEW MOVIE
// -------------------------------------

app.post("/api/movies", async (req, res) => {
  try {
    if (!isValidObject(req.body)) {
      return res.status(400).json({
        success: false,
        message: "Request body must be a valid object"
      });
    }

    const {
      title,
      releaseYear,
      genre,
      duration,
      director,
      posterUrl,
      description,
      status,
      rating,
      review,
      isFavorite
    } = req.body;

    const movieStatus = status || "PLANNED";

    const movieData = {
      title,
      releaseYear,
      genre,
      duration,
      director,
      posterUrl,
      description,
      status: movieStatus,
      rating,
      review,
      isFavorite
    };

    const validationError = validateMovieFields(movieData);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError
      });
    }

    const movies = await getMovies();
    const now = new Date().toISOString();

    const newMovie = {
      id: randomUUID(),
      title: title.trim(),

      releaseYear:
        releaseYear !== undefined &&
        releaseYear !== null &&
        releaseYear !== ""
          ? Number(releaseYear)
          : null,

      genre: genre || "",

      duration:
        duration !== undefined &&
        duration !== null &&
        duration !== ""
          ? Number(duration)
          : null,

      director: director || "",
      posterUrl: posterUrl || "",
      description: description || "",
      status: movieStatus,

      rating:
        rating !== undefined &&
        rating !== null &&
        rating !== ""
          ? Number(rating)
          : null,

      review: review || "",
      isFavorite: isFavorite ?? false,
      addedDate: now,
      watchedDate: movieStatus === "WATCHED" ? now : null
    };

    movies.push(newMovie);

    await saveMovies(movies);

    return res.status(201).json({
      success: true,
      message: "Movie added successfully",
      data: newMovie
    });

  } catch (error) {
    console.error("Add movie error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to add movie"
    });
  }
});

// -------------------------------------
// PUT - UPDATE MOVIE
// -------------------------------------

app.put("/api/movies/:id", async (req, res) => {
  try {
    if (!isValidObject(req.body)) {
      return res.status(400).json({
        success: false,
        message: "Request body must be a valid object"
      });
    }

    const movies = await getMovies();

    const movieIndex = movies.findIndex(
      (item) => item.id === req.params.id
    );

    if (movieIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    const updates = req.body;

    for (const field of Object.keys(updates)) {
      if (!allowedFields.includes(field)) {
        return res.status(400).json({
          success: false,
          message: `Invalid field: ${field}`
        });
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No update fields provided"
      });
    }

    const updatedMovie = {
      ...movies[movieIndex],
      ...updates
    };

    const validationError = validateMovieFields(updatedMovie);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError
      });
    }

    updatedMovie.title = updatedMovie.title.trim();

    updatedMovie.releaseYear =
      updatedMovie.releaseYear !== null &&
      updatedMovie.releaseYear !== undefined &&
      updatedMovie.releaseYear !== ""
        ? Number(updatedMovie.releaseYear)
        : null;

    updatedMovie.duration =
      updatedMovie.duration !== null &&
      updatedMovie.duration !== undefined &&
      updatedMovie.duration !== ""
        ? Number(updatedMovie.duration)
        : null;

    updatedMovie.rating =
      updatedMovie.rating !== null &&
      updatedMovie.rating !== undefined &&
      updatedMovie.rating !== ""
        ? Number(updatedMovie.rating)
        : null;

    const previousStatus = movies[movieIndex].status;

    if (
      updatedMovie.status === "WATCHED" &&
      previousStatus !== "WATCHED"
    ) {
      updatedMovie.watchedDate = new Date().toISOString();
    }

    if (updatedMovie.status !== "WATCHED") {
      updatedMovie.watchedDate = null;
    }

    movies[movieIndex] = updatedMovie;

    await saveMovies(movies);

    return res.status(200).json({
      success: true,
      message: "Movie updated successfully",
      data: updatedMovie
    });

  } catch (error) {
    console.error("Update movie error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update movie"
    });
  }
});

// -------------------------------------
// DELETE MOVIE
// -------------------------------------

app.delete("/api/movies/:id", async (req, res) => {
  try {
    const movies = await getMovies();

    const movieIndex = movies.findIndex(
      (item) => item.id === req.params.id
    );

    if (movieIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    const deletedMovie = movies.splice(movieIndex, 1)[0];

    await saveMovies(movies);

    return res.status(200).json({
      success: true,
      message: "Movie deleted successfully",
      data: deletedMovie
    });

  } catch (error) {
    console.error("Delete movie error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete movie"
    });
  }
});

// -------------------------------------
// GET MOVIE STATISTICS
// -------------------------------------

app.get("/api/statistics", async (req, res) => {
  try {
    const movies = await getMovies();

    const watchedMovies = movies.filter(
      (movie) => movie.status === "WATCHED"
    );

    const plannedMovies = movies.filter(
      (movie) => movie.status === "PLANNED"
    );

    const currentlyWatching = movies.filter(
      (movie) => movie.status === "WATCHING"
    );

    const ratedMovies = movies.filter(
      (movie) =>
        movie.rating !== null &&
        movie.rating !== undefined &&
        movie.rating !== ""
    );

    const averageRating = ratedMovies.length > 0
      ? Number(
          (
            ratedMovies.reduce(
              (total, movie) => total + Number(movie.rating),
              0
            ) / ratedMovies.length
          ).toFixed(1)
        )
      : 0;

    const totalWatchTime = watchedMovies.reduce(
      (total, movie) => total + (Number(movie.duration) || 0),
      0
    );

    // GENRE DISTRIBUTION - COUNT EACH GENRE SEPARATELY
    const genreDistribution = {};

    movies.forEach((movie) => {
      const genres = (movie.genre || "")
        .split(",")
        .map((genre) => genre.trim())
        .filter(Boolean);

      const uniqueGenres = [
        ...new Map(
          genres.map((genre) => [genre.toLowerCase(), genre])
        ).values()
      ];

      (uniqueGenres.length ? uniqueGenres : ["Unknown"]).forEach((genre) => {
        const existingGenre = Object.keys(genreDistribution).find(
          (key) => key.toLowerCase() === genre.toLowerCase()
        );

        const genreName = existingGenre || genre;

        genreDistribution[genreName] =
          (genreDistribution[genreName] || 0) + 1;
      });
    });

    return res.status(200).json({
      success: true,
      data: {
        totalMovies: movies.length,
        watchedMovies: watchedMovies.length,
        plannedMovies: plannedMovies.length,
        currentlyWatching: currentlyWatching.length,
        averageRating,
        totalWatchTime,
        genreDistribution
      }
    });

  } catch (error) {
    console.error("Statistics error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve statistics"
    });
  }
});

// -------------------------------------
// INVALID JSON ERROR HANDLER
// -------------------------------------

app.use((error, req, res, next) => {
  if (
    error instanceof SyntaxError &&
    error.status === 400 &&
    "body" in error
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON request body"
    });
  }

  console.error("Unexpected server error:", error);

  return res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

// -------------------------------------
// START SERVER
// -------------------------------------

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
