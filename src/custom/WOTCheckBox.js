import React from "react";
import { Field } from "react-final-form";
import { FormControlLabel, Grid, Typography } from "@material-ui/core";
import { Checkbox } from "final-form-material-ui";
import WOTGrid from "./WOTGrid";

export default function WOTCheckBox(props) {
  return (
    <WOTGrid size={props.size} style={props.style}>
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
    </WOTGrid>
  );
}
//
