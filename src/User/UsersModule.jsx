import React, { Component, createRef } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  List,
  ListItem,
  ListItemText,
  CircularProgress,
} from "@mui/material";

class UsersModule extends Component {
  constructor(props) {
    super(props);
    this.state = {
      users: [],
      loading: false,
      error: null,
      search: "",
      selectedUser: null,
      open: false,
    };
    this.searchInputRef = createRef();
  }

  componentDidMount() {
    this.fetchUsers();
    // Auto-focus search input
    if (this.searchInputRef.current) {
      this.searchInputRef.current.focus();
    }
  }

  fetchUsers = () => {
    this.setState({ loading: true, error: null });
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => this.setState({ users: data, loading: false }))
      .catch((err) => this.setState({ error: err.message, loading: false }));
  };

  handleSearchChange = (e) => {
    this.setState({ search: e.target.value });
  };

  handleOpenModal = (user) => {
    this.setState({ selectedUser: user, open: true });
  };

  handleCloseModal = () => {
    this.setState({ open: false, selectedUser: null });
  };

  render() {
    const { users, loading, error, search, selectedUser, open } = this.state;

    const filteredUsers = users.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
      <div style={{ padding: "20px" }}>
        <h2>Users Module</h2>

        <TextField
          inputRef={this.searchInputRef}
          label="Search by name"
          variant="outlined"
          value={search}
          onChange={this.handleSearchChange}
          fullWidth
          style={{ marginBottom: "20px" }}
        />

        {loading && <CircularProgress />}
        {error && <p style={{ color: "red" }}>{error}</p>}

        <List>
          {filteredUsers.map((user) => (
            <ListItem
              key={user.id}
              divider
              secondaryAction={
                <Button
                  variant="contained"
                  onClick={() => this.handleOpenModal(user)}
                >
                  Show Details
                </Button>
              }
            >
              <ListItemText
                primary={user.name}
                secondary={`${user.email} | ${user.company.name}`}
              />
            </ListItem>
          ))}
        </List>

        {/* Material UI Dialog for Details */}
        <Dialog open={open} onClose={this.handleCloseModal}>
          <DialogTitle>User Details</DialogTitle>
          <DialogContent>
            {selectedUser && (
              <div>
                <p>
                  <strong>Name:</strong> {selectedUser.name}
                </p>
                <p>
                  <strong>Email:</strong> {selectedUser.email}
                </p>
                <p>
                  <strong>Phone:</strong> {selectedUser.phone}
                </p>
                <p>
                  <strong>Address:</strong>{" "}
                  {`${selectedUser.address.street}, ${selectedUser.address.city}`}
                </p>
                <p>
                  <strong>Company:</strong> {selectedUser.company.name}
                </p>
              </div>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={this.handleCloseModal}>Close</Button>
          </DialogActions>
        </Dialog>
      </div>
    );
  }
}

export default UsersModule;
