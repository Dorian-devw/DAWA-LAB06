import express from "express";
import postController from "../controllers/postController.js";

const router = express.Router();

router.get("/", postController.getAll);
router.get("/new", postController.showCreateForm);
router.post("/", postController.create);
router.get("/:postId/edit", postController.showEditForm);
router.post("/:postId/edit", postController.update);
router.post("/:postId/delete", postController.delete);

export default router;
