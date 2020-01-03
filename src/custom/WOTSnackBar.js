import React, { Fragment } from "react";
import PropTypes from "prop-types";
import clsx from "clsx";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";
import ErrorIcon from "@material-ui/icons/Error";
import InfoIcon from "@material-ui/icons/Info";
import CloseIcon from "@material-ui/icons/Close";
import { amber, green } from "@material-ui/core/colors";
import IconButton from "@material-ui/core/IconButton";
import SnackbarContent from "@material-ui/core/SnackbarContent";
import WarningIcon from "@material-ui/icons/Warning";
import { makeStyles } from "@material-ui/core/styles";

const variantIcon = {
  success: CheckCircleIcon,
  warning: WarningIcon,
  error: ErrorIcon,
  info: InfoIcon
};

const useStyles1 = makeStyles(theme => ({
  success: {
    backgroundColor: green[600]
  },
  error: {
    backgroundColor: theme.palette.error.dark
  },
  info: {
    backgroundColor: theme.palette.info.main
  },
  warning: {
    backgroundColor: theme.palette.secondary.main
  },
  icon: {
    fontSize: 20
  },
  iconVariant: {
    opacity: 0.9,
    marginRight: theme.spacing(1)
  },
  message: {
    display: "flex",
    alignItems: "center"
  }
}));

export default function WOTSnackBar(props) {
  const classes = useStyles1();
  const {
    className,
    message,
    onClose,
    variant,
    close,
    extraLines,
    ...other
  } = props;
  const Icon = variantIcon[variant];

  const items = [];

  if (props.extraLines) {
    for (const key in props.extraLines) {
      items.push(
        <span key={key} className={classes.message}>
          {props.extraLines[key]}
        </span>
      );
    }
  }

  return (
    <SnackbarContent
      style={{ width: "98%" }}
      className={clsx(classes[variant], className)}
      aria-describedby="client-snackbar"
      message={
        <Fragment>
          <span className={classes.message}>
            <Icon className={clsx(classes.icon, classes.iconVariant)} />
            {message}
          </span>
          {items}
        </Fragment>
      }
      action={[
        close ? (
          <IconButton
            key="close"
            aria-label="close"
            color="inherit"
            onClick={onClose}
          >
            <CloseIcon className={classes.icon} />
          </IconButton>
        ) : null
      ]}
      {...other}
    />
  );
}

WOTSnackBar.propTypes = {
  className: PropTypes.string,
  message: PropTypes.string,
  onClose: PropTypes.func,
  variant: PropTypes.oneOf(["error", "info", "success", "warning"]).isRequired
};
