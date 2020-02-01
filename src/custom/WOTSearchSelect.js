import React, { Component } from "react";
import { TextField } from "@material-ui/core";
import Autocomplete from "@material-ui/lab/Autocomplete";
import WOTGrid from "./WOTGrid";
import { texts } from "../data/WOTApplicationTexts.js";
import { FieldValidation } from "../utils/ComponentUtils.js";

class WOTSearchSelect extends Component {
  constructor(props) {
    super(props);
    this.variant = props.variant == null ? "outlined" : props.variant;
    this.size = props.size == null ? "12" : props.size;
    this.state = {
      error: props.error
    };
  }

  componentWillReceiveProps({ error }) {
    this.setState({ ...this.state, error });
  }

  render() {
    return (
      <WOTGrid size={this.props.size} style={this.props.style}>
        <Autocomplete
          options={this.props.data}
          getOptionLabel={option => option.value}
          style={{ padding: 5, paddingBottom: 0 }}
          onChange={(event, val) => {
            let value = val && val.value;
            this.setState({ error: value ? false : true });
            this.props.onChange(value);
          }}
          freeSolo={this.props.freeSolo}
          noOptionsText={texts.noOptionsText}
          renderInput={params => (
            <TextField
              {...params}
              error={this.state.error}
              required={this.props.required}
              label={this.props.label}
              variant={this.variant}
              fullWidth
            />
          )}
        />
        <FieldValidation msg={this.state.error ? texts.required : null} />
      </WOTGrid>
    );
  }
}

export default WOTSearchSelect;
