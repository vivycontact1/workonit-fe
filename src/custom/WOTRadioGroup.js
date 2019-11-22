import React from "react";
import { Grid, FormLabel, RadioGroup, FormControl } from "@material-ui/core";
import sizes from "./../utils/sizes.json";

export default function WOTRadioGroup(props) {
  var size = props.size == null ? "12" : props.size;
  return (
    <Grid
      item
      xs={sizes[size].xs}
      sm={sizes[size].sm}
      md={sizes[size].md}
      lg={sizes[size].lg}
      xl={sizes[size].xl}
      style={{ padding: 5 }}
    >
      <FormControl component="fieldset">
        <FormLabel component="legend">{props.label}</FormLabel>
        <RadioGroup row>{props.children}</RadioGroup>
      </FormControl>
    </Grid>
  );
}
