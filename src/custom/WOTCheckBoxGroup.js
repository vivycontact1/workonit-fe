import React from "react";
import { FormLabel, FormControl, FormGroup } from "@material-ui/core";
import WOTGrid from "./WOTGrid";

export default function WOTCheckBoxGroup(props) {
  var style = props.style
    ? props.style
    : { padding: 5, color: props.error ? "red" : null };
  return (
    <WOTGrid size={props.size} style={style}>
      <FormControl component="fieldset">
        <FormLabel component="legend">{props.label}</FormLabel>
        <FormGroup>{props.children}</FormGroup>
      </FormControl>
    </WOTGrid>
  );
}
