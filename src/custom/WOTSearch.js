import React from "react";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { Grid } from "@material-ui/core";
import sizes from "./../utils/sizes.json";
import { Field } from "react-final-form";

const required = value => (value ? undefined : "Required");

export default function WOTSearch(props) {
  let data = props.data == null || props.data === undefined ? [] : props.data;
  let variant = props.variant == null ? "outlined" : props.variant;
  let size = props.size == null ? "12" : props.size;

  return (
    <Grid
      item
      xs={sizes[size].xs}
      sm={sizes[size].sm}
      md={sizes[size].md}
      lg={sizes[size].lg}
      xl={sizes[size].xl}
      style={{ paddingTop: 5, paddingRight: 10 }}
    >
      <Autocomplete
        options={data}
        getOptionLabel={option => option.value}
        name={props.name}
        style={{ width: 300 }}
        onChange={props.onChange ? props.onChange("data") : null}
        renderInput={params => (
          <Field
            {...params}
            component={TextField}
            label={props.label}
            variant={variant}
            style={{ marginRight: -5, marginLeft: 5 }}
            required={props.required}
            validate={props.required ? required : false}
          />
        )}
      />
    </Grid>
  );
}
