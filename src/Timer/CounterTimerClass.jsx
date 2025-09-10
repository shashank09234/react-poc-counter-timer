import React, { Component } from "react";

class CounterTimerClass extends Component {
  constructor(props) {
    super(props);
    this.state = {
      counter: 0,
      timer: 0,
      isRunning: true,
    };
    this.interval = null;
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      if (this.state.isRunning) {
        this.setState((prev) => ({ timer: prev.timer + 1 }));
      }
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  increment = () => this.setState({ counter: this.state.counter + 1 });
  decrement = () => this.setState({ counter: this.state.counter - 1 });
  reset = () => this.setState({ counter: 0 });
  toggleTimer = () => this.setState({ isRunning: !this.state.isRunning });

  render() {
    return (
      <div style={{ border: "2px solid gray", padding: "1rem", margin: "1rem" }}>
        <h2>Class Component</h2>
        <p>Counter: {this.state.counter}</p>
        <button onClick={this.increment}>Increment</button>
        <button onClick={this.decrement}>Decrement</button>
        <button onClick={this.reset}>Reset</button>

        <p>Timer: {this.state.timer} sec</p>
        <button onClick={this.toggleTimer}>
          {this.state.isRunning ? "Pause" : "Resume"}
        </button>
      </div>
    );
  }
}

export default CounterTimerClass;
