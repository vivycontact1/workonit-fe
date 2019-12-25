import React, { Component } from "react";
import { Grid, Typography } from "@material-ui/core";
import { Field } from "react-final-form";
import { TextField } from "final-form-material-ui";
import sizes from "./../utils/sizes.json";
import { required } from "./../utils/ComponentUtils.js";

export default class WOTTextFeild extends Component {
  constructor(props) {
    super(props);
    this.type = props.type ? props.type : "text";
    this.variant = props.variant == null ? "outlined" : props.variant;
    this.size = props.size == null ? "12" : props.size;
    this.disabled = props.disabled ? true : false;
    this.validate = this.props.validator
      ? this.props.validator
      : this.props.required
      ? required
      : false;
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
        <Field
          style={{ padding: 5 }}
          fullWidth
          required={this.props.required}
          name={this.props.name}
          component={TextField}
          inputProps={{ formControl: true }}
          type={this.type}
          label={this.props.label}
          disabled={this.disabled}
          variant={this.variant}
          validate={this.validate}
        />
        {this.props.note ? (
          <Typography
            style={{ paddingLeft: 5, paddingRight: 5, paddingBottom: 15 }}
            variant="body2"
            color="textSecondary"
          >
            {this.props.note}
          </Typography>
        ) : null}
      </Grid>
    );
  }
}
//
