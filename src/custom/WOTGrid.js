import React from "react";
import { Field } from "react-final-form";
import { FormControlLabel, Grid, Typography } from "@material-ui/core";
import { Radio } from "final-form-material-ui";
import sizes from "./../utils/sizes.json";

export default function WOTGrid(props) {
  var size = props.size == null ? "12" : props.size;
  return (
    <Grid
      item
      xs={sizes[size].xs}
      sm={sizes[size].sm}
      md={sizes[size].md}
      lg={sizes[size].lg}
      xl={sizes[size].xl}
      style={props.style}
    >
      {props.children}
    </Grid>
  );
}
//
