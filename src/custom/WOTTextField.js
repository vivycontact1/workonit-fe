import React from "react";
import { Grid, Typography } from "@material-ui/core";
import { Field } from "react-final-form";
import { TextField } from "final-form-material-ui";

import sizes from "./../utils/sizes.json";

export default function WOTTextFeild(props) {
  var variant = props.variant == null ? "outlined" : props.variant;
  var size = props.size == null ? "12" : props.size;
  return (
    <Grid
      item
      xs={sizes[size].xs}
      sm={sizes[size].sm}
      md={sizes[size].md}
      lg={sizes[size].lg}
      xl={sizes[size].xl}
    >
      <Field
        style={{ padding: 5 }}
        fullWidth
        required
        name={props.name}
        component={TextField}
        type="text"
        label={props.label}
        variant={variant}
        helperText={props.helperText}
      />
      {props.note ? (
        <Typography
          style={{ paddingLeft: 5, paddingRight: 5, paddingBottom: 15 }}
          variant="body2"
          color="textSecondary"
        >
          {props.note}
        </Typography>
      ) : null}
    </Grid>
  );
}
//
