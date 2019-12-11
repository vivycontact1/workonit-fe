//

import React, { Component } from "react";
import { Field } from "react-final-form";
import { MenuItem, Grid } from "@material-ui/core";
import sizes from "./../utils/sizes.json";
import { Select } from "final-form-material-ui";

const required = value => (value ? undefined : "Required");

class WOTSelect extends Component {
  constructor(props) {
    super(props);
    this.variant = props.variant == null ? "outlined" : props.variant;
    this.size = props.size == null ? "12" : props.size;
  }
  size = "12";
  variant = null;

  render() {
    let data =
      this.props.data == null || this.props.data === undefined
        ? []
        : this.props.data;

    let items = [];

    for (var i = 0; i < data.length; i++) {
      items.push(
        <MenuItem key={data[i].value} value={data[i].value}>
          {data[i].label}
        </MenuItem>
      );
    }

    /*let items1 = data.map(i => (
      <MenuItem key={i.value} value={i.value}>
        {i.label}
      </MenuItem>
    ));*/

    return (
      <Grid
        item
        xs={sizes[this.size].xs}
        sm={sizes[this.size].sm}
        md={sizes[this.size].md}
        lg={sizes[this.size].lg}
        xl={sizes[this.size].xl}
        style={{ paddingTop: 5, paddingRight: 10 }}
      >
        <Field
          name={this.props.name}
          component={Select}
          label={this.props.label}
          formControlProps={{ fullWidth: true }}
          variant={this.variant}
          style={{ marginRight: -5, marginLeft: 5 }}
          required={this.props.required}
          validate={this.props.required ? required : false}
        >
          {items}}
        </Field>
      </Grid>
    );
  }
}

export default WOTSelect;
