//

import React from "react";
import { KeyboardDatePicker } from "@material-ui/pickers";

export default function WOTDatePicker(props) {
  const {
    input: {
      name,
      onChange,
      variant,
      value,
      currentyear,
      invalidDateMessage,
      minDateMessage,
      maxDateMessage,
      openTo,
      views,
      ...restInput
    },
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
      maxDate={props.maxDate}
      invalidDateMessage={props.invalidDateMessage}
      minDateMessage={props.minDateMessage}
      maxDateMessage={props.maxDateMessage}
      minDate={props.minDate}
      okLabel="אישור"
      cancelLabel="ביטול"
      openTo={props.openTo}
      views={props.views}
    />
  );
}
//
