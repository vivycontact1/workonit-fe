import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import Typography from "@material-ui/core/Typography";
import { blue, orange, red } from "@material-ui/core/colors";
import WOTGrid from "./WOTGrid";

const useStyles = makeStyles(theme => ({
  card: {
    maxWidth: 1100,
    marginBottom: 15
  }
}));

export default function WOTTitle(props) {
  const classes = useStyles();
  var backgroundColor = blue[300]; //default
  if (props.backgroundColor === "orange") {
    backgroundColor = orange[400];
  } else if (props.backgroundColor === "red") {
    backgroundColor = red[600];
  }

  return (
    <WOTGrid>
      <Card className={classes.card}>
        <CardContent style={{ backgroundColor: backgroundColor }}>
          <Typography
            variant="body2"
            style={{ whiteSpace: "pre-line" }}
            color="textSecondary"
          >
            {props.title}
          </Typography>
        </CardContent>
      </Card>
    </WOTGrid>
  );
}
