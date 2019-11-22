import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Link from "@material-ui/core/Link";
import { Typography, Divider } from "@material-ui/core";

const useStyles = makeStyles(theme => ({
  link: {
    margin: theme.spacing(1)
  }
}));

export default function App() {
  const classes = useStyles();
  const preventDefault = event => event.preventDefault();

  return (
    <div>
      <Typography>
        <Link href="/" onClick={preventDefault} className={classes.link}>
          Link
        </Link>
        <Divider />
        <Link href="/form101" color="inherit" className={classes.link}>
          Form101
        </Link>
        <Divider />
      </Typography>
    </div>
  );
}
