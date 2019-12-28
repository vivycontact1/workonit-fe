//

import React from "react";
import { Field } from "react-final-form";
import WOTDatePicker from "./WOTDatePicker";
import DateFnsUtils from "@date-io/date-fns";
import { MuiPickersUtilsProvider } from "@material-ui/pickers";
import { Grid, Typography } from "@material-ui/core";
import sizes from "./../utils/sizes.json";
import heLocale from "date-fns/locale/he";

export default function WOTDate(props) {
  const requiredStr = value => (value ? undefined : "שדה חובה");
  var variant = props.variant == null ? "outlined" : props.variant;
  var size = props.size == null ? "12" : props.size;
  var required = props.required ? true : false;
  var style = props.style ? props.style : null;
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
      <MuiPickersUtilsProvider utils={DateFnsUtils} locale={heLocale}>
        <Field
          style={{ padding: 5, margin: 0 }}
          name={props.name}
          required={required}
          component={WOTDatePicker}
          fullWidth
          margin="normal"
          label={props.label}
          variant={variant}
          validate={required ? requiredStr : false}
        />
      </MuiPickersUtilsProvider>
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
