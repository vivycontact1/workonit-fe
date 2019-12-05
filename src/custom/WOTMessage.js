import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import { blue, orange, red, green, grey } from "@material-ui/core/colors";
import { Paper, Grid } from "@material-ui/core";

const useStyles = makeStyles(theme => ({
  paper: {
    marginBottom: 15,
    padding: 15
  }
}));

export default function WOTMessage(props) {
  const classes = useStyles();
  var backgroundColor = blue[200]; //default
  if (props.type === "warning") {
    backgroundColor = orange[400];
  } else if (props.type === "error") {
    backgroundColor = red[600];
  } else if (props.type === "success") {
    backgroundColor = green[400];
  } else if (props.type === "file") {
    backgroundColor = grey[400];
  }

  return (
    <Grid item xs={12}>
      <Paper
        className={classes.paper}
        style={{ backgroundColor: backgroundColor }}
      >
        <Typography
          variant="body2"
          style={{ whiteSpace: "pre-line" }}
          color="textSecondary"
        >
          {props.title}
        </Typography>
      </Paper>
    </Grid>
  );
}
