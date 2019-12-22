import React from "react";
import { FormLabel, Paper } from "@material-ui/core";

export default function WOTBoxWrapper(props) {
  var style =
    props.style == null
      ? { width: "100%", padding: 20, margin: 10 }
      : props.style;
  return (
    <Paper style={style}>
      {props.label ? (
        <FormLabel component="legend">{props.label}</FormLabel>
      ) : null}
      {props.children}
    </Paper>
  );
}
