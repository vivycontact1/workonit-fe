import React from "react";
import { Grid, FormLabel, FormControl, FormGroup } from "@material-ui/core";
import sizes from "./../utils/sizes.json";

export default function WOTCheckBoxGroup(props) {
  var size = props.size == null ? "12" : props.size;
  return (
    <Grid
      item
      xs={sizes[size].xs}
      sm={sizes[size].sm}
      md={sizes[size].md}
      lg={sizes[size].lg}
      xl={sizes[size].xl}
      style={{ padding: 5, color: props.error ? "red" : null }}
    >
      <FormControl component="fieldset">
        <FormLabel component="legend">{props.label}</FormLabel>
        <FormGroup>{props.children}</FormGroup>
      </FormControl>
    </Grid>
  );
}
