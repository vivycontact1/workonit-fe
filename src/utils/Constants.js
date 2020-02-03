import { green } from "@material-ui/core/colors";
import { createMuiTheme } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";

export const theme = createMuiTheme({
  direction: "rtl",
  palette: {
    primary: { main: "#152E38", contrastText: "#fff" },
    secondary: { main: "#EAB527", contrastText: "#fff" },
    accent: green,
    info: { main: "#A1CF6C", contrastText: "#fff" }
  },
  overrides: {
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

export const baseUrl = "https://api.workonit.app";
//export const baseUrl = "http://localhost:8000";

export const contentTypes = {
  json: "application/json",
  pdf: "application/pdf",
  form: "multipart/form-data",
  png: "image/x-png",
  jpeg: "image/jpeg,",
  gif: "image/gif"
};

export const defaultFileSize = 5242880;
