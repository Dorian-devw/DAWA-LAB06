import postService from "../services/postService.js";

class PostController {
    async getAll(req, res) {
        try {
            const posts = await postService.getPosts();
            res.render("posts/index", { posts, error: null });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async showCreateForm(req, res) {
        try {
            const users = await postService.getUsers();
            res.render("posts/form", {
                post: null,
                users,
                error: null,
                isEdit: false,
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async create(req, res) {
        try {
            const { userId, title, content, hashtags, imageUrl } = req.body;
            await postService.createPost(userId, { title, content, hashtags, imageUrl });
            res.redirect("/posts");
        } catch (error) {
            const users = await postService.getUsers();
            res.status(400).render("posts/form", {
                post: req.body,
                users,
                error: error.message,
                isEdit: false,
            });
        }
    }

    async showEditForm(req, res) {
        try {
            const [post, users] = await Promise.all([
                postService.getPostById(req.params.postId),
                postService.getUsers(),
            ]);
            res.render("posts/form", {
                post,
                users,
                error: null,
                isEdit: true,
            });
        } catch (error) {
            res.status(404).redirect("/posts");
        }
    }

    async update(req, res) {
        try {
            const { title, content, hashtags, imageUrl } = req.body;
            await postService.updatePost(req.params.postId, {
                title,
                content,
                hashtags,
                imageUrl,
            });
            res.redirect("/posts");
        } catch (error) {
            const users = await postService.getUsers();
            res.status(400).render("posts/form", {
                post: { ...req.body, _id: req.params.postId },
                users,
                error: error.message,
                isEdit: true,
            });
        }
    }

    async delete(req, res) {
        try {
            await postService.deletePost(req.params.postId);
            res.redirect("/posts");
        } catch (error) {
            res.status(400).redirect("/posts");
        }
    }
}

export default new PostController();
