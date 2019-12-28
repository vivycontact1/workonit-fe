import React from "react";
import { Field } from "react-final-form";
import { FormControlLabel, Typography } from "@material-ui/core";
import { Radio } from "final-form-material-ui";
import WOTGrid from "./WOTGrid.js";

export default function WOTRadioButton(props) {
  return (
    <WOTGrid size={props.size} style={props.style}>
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
    </WOTGrid>
  );
}
//
