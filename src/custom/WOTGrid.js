import React from "react";
import { Grid } from "@material-ui/core";
import sizes from "./../utils/sizes.json";

export default function WOTGrid(props) {
  var size = props.size == null ? "12" : props.size;
  var style = props.style ? props.style : { marginTop: 5 };
  return (
    <Grid
      item
      xs={sizes[size].xs}
      sm={sizes[size].sm}
      md={sizes[size].md}
      lg={sizes[size].lg}
      xl={sizes[size].xl}
      style={style}
    >
      {props.children}
    </Grid>
  );
}
//
