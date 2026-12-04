import React, { Component } from 'react';
import { ageOn } from './age';

class Required extends Component {
  constructor(props) {
    super(props);
    this.state = {
      dob: '',
      age: null,
      error: false,
    };
  }

  handleDateChange = (e) => {
    this.setState({ dob: e.target.value });
  };

  calculateAge = () => {
    const age = ageOn(this.state.dob);
    this.setState({ age, error: age === null });
  };

  render() {
    return (
      <div>
        <h1>Age Calculator</h1>
        <p>Enter your date of birth</p>
        <div className="d-flex justify-content-center">
        <input
          type="date"
          aria-label="Date of birth"
          value={this.state.dob}
          onChange={this.handleDateChange}
          style={{
            borderRadius: '5px',
            width: '300px',
          }}
          className="form-control"
        />
        </div>
        <br/>
        <button onClick={this.calculateAge} className="btn btn-primary px-4">Calculate Age</button>
        {this.state.error && <h2>Enter a valid date in the past</h2>}
        {this.state.age !== null && (
          <h2>You are {this.state.age} years old</h2>
        )}
      </div>
    );
  }
}

export default Required;