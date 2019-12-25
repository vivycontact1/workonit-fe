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

export const baseUrl = "https://forms.workonit.app";

export const contentTypes = {
  json: "application/json",
  pdf: "application/pdf",
  form: "multipart/form-data",
  png: "image/x-png",
  jpeg: "image/jpeg,",
  gif: "image/gif"
};
