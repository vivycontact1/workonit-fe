import React from "react";
import { FormLabel, RadioGroup, FormControl } from "@material-ui/core";

import WOTGrid from "./WOTGrid.js";

export default function WOTRadioGroup(props) {
  var size = props.size == null ? "12" : props.size;
  var labelStyle = props.labelStyle ? props.labelStyle : null;
  var style = props.style
    ? props.style
    : { padding: 5, color: props.error ? "red" : null };
  return (
    <WOTGrid size={props.size} style={style}>
      <FormControl component="fieldset">
        <FormLabel component="legend" style={labelStyle}>
          {props.label}
        </FormLabel> 
        <RadioGroup row>{props.children}</RadioGroup>
      </FormControl>
    </WOTGrid>
  );
}
