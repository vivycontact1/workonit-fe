import React from "react";
import { Typography } from "@material-ui/core";

export const ValidationMsg = props => {
  return (
    <Typography variant="body2" color="error">
      {props.msg}
    </Typography>
  );
};
