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

  var maxDate = new Date();
  var minDate = new Date(1910, 0, 1);
  var invalidDateMessage = "התאריך אינו תקני, אנא בחר תאריך אחר";
  var minDateMessage = invalidDateMessage;
  var maxDateMessage = "לא ניתן לבחור תאריך עתידי, אנא בחר תאריך אחר";
  var openTo = "year";
  var views = ["year", "month", "date"];
  if (props.currentyear) {
    maxDate =
      props.currentyear === new Date().getFullYear().toString()
        ? new Date()
        : new Date(props.currentyear, 11, 31);
    //last day of last year
    minDate = new Date(props.currentyear, 0, 1);
    invalidDateMessage = "התאריך אינו תקני, אנא בחר תאריך אחר";
    minDateMessage =
      "התאריך חייב להיות בשנת המס של הטופס הנוכחי" +
      " (" +
      props.currentyear +
      ")";
    maxDateMessage = minDateMessage;
    openTo = "month";
    views = ["month", "date"];
  }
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
          currentyear={props.currentyear}
          validate={required ? requiredStr : false}
          maxDate={maxDate}
          minDate={minDate}
          invalidDateMessage={invalidDateMessage}
          minDateMessage={minDateMessage}
          maxDateMessage={maxDateMessage}
          openTo={openTo}
          views={views}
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
