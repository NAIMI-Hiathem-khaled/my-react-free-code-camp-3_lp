import React, { Component } from "react";
import Switch from "react-switch";

class SwitchExample extends Component {
  render() {
    return (
      <label>
        <Switch
          onChange={this.props.onChange}
          checked={this.props.checked}
        />
      </label>
    );
  }
}
  
export default SwitchExample; 