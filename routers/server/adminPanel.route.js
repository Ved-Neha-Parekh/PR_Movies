import { Router } from "express";
import { addMovie, addMoviePage, dashboard, deleteMovie, viewMoviesPage, editMoviePage, updateMovie } from "../../controllers/server/adminPanel.controller.js";
import { uploadImg } from "../../middlewares/uploadImg.js";

const adminPanelRouter = Router();

adminPanelRouter.get("/",dashboard);
adminPanelRouter.get("/add-movie",addMoviePage);
adminPanelRouter.post("/add-movie",uploadImg,addMovie);
adminPanelRouter.get("/view-movies",viewMoviesPage);
adminPanelRouter.get("/delete-movie/:id",deleteMovie);
adminPanelRouter.get("/edit-movie/:id",editMoviePage);
adminPanelRouter.post("/edit-movie/:id",uploadImg,updateMovie);
export default adminPanelRouter;