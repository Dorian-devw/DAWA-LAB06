import postRepository from "../repositories/postRepository.js";
import userRepository from "../repositories/userRepository.js";

class PostService {
    async createPost(userId, postData) {
        const user = await userRepository.findById(userId);
        if (!user) throw new Error("Usuario no encontrado");

        const hashtags = this.parseHashtags(postData.hashtags);
        return await postRepository.create({
            ...postData,
            hashtags,
            user: user._id,
        });
    }

    async getPosts() {
        return await postRepository.findAll();
    }

    async getPostById(postId) {
        const post = await postRepository.findById(postId);
        if (!post) throw new Error("Post no encontrado");
        return post;
    }

    async getPostsByUser(userId) {
        return await postRepository.findByUser(userId);
    }

    async updatePost(postId, postData) {
        const payload = {
            ...postData,
            hashtags: this.parseHashtags(postData.hashtags),
            updatedAt: new Date(),
        };
        const updated = await postRepository.update(postId, payload);
        if (!updated) throw new Error("Post no encontrado");
        return updated;
    }

    async deletePost(postId) {
        const removed = await postRepository.delete(postId);
        if (!removed) throw new Error("Post no encontrado");
        return removed;
    }

    async getUsers() {
        return await userRepository.findAll();
    }

    parseHashtags(hashtags) {
        if (Array.isArray(hashtags)) return hashtags.filter(Boolean);
        if (!hashtags || typeof hashtags !== "string") return [];
        return hashtags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean);
    }
}

export default new PostService();
