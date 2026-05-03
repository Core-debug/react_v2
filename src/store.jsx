import { createStore, action, thunk, computed } from "easy-peasy";
import api from "./api/posts";
export default createStore({
  posts: [],
  setPosts: action((state, payload) => {
    state.posts = payload;
  }),
  postTitle: "",
  setPostTitle: action((state, payload) => {
    state.postTitle = payload;
  }),
  postBody: "",
  setPostBody: action((state, payload) => {
    state.postBody = payload;
  }),
  editTitle: "",
  setEditTitle: action((state, payload) => {
    state.editTitle = payload;
  }),
  editBody: "",
  setEditBody: action((state, payload) => {
    state.editBody = payload;
  }),
  search: "",
  setSearch: action((state, payload) => {
    state.search = payload;
  }),
  searchResults: [],
  setSearchResults: action((state, payload) => {
    state.searchResults = payload;
  }),
  postCount: computed((state) => state.posts.length),
  getPostById: computed((state) => {
    return (id) => state.posts.find((post) => post.id === String(id));
  }),
  handleDate: computed(() => {
    const options = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "2-digit",
      hour12: true,
    };
    return new Intl.DateTimeFormat(navigator.language, options).format(
      new Date(),
    );
  }),
  savePost: thunk(async (action, newPost, helpers) => {
    console.log(helpers);
    const { posts } = helpers.getState();
    try {
      const { data } = await api.post("/posts", newPost);

      action.setPosts([...posts, data]);
      action.setPostTitle("");
      action.setPostBody("");
    } catch (error) {
      console.log(`Error::${error.message}`);
    }
  }),
  deletePost: thunk(async (action, id, helpers) => {
    const { posts } = helpers.getState();
    try {
      await api.delete(`/posts/${id}`);
      action.setPosts(posts.filter((post) => post.id !== String(id)));
    } catch (error) {
      console.log(`Error::${error.message}`);
    }
  }),
  editPost: thunk(async (action, updatedPost, helpers) => {
    const { posts } = helpers.getState();
    const { id } = updatedPost;
    try {
      const { data } = await api.put(`/posts/${id}`, updatedPost);
      action.setPosts(
        posts.map((post) => (post.id === id ? { ...data } : post)),
      );
      action.setEditTitle("");
      action.setEditBody("");
    } catch (error) {
      console.log(`Error::${error.message}`);
    }
  }),
});
