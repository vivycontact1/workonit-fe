import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import Typography from "@material-ui/core/Typography";
import { blue, orange } from "@material-ui/core/colors";
import { Grid } from "@material-ui/core";

const useStyles = makeStyles(theme => ({
  card: {
    maxWidth: 1100,
    marginBottom: 15
  }
}));

export default function WOTSection(props) {
  const classes = useStyles();
  var backgroundColor = blue[300]; //default
  if (props.backgroundColor === "orange") {
    backgroundColor = orange[400];
  }

  return (
    <Card className={classes.card}>
      <CardContent style={{ backgroundColor: backgroundColor }}>
        <Typography variant="body2" color="textSecondary" component="p">
          {props.title}
        </Typography>
      </CardContent>
      <CardContent style={{ padding: 8, paddingBottom: 16 }}>
        <Grid
          container
          alignItems="flex-start"
          style={{ color: props.error ? "red" : null }}
        >
          {props.children}
        </Grid>
      </CardContent>
    </Card>
  );
}
