import React from "react";
import { Field } from "react-final-form";
import { FormControlLabel, Grid, Typography } from "@material-ui/core";
import { Checkbox } from "final-form-material-ui";
import sizes from "./../utils/sizes.json";

export default function WOTCheckBox(props) {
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
            style={{ paddingRight: 14 }}
            name={props.name}
            component={Checkbox}
            type="checkbox"
            onClick={props.onClick ? props.onClick : null}
            value={props.value}
            disabled={props.disabled}
            checked={props.checked}
            required={props.required ? true : false}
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
