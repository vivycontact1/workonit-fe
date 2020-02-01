import React, { Component, Fragment } from "react";
import { theme, classes, baseUrl, contentTypes } from "../utils/Constants.js";
import { Form } from "react-final-form";
import RTL from "../utils/RTL.js";
import { MuiThemeProvider, CssBaseline, Button, Grid } from "@material-ui/core";
import WOTSection from "../custom/WOTSection.js";
import RestService from "../services/RestService.js";
import WOTSnackBar from "../custom/WOTSnackBar.js";
import { texts } from "../data/WOTApplicationTexts.js";
import appData from "./../data/ApplicationData.json";
import WOTTextFeild from "../custom/WOTTextField.js";
import WOTGrid from "../custom/WOTGrid.js";
import { validateEmail } from "../utils/ComponentUtils.js";
import WOTSearchSelect from "../custom/WOTSearchSelect.js";
import initialValues from "./../models/InitialValues.json";

class Registration extends Component {
  constructor(props) {
    super(props);
    this.state = {
      submit: false,
      errorMsg: null,
      msg: null
    };
    this.restService = new RestService();
  }

  validate = values => {
    this.setState({
      errorMsg: null
    });
  };

  onSubmit = async values => {
    //response
    //email exists  -conflict email 401

    if (!values.city || !values.employer.payroll_software) {
      return;
    }

    if (values.employer.payroll_software !== texts.other) {
      values.employer.payroll_software_other = undefined;
    }

    let employer = values.employer;

    employer.address =
      values.street + " " + values.house_number + ", " + values.city;
    console.log(JSON.stringify(employer));
    let msg = null;
    let errorMsg = null;
    /*post form data to backend*/
    await this.restService
      .post(baseUrl + "/employer", employer, {
        headers: { "Content-Type": contentTypes.json }
      })
      .then(response => {
        if (response.data) {
          msg = texts.employerCreated;
        }
      })
      .catch(function(error) {
        //error message for all unexpected errors
        errorMsg = texts.error500;
        if (error.response) {
          console.log("Error Calling backend: ", error.response);
          if (error.response.status.toString().startsWith(4)) {
            if (error.response.status === 409) {
              if (error.response.data.code === "CONFLICT_EMAIL") {
                errorMsg = texts.emailExists;
              }
              if (
                error.response.data.code === "CONFLICT_DEDUCTION_FILE_NUMBER"
              ) {
                errorMsg = texts.deductionFileNumberExists;
              }
            } else {
              //error msg for http 400 series
              errorMsg = texts.error400;
            }
          }
        } else {
          console.log("HTTP error/status code=", error.message);
        }
      });

    this.setState({
      errorMsg: errorMsg,
      msg: msg
    });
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
              {this.state.msg ? (
                <WOTSection title={texts.sectionEmployerRegistration}>
                  <WOTSnackBar
                    variant="info"
                    message={texts.employerCreated}
                    extraLines={texts.employerCreatedDetails}
                  />
                </WOTSection>
              ) : (
                <Form
                  onSubmit={this.onSubmit}
                  validate={this.validate}
                  initialValues={{
                    employer: initialValues.employer
                  }}
                  render={({
                    handleSubmit,
                    form: { reset },
                    submitting,
                    pristine,
                    values,
                    hasValidationErrors
                  }) => (
                    <form onSubmit={handleSubmit} noValidate>
                      <WOTSection title={texts.sectionEmployerRegistration}>
                        <WOTTextFeild
                          name="employer.name"
                          label={texts.name}
                          required
                          validator={value =>
                            value
                              ? value.length < 2 || value.length > 64
                                ? texts.allowedLength
                                    .replace("{0}", 2)
                                    .replace("{1}", 64)
                                : undefined
                              : texts.required
                          }
                        />
                        <WOTTextFeild
                          name="employer.deduction_file_number"
                          label={texts.deductionFileNumber}
                          required
                          validator={value =>
                            value
                              ? isNaN(value) ||
                                value.length !== 9 ||
                                !value.startsWith(9)
                                ? texts.notValidFileNumber
                                : undefined
                              : texts.required
                          }
                        />
                        <WOTTextFeild
                          name="employer.phone"
                          label={texts.phone}
                          required
                          validator={value =>
                            value
                              ? value.length > 16
                                ? texts.lengthText.replace("{0}", 16)
                                : undefined
                              : texts.required
                          }
                        />
                        <WOTSearchSelect
                          onChange={value => {
                            values.city = value;
                            values.cityChanged = true;
                            this.validate(values);
                          }}
                          label={texts.city}
                          data={appData.settlements}
                          required={true}
                          error={
                            !values.city &&
                            (this.state.submit || values.cityChanged)
                          }
                        />
                        <WOTTextFeild
                          name="street"
                          label={texts.street}
                          required
                          validator={value =>
                            value
                              ? value.length < 2 || value.length > 128
                                ? texts.allowedLength
                                    .replace("{0}", 2)
                                    .replace("{1}", 128)
                                : undefined
                              : texts.required
                          }
                        />
                        <WOTTextFeild
                          name="house_number"
                          label={texts.houseNumber}
                          required={true}
                          validator={value =>
                            value
                              ? value.length > 8
                                ? texts.lengthText.replace("{0}", 8)
                                : undefined
                              : texts.required
                          }
                        />
                        <WOTSearchSelect
                          onChange={value => {
                            values.employer.payroll_software = value;
                            values.swChanged = true;
                            this.validate(values);
                          }}
                          label={texts.payroll_software}
                          data={appData.payroll}
                          required={true}
                          error={
                            !values.employer.payroll_software &&
                            (this.state.submit || values.swChanged)
                          }
                        />
                        {values.employer.payroll_software === texts.other && (
                          <WOTTextFeild
                            name="employer.payroll_software_other"
                            label={texts.payroll_other}
                            required
                            validator={value =>
                              value
                                ? value.length > 32
                                  ? texts.lengthText.replace("{0}", 32)
                                  : undefined
                                : texts.required
                            }
                          />
                        )}
                        <WOTTextFeild
                          name="employer.email"
                          label={texts.email}
                          required={true}
                          validator={validateEmail}
                        />
                        <WOTTextFeild
                          name="employer.password"
                          label={texts.password}
                          required
                          type="password"
                          validator={value =>
                            value
                              ? value.length < 8 || value.length > 32
                                ? texts.passwordLength
                                : undefined
                              : texts.required
                          }
                        />
                        {/* <WOTTextFeild
                          name="confirm_password"
                          label="confirm password"
                          required
                          type="password"
                          validator={(value, values) =>
                            values.employer.password
                              ? values.employer.password === value
                                ? undefined
                                : "password does not match"
                              : texts.required
                          }
                        /> */}
                      </WOTSection>
                      <Grid container alignItems="flex-start" spacing={2}>
                        <WOTGrid>
                          {this.state.submit &&
                          (hasValidationErrors ||
                            !values.city ||
                            !values.employer.payroll_software) ? (
                            <WOTSnackBar
                              message={texts.errorValidation}
                              variant="error"
                            />
                          ) : (
                            this.state.errorMsg && (
                              <WOTSnackBar
                                message={this.state.errorMsg}
                                variant="error"
                              />
                            )
                          )}
                        </WOTGrid>
                        <Button
                          style={{ margin: 10 }}
                          type="button"
                          variant="contained"
                          onClick={reset}
                          disabled={submitting || pristine}
                        >
                          אפס טופס
                        </Button>

                        <Button
                          style={{ margin: 10 }}
                          variant="contained"
                          color="primary"
                          type="submit"
                          onClick={() => {
                            this.setState({ submit: true, errorMsg: null });
                          }}
                          disabled={submitting}
                        >
                          שלח טופס
                        </Button>
                      </Grid>
                    </form>
                  )}
                />
              )}
            </div>
          </MuiThemeProvider>
        </RTL>
      </Fragment>
    );
  }
}

export default Registration;
