import React from "react";
import { Grid, FormLabel, RadioGroup, FormControl } from "@material-ui/core";
import sizes from "./../utils/sizes.json";
import { ValidationMsg } from "../utils/ComponentUtils.js";
import { nullableTypeAnnotation } from "@babel/types";

export default function WOTRadioGroup(props) {
  var size = props.size == null ? "12" : props.size;
  var labelStyle = props.labelStyle ? props.labelStyle : null;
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
        <FormLabel component="legend" style={labelStyle}>
          {props.label}
        </FormLabel>
        {props.validationMsg ? (
          <ValidationMsg msg={props.validationMsg} />
        ) : null}
        <RadioGroup row>{props.children}</RadioGroup>
      </FormControl>
    </Grid>
  );
}
