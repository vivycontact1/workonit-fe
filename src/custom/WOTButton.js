import React from "react";
import { Button, Grid } from "@material-ui/core";

export default function WOTButton(props) {
  var color = props.color == null ? "default" : props.color;

  return (
    <Grid item style={{ marginTop: 16 }}>
      <Button variant="contained" color={color} type={props.type}>
        {props.label}
      </Button>
    </Grid>
  );
}
