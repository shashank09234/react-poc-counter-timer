import React, { Component } from "react";
import CounterTimerClass from "./Timer/CounterTimerClass";
import { ThemeContext, ThemeProvider } from "./Context/ThemeProvider";
import PostsModule from "./Posts/PostClass";
import UsersModule from "./User/UsersModule";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeTab: "counter", // default tab
    };
  }

  handleTabChange = (tab) => {
    this.setState({ activeTab: tab });
  };

  renderContent() {
    const { activeTab } = this.state;
    switch (activeTab) {
      case "counter":
        return <CounterTimerClass />;
      case "posts":
        return <PostsModule />;
      case "users":
        return <UsersModule />;
      default:
        return <CounterTimerClass />;
    }
  }

  render() {
    return (
      <ThemeProvider>
        <ThemeContext.Consumer>
          {({ theme, toggleTheme }) => (
            <div
              style={{
                background: theme === "dark" ? "#222" : "#fafafa",
                color: theme === "dark" ? "#fff" : "#000",
                minHeight: "100vh",
              }}
            >
              {/* 🔹 Topbar */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 20px",
                  background: theme === "dark" ? "#333" : "#ddd",
                  borderBottom: "2px solid gray",
                }}
              >
                <div>
                  <button
                    onClick={() => this.handleTabChange("counter")}
                    style={{
                      marginRight: "10px",
                      padding: "6px 12px",
                      cursor: "pointer",
                      background:
                        this.state.activeTab === "counter"
                          ? theme === "dark"
                            ? "#555"
                            : "#bbb"
                          : theme === "dark"
                          ? "#444"
                          : "#eee",
                      color: theme === "dark" ? "#fff" : "#000",
                      border: "none",
                      borderRadius: "4px",
                    }}
                  >
                    Counter
                  </button>
                  <button
                    onClick={() => this.handleTabChange("posts")}
                    style={{
                      marginRight: "10px",
                      padding: "6px 12px",
                      cursor: "pointer",
                      background:
                        this.state.activeTab === "posts"
                          ? theme === "dark"
                            ? "#555"
                            : "#bbb"
                          : theme === "dark"
                          ? "#444"
                          : "#eee",
                      color: theme === "dark" ? "#fff" : "#000",
                      border: "none",
                      borderRadius: "4px",
                    }}
                  >
                    Posts
                  </button>
                  <button
                    onClick={() => this.handleTabChange("users")}
                    style={{
                      padding: "6px 12px",
                      cursor: "pointer",
                      background:
                        this.state.activeTab === "users"
                          ? theme === "dark"
                            ? "#555"
                            : "#bbb"
                          : theme === "dark"
                          ? "#444"
                          : "#eee",
                      color: theme === "dark" ? "#fff" : "#000",
                      border: "none",
                      borderRadius: "4px",
                    }}
                  >
                    Users
                  </button>
                </div>

                {/* 🔹 Theme Toggle */}
                <button
                  onClick={toggleTheme}
                  style={{
                    padding: "6px 12px",
                    cursor: "pointer",
                    background: theme === "dark" ? "#444" : "#ccc",
                    color: theme === "dark" ? "#fff" : "#000",
                    border: "none",
                    borderRadius: "4px",
                  }}
                >
                  Toggle Theme ({theme})
                </button>
              </div>

              {/* 🔹 Main Content */}
              <div style={{ padding: "20px" }}>{this.renderContent()}</div>
            </div>
          )}
        </ThemeContext.Consumer>
      </ThemeProvider>
    );
  }
}

export default App;
