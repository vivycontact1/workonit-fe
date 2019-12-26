import React, { Component, Fragment } from "react";
import { theme, classes, baseUrl } from "../utils/Constants.js";
import RTL from "../utils/RTL.js";
import { MuiThemeProvider, CssBaseline } from "@material-ui/core";
import WOTSection from "../custom/WOTSection.js";
import WOTTitle from "../custom/WOTTitle.js";
import RestService from "../services/RestService.js";
import { getAdditionalYear } from "../utils/ComponentUtils.js";
import Form101 from "./Form101.js";

const uuid = window.location.pathname.split("form/").pop();

class FormComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      employer: null,
      msg: "Loading the data"
    };
    this.currentDate = new Date();
    this.currentYear = this.currentDate.getFullYear();
    this.additionalYear = getAdditionalYear(this.currentDate);
    this.restService = new RestService();
  }

  componentDidMount() {
    this.loadEmployerData();
  }

  loadEmployerData = async () => {
    let msg = "";
    if (!uuid || uuid.includes("form101")) {
      console.log("Not a valid Employer Link");
      msg = "Not a Valid URL!";
      this.setState({ msg: msg });
      return;
    }

    await this.restService
      .get(baseUrl + "/employer/" + uuid)
      .then(response => {
        this.setState({ employer: response.data, msg: null });
        return;
      })
      .catch(function(error) {
        console.log(JSON.stringify(error));
        msg = "The URL seems to be invalid. Please contact Support!";
        if (error.response) {
          //HTTP error happened

          console.log("Error Calling backend: ", error.response.status);
        } else {
          //some other error happened
          console.log("Upload error. HTTP error/status code=", error.message);
        }
      });
    this.setState({ msg: msg });
    return;
  };

  render() {
    return (
      <Fragment>
        <RTL>
          <MuiThemeProvider theme={theme}>
            <div
              dir="rtl"
              className={classes.root}
              style={{ padding: 16, margin: "auto", maxWidth: 1108 }}
            >
              <CssBaseline />
              {!this.state.employer ? (
                <WOTSection title="Form 101">
                  <WOTTitle backgroundColor="orange" title={this.state.msg} />
                </WOTSection>
              ) : (
                <Form101
                  employer={this.state.employer}
                  currentDate={this.currentDate}
                  currentYear={this.currentYear.toString()}
                  additionalYear={this.additionalYear}
                  uuid={uuid}
                ></Form101>
              )}
            </div>
          </MuiThemeProvider>
        </RTL>
      </Fragment>
    );
  }
}

export default FormComponent;
