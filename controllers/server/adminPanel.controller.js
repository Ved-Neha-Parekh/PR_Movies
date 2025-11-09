import { Movie } from "../../models/movieModel.js";
import fs from "fs";
import path from "path";

const dashboard = (req, res) => {
  return res.render("./server/index");
};

const addMoviePage = (req, res) => {
  return res.render("./server/pages/addMovie");
};

const addMovie = async (req, res) => {
  try {
    req.body.image = req.file.filename;
    let data = await Movie.create(req.body);
    // console.log(data);
    // console.log(req.body);
    return res.redirect(req.get("Referrer") || "/");
  } catch (error) {
    console.log(error.message);
    return res.redirect(req.get("Referrer") || "/");
  }
};

const viewMoviesPage = async (req, res) => {
  try {
    let allMovies = await Movie.find({});
    // console.log(data);
    return res.render("./server/pages/viewMovies", {
      movies: allMovies,
    });
  } catch (error) {
    console.log(error.message);
    res.redirect("/admin");
  }
};

const deleteMovie = async (req, res) => {
  try {
    const movieId = req.params.id;

    const movieToDelete = await Movie.findById(movieId);

    if (!movieToDelete) {
      return res.status(404).send("Movie not found");
    }

    const imgPath = path.join(process.cwd(), "uploads", movieToDelete.image);

    if (fs.existsSync(imgPath)) {
      fs.unlinkSync(imgPath);
      console.log(`Img deleted: ${imgPath}`);
    } else {
      console.log(`Img path not found: ${imgPath}`);
    }

    await Movie.findByIdAndDelete(movieId);
    console.log(`Movie with ID ${movieId} deleted successfully.`);
    return res.redirect("/admin/view-movies");
  } catch (error) {
    console.log("Error deleting movie:", error.message);
    return res.status(500).send("Error deleting movie.");
  }
};

const editMoviePage = async (req, res) => {
  try {
    const movieId = req.params.id;
    const movie = await Movie.findById(movieId);

    if (!movie) {
      return res.redirect("/admin/view-movies");
    }

    return res.render("./server/pages/editMoviePage", {
      movie: movie,
    });
  } catch (error) {
    console.log(error.message);
    return res.redirect(req.get("Referrer") || "/");
  }
};

const updateMovie = async (req, res) => {
  try {
    const movieId = req.params.id;
    const updatedData = req.body;

    if (req.file) {
      const oldMovie = await Movie.findById(movieId);
      if (oldMovie.image) {
        const oldMovieImgPath = path.join(
          process.cwd(),
          "uploads",
          oldMovie.image
        );
        if (fs.existsSync(oldMovieImgPath)) {
          fs.unlinkSync(oldMovieImgPath);
        }
      }
      updatedData.image = req.file.filename;
    }

    await Movie.findByIdAndUpdate(movieId, updatedData);
    return res.redirect("/admin/view-movies");
  } catch (error) {
    console.log(error.message);
    return res.redirect("/admin/view-movies");
  }
};

export {
  dashboard,
  addMoviePage,
  addMovie,
  viewMoviesPage,
  deleteMovie,
  editMoviePage,
  updateMovie,
};
