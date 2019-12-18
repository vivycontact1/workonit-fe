import React from "react";
import { Field } from "react-final-form";
import { FormControlLabel, Grid, Typography } from "@material-ui/core";
import { Radio } from "final-form-material-ui";
import sizes from "./../utils/sizes.json";

export default function WOTRadioButton(props) {
  var size = props.size == null ? "12" : props.size;
  return (
    <Grid
      item
      xs={sizes[size].xs}
      sm={sizes[size].sm}
      md={sizes[size].md}
      lg={sizes[size].lg}
      xl={sizes[size].xl}
    >
      <FormControlLabel
        label={props.label}
        control={
          <Field
            style={{ paddingLeft: 5 }}
            name={props.name}
            component={Radio}
            type="radio"
            value={props.value}
            disabled={props.disabled}
            onClick={props.onClick}
          />
        }
      />
      {props.note ? (
        <Typography
          style={{ paddingLeft: 5, paddingRight: 5, paddingBottom: 15 }}
          variant="body2"
          color="textSecondary"
        >
          {props.note}
        </Typography>
      ) : null}
    </Grid>
  );
}
//
