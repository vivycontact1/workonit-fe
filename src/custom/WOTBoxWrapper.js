import React from "react";
import { FormLabel, FormControl, FormGroup, Paper } from "@material-ui/core";

export default function WOTBoxWrapper(props) {
  var style =
    props.style == null
      ? { width: "100%", padding: 20, margin: 10 }
      : props.style;
  return (
    <Paper style={style}>
      <FormControl component="fieldset">
        <FormLabel component="legend">{props.label}</FormLabel>
        <FormGroup>{props.children}</FormGroup>
      </FormControl>
    </Paper>
  );
}
