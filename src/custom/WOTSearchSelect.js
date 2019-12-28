import React, { Component } from "react";
import { Grid, TextField } from "@material-ui/core";
import Autocomplete from "@material-ui/lab/Autocomplete";
import sizes from "./../utils/sizes.json";

class WOTSearchSelect extends Component {
  constructor(props) {
    super(props);
    this.variant = props.variant == null ? "outlined" : props.variant;
    this.size = props.size == null ? "12" : props.size;
    this.state = {
      error: false
    };
  }

  render() {
    return (
      <Grid
        item
        xs={sizes[this.size].xs}
        sm={sizes[this.size].sm}
        md={sizes[this.size].md}
        lg={sizes[this.size].lg}
        xl={sizes[this.size].xl}
      >
        <Autocomplete
          options={this.props.data}
          getOptionLabel={option => option.value}
          style={{ padding: 5 }}
          onClose={event => {
            let value = event.target.innerHTML;
            this.setState({ error: value ? false : true });
            this.props.onChange(event.target.innerHTML);
          }}
          renderInput={params => (
            <TextField
              {...params}
              InputLabelProps={{
                style: { color: this.state.error ? "red" : null }
              }}
              required={this.props.required}
              label={this.props.label}
              variant={this.variant}
              fullWidth
            />
          )}
        />
        {this.props.children}
      </Grid>
    );
  }
}

export default WOTSearchSelect;
