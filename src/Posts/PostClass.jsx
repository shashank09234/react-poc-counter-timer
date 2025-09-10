import React, { Component } from "react";
import { ThemeContext } from "../Context/ThemeProvider";

class PostsModule extends Component {
  static contextType = ThemeContext; //Access theme context directly

  constructor(props) {
    super(props);
    this.state = {
      posts: [],
      loading: false,
      error: null,
      search: "",
      page: 1,
      POSTS_PER_PAGE: 5,
    };
  }

  componentDidMount() {
    this.fetchPosts();
  }

  fetchPosts = () => {
    this.setState({ loading: true, error: null });
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch posts!");
        return res.json();
      })
      .then((data) => this.setState({ posts: data, loading: false }))
      .catch((err) => this.setState({ error: err.message, loading: false }));
  };

  handleSearch = (e) => {
    this.setState({ search: e.target.value, page: 1 });
  };

  render() {
    const { posts, loading, error, search, page, POSTS_PER_PAGE } = this.state;
    const { theme } = this.context; // ✅ Consume theme here

    // Filtered posts
    const filteredPosts = posts.filter((post) =>
      post.title.toLowerCase().includes(search.toLowerCase())
    );

    // Pagination
    const startIndex = (page - 1) * POSTS_PER_PAGE;
    const paginatedPosts = filteredPosts.slice(
      startIndex,
      startIndex + POSTS_PER_PAGE
    );

    return (
      <div
        style={{
          padding: "20px",
          maxWidth: "700px",
          margin: "auto",
          background: theme === "dark" ? "#333" : "#eee",
          color: theme === "dark" ? "#fff" : "#000",
          borderRadius: "8px",
        }}
      >
        <h2>Posts Module</h2>

        {/* Search */}
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={this.handleSearch}
          style={{
            padding: "8px",
            width: "100%",
            marginBottom: "10px",
            background: theme === "dark" ? "#555" : "#fff",
            color: theme === "dark" ? "#fff" : "#000",
            border: "1px solid #ccc",
          }}
        />

        {/* Refresh */}
        <button
          onClick={this.fetchPosts}
          style={{
            marginBottom: "10px",
            padding: "6px 12px",
            cursor: "pointer",
            background: theme === "dark" ? "#444" : "#ddd",
            color: theme === "dark" ? "#fff" : "#000",
            border: "none",
            borderRadius: "4px",
          }}
        >
          Refresh
        </button>

        {/* Loading / Error / Empty */}
        {loading && <p>Loading posts...</p>}
        {error && <p style={{ color: "red" }}>Error: {error}</p>}
        {!loading && !error && paginatedPosts.length === 0 && (
          <p>No posts found.</p>
        )}

        {/* Posts */}
        {!loading &&
          !error &&
          paginatedPosts.map((post) => (
            <div
              key={post.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "8px",
                borderRadius: "6px",
                background: theme === "dark" ? "#444" : "#fff",
                color: theme === "dark" ? "#fff" : "#000",
              }}
            >
              <h4>
                {post.id}. {post.title}
              </h4>
              <p>{post.body}</p>
            </div>
          ))}

        {/* Pagination */}
        {!loading && !error && filteredPosts.length > 0 && (
          <div style={{ marginTop: "10px" }}>
            <button
              disabled={page === 1}
              onClick={() => this.setState({ page: page - 1 })}
              style={{
                marginRight: "10px",
                padding: "6px 12px",
                background: theme === "dark" ? "#444" : "#ddd",
                color: theme === "dark" ? "#fff" : "#000",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Prev
            </button>
            <span>
              Page {page} of {Math.ceil(filteredPosts.length / POSTS_PER_PAGE)}
            </span>
            <button
              disabled={page === Math.ceil(filteredPosts.length / POSTS_PER_PAGE)}
              onClick={() => this.setState({ page: page + 1 })}
              style={{
                marginLeft: "10px",
                padding: "6px 12px",
                background: theme === "dark" ? "#444" : "#ddd",
                color: theme === "dark" ? "#fff" : "#000",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Next
            </button>
          </div>
        )}
      </div>
    );
  }
}

export default PostsModule;
