import { Movie } from "../../models/movieModel.js";

const homePage = async (req, res) => {
  try {
    const allMovies = await Movie.find({});
    return res.render("./client/index", {
      movies: allMovies,
    });
  } catch (error) {
    console.log(error, message);
    return res.send("Error in fetching movies.");
  }
};
export { homePage };
