import { blue, orange, green } from "@material-ui/core/colors";
import { createMuiTheme } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";

export const theme = createMuiTheme({
  direction: "rtl",
  palette: {
    primary: blue,
    secondary: orange,
    accent: green
  },
  overrides: {
    MuiAppBar: {
      colorSecondary: {
        color: "#fff"
      },
      root: {
        borderRadius: 4
      }
    },
    MuiGrid: {
      "spacing-xs-2": {
        margin: 0
      }
    }
  }
});

export const classes = makeStyles(theme => ({
  root: {
    flexGrow: 1
  },
  menuButton: {
    marginRight: theme.spacing(2)
  },
  title: {
    flexGrow: 1
  }
}));
const mailformat = `[a-z0-9._%+-]+@[a-z0-9.-]+.[a-z]{2,3}$`;
export const required = value => (value ? undefined : "Required");
export const validateEmail = value =>
  value
    ? value.match(mailformat)
      ? undefined
      : "You have entered an invalid email address"
    : "Required";

export const baseUrl = "https://forms.workonit.app";

export const contentTypes = {
  json: "application/json",
  pdf: "application/pdf",
  form: "multipart/form-data",
  png: "image/x-png",
  jpeg: "image/jpeg,",
  gif: "image/gif"
};

export const validateId = str => {
  if (!str) {
    return "Required";
  }
  let result = "This is not a valid ID";
  //INPUT VALIDATION

  // Just in case -> convert to string
  var IDnum = String(str);

  if (isNaN(IDnum)) {
    return result;
  }

  // Validate correct input
  if (IDnum.length > 9 || IDnum.length < 5) return result;

  // CHECK THE ID NUMBER
  var mone = 0,
    incNum;
  for (var i = 0; i < 9; i++) {
    incNum = Number(IDnum.charAt(i));
    incNum *= (i % 2) + 1;
    if (incNum > 9) incNum -= 9;
    mone += incNum;
  }
  if (mone % 10 === 0) return null;
  else return result;
};
