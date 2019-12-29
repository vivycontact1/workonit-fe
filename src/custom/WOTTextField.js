import React, { Component } from "react";
import { Typography, Link } from "@material-ui/core";
import { Field } from "react-final-form";
import { TextField } from "final-form-material-ui";
import { required } from "./../utils/ComponentUtils.js";
import WOTGrid from "./WOTGrid.js";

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
      <WOTGrid size={this.props.size} style={this.props.style}>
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
            style={{ paddingBottom: 5, paddingRight: 5 }}
            variant="body2"
            color="textSecondary"
          >
            {this.props.note}
            {this.props.link ? (
                <Link href={this.props.link} target="_blank">
                  &nbsp;{this.props.link_text}
                </Link>
            ) : null}
          </Typography>
        ) : null}
      </WOTGrid>
    );
  }
}
//
