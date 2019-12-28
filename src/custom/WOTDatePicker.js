//

import React from "react";
import { KeyboardDatePicker } from "@material-ui/pickers";

export default function WOTDatePicker(props) {
  const {
    input: { name, onChange, variant, value, ...restInput },
    meta,
    ...rest
  } = props;
  const showError =
    ((meta.submitError && !meta.dirtySinceLastSubmit) || meta.error) &&
    meta.touched;

  return (
    <KeyboardDatePicker
      {...rest}
      name={props.name}
      error={showError}
      format="dd/MM/yyyy"
      inputProps={restInput}
      inputVariant={props.variant}
      onChange={onChange}
      value={value === "" ? null : value}
      maxDate={new Date()}
    />
  );
}
//
