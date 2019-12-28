//

import React from "react";
import { Field } from "react-final-form";
import WOTDatePicker from "./WOTDatePicker";
import DateFnsUtils from "@date-io/date-fns";
import { MuiPickersUtilsProvider } from "@material-ui/pickers";
import { Typography } from "@material-ui/core";
import heLocale from "date-fns/locale/he";
import WOTGrid from "./WOTGrid";

export default function WOTDate(props) {
  const requiredStr = value => (value ? undefined : "שדה חובה");
  var variant = props.variant == null ? "outlined" : props.variant;

  var required = props.required ? true : false;
  return (
    <WOTGrid size={props.size} style={props.style}>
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
    </WOTGrid>
  );
}
//
