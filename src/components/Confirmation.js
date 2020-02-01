import React, {Component, Fragment} from "react";
import {baseUrl, classes, contentTypes, theme} from "../utils/Constants.js";
import RTL from "../utils/RTL.js";
import {CssBaseline, Grid, Link, MuiThemeProvider} from "@material-ui/core";
import WOTSection from "../custom/WOTSection.js";
import RestService from "../services/RestService.js";
import WOTSnackBar from "../custom/WOTSnackBar.js";
import {texts} from "../data/WOTApplicationTexts.js";

const token = window.location
  .toString()
  .split("employer/confirm?token=")
  .pop();

class Confirmation extends Component {
  constructor(props) {
    super(props);
    this.state = {
      errorMsg: null,
      msg: null,
      employerId: null
    };
    this.restService = new RestService();
  }

  componentDidMount() {
    this.confirmSubmit();
  }

  confirmSubmit = async () => {
    if (!token) {
      this.setState({ errorMsg: texts.invalidLink });
    }
    let msg = null;
    let employerId = null;
    let errorMsg = null;
    /*post form data to backend*/
    await this.restService
      .post(
        baseUrl + "/employer/verification",
        { token: token },
        {
          headers: { "Content-Type": contentTypes.json }
        }
      )
      .then(response => {
        if (response.data) {
          msg = response.data.status;
          employerId = response.data.employer_id;
        }
      })
      .catch(function(error) {
        //error message for all unexpected errors
        errorMsg = texts.error500;
        if (error.response) {
          console.log("Error Calling backend: ", error.response.status);
          if (error.response.status.toString().startsWith(404)) {
            errorMsg = texts.invalidLink;
          } else if (error.response.status.toString().startsWith(409)) {
            errorMsg = texts.expiredLink;
          } else if (error.response.status.toString().startsWith(4)) {
            errorMsg = texts.invalidLink;
          }
        } else {
          console.log("HTTP error/status code=", error.message);
        }
      });

    this.setState({ errorMsg: errorMsg, msg: msg, employerId: employerId });
    console.log("error msg :" + this.state.errorMsg);

    console.log("msg :" + this.state.msg);
  };

  render() {
    return (
      <Fragment>
        <RTL>
          <MuiThemeProvider theme={theme}>
            <div
              dir="rtl"
              className={classes.root}
              style={{ padding: 16, margin: "auto", maxWidth: 500 }}
            >
              <CssBaseline />
              <WOTSection title={texts.sectionEmployerConfirmation}>
                {this.state.errorMsg && (
                  <WOTSnackBar message={this.state.errorMsg} variant="error" />
                )}
                {this.state.msg === "NOT_APPROVED" &&
                  <WOTSnackBar message={texts.employerNotApprovedMsg}
                               variant="warning"
                               extraLines={texts.employerNotApprovedMsgDetails} />
                }
                {this.state.msg === "APPROVED" && (
                  <Fragment>
                    <WOTSnackBar
                      message={texts.employerApprovedMsg}
                      variant="success"
                      extraLines={texts.employerApprovedMsgDetails}
                    />
                    <Grid style={{ paddingTop: 20 }}>
                      <Link
                        href={
                          window.location.origin +
                          "/101/" +
                          this.state.employerId
                        }
                      >
                        &nbsp;
                        {window.location.origin +
                          "/101/" +
                          this.state.employerId}
                      </Link>
                    </Grid>
                  </Fragment>
                )}
              </WOTSection>
            </div>
          </MuiThemeProvider>
        </RTL>
      </Fragment>
    );
  }
}

export default Confirmation;
