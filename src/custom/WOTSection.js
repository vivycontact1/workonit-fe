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
  var backgroundColor = "#152E38"; //default
  if (props.backgroundColor === "orange") {
    backgroundColor = "#EAB527";
  }

  return (
    <Card className={classes.card}>
      <CardContent
        style={{
          color: "#fff",
          backgroundColor: backgroundColor
        }}
      >
        <Typography
          style={{ fontWeight: "bolder" }}
          variant="body2"
          component="p"
        >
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
