//

import React from "react";
import { KeyboardDatePicker } from "@material-ui/pickers";

export default function WOTDatePicker(props) {
  const {
    input: { name, onChange, value, ...restInput },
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
      helperText={showError ? meta.error || meta.submitError : undefined}
      error={showError}
      format="yyyy/MM/dd"
      inputProps={restInput}
      variant="outlined"
      onChange={onChange}
      value={value === "" ? null : value}
    />
  );
}
//
