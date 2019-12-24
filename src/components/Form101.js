import React, { Component, Fragment } from "react";
import { Form } from "react-final-form";
import RTL from "../utils/RTL.js";
import appData from "./../data/ApplicationData.json";
import arrayMutators from "final-form-arrays";
import { FieldArray } from "react-final-form-arrays";
import CancelIcon from "@material-ui/icons/Cancel";
import AddCircleIcon from "@material-ui/icons/AddCircle";
import initialValues from "./../models/InitialValues.json";
import {
  Typography,
  Grid,
  Button,
  CssBaseline,
  MuiThemeProvider,
  Tooltip,
  FormLabel,
  Paper
} from "@material-ui/core";
import { theme, classes } from "../utils/Constants.js";
import { texts } from "../data/WOTApplicationTexts.js";

import WOTTextFeild from "../custom/WOTTextField.js";
import WOTRadioButton from "../custom/WOTRadioButton.js";
import WOTDate from "../custom/WOTDate.js";
import WOTSearchSelect from "../custom/WOTSearchSelect";
import WOTSection from "../custom/WOTSection.js";
import WOTTitle from "../custom/WOTTitle.js";
import WOTRadioGroup from "../custom/WOTRadioGroup.js";
import WOTCheckBox from "../custom/WOTCheckBox.js";
import WOTCheckBoxGroup from "../custom/WOTCheckBoxGroup.js";
import WOTBoxWrapper from "../custom/WOTBoxWrapper.js";
import WOTMessage from "../custom/WOTMessage.js";
import WOTGrid from "../custom/WOTGrid.js";
import WOTFileUpload from "../custom/WOTFileUpload.js";
import { validateEmail, validateId } from "../utils/Constants.js";
import RestService from "../services/RestService.js";
import WOTSignature from "../custom/WOTSignature.js";
import { contentTypes, baseUrl } from "./../utils/Constants.js";
import { ValidationMsg } from "../utils/ComponentUtils.js";

const uuid = window.location.pathname.split("form101/").pop();

const currentDate = new Date();

const transformDate = date => {
  return date && date instanceof Date ? date.toISOString().split("T")[0] : date;
};

const getAdditionalYear = () => {
  if (currentDate.getMonth() === 11) {
    return currentDate.getFullYear() + 1;
  } else if (currentDate.getMonth() === 0) {
    return currentDate.getFullYear() - 1;
  }
  return null;
};

const validParent = children => {
  let validParent = false;
  if (children) {
    for (var key in children) {
      if (children[key] && validChild(children[key])) {
        validParent = true;
      }
    }
    return validParent;
  }
};

const validChild = child => {
  if (child.name && child.idNumber && child.birth_date) {
    var date = new Date(child.birth_date);
    return currentDate.getFullYear() - date.getFullYear() < 19;
  }
  return false;
};

const youngAge = (maleBirthDate, femaleBirthDate) => {
  let mAge = 0;
  let fAge = 0;
  if (maleBirthDate) {
    mAge = currentDate.getFullYear() - new Date(maleBirthDate).getFullYear();
  }
  if (femaleBirthDate) {
    fAge = currentDate.getFullYear() - new Date(femaleBirthDate).getFullYear();
  }

  return (
    !(mAge < 16 || mAge >= 18) &&
    (!femaleBirthDate || !(fAge < 16 || fAge >= 18))
  );
};

/*const validChildren = children => {
  let valid = false;
  if (children) {
    for (var key in children) {
      if (children[key] && !valid) {
        var date = new Date(children[key].birth_date);
        console.log(new Date().getFullYear() - date.getFullYear() >= 19);
        valid = new Date().getFullYear() - date.getFullYear() >= 19;
      }
    }
  }
  return valid;
};*/

const childNotInCustody = children => {
  //child not in custody
  if (children) {
    for (var key in children) {
      if (children[key] && !children[key].custody) {
        return true;
      }
    }
  }
  return false;
};

class Form101 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      attachments: null,
      employer: null,
      errors: { employee: null, others: null },
      city: null,
      settlement: null
    };
    this.restService = new RestService();
    this.signature = null;

    /*  default data */
    this.differentIncomeCounter = 0;
    this.isValidParent = false;
    this.isChildNotInCustody = true;
    this.isYoungAge = false;
    this.currentYear = currentDate.getFullYear();
    this.additionalYear = getAdditionalYear();

    /*bindings*/
    this.uploadHandler = this.uploadHandler.bind(this);
    this.handleSignature = this.handleSignature.bind(this);
    this.signatureValidationMsg = null;
    this.attachments = {};

    /*services */
    this.restService = new RestService();
  }

  componentDidMount() {
    this.loadEmployerData();
  }

  loadEmployerData = async () => {
    if (!uuid || uuid.includes("form101")) {
      console.log("Not a valid Employer Link");
      return;
    }

    await this.restService
      .get("https://forms.workonit.app/employer/" + uuid)
      .then(response => {
        this.setState({ employer: response.data });
        return response.data;
      })
      .catch(function(error) {
        console.log(error);
        if (error.response) {
          //HTTP error happened
          console.log("Error Calling backend: ", error.response.status);
        } else {
          //some other error happened
          console.log("Upload error. HTTP error/status code=", error.message);
        }
      });
    return;
  };

  incrementIncomeCounter = event => {
    event.target.checked
      ? ++this.differentIncomeCounter
      : --this.differentIncomeCounter;
  };

  setAdditionalIncome = (event, values) => {
    values.is_additional_income = event.target.checked
      ? "true"
      : values.is_additional_income;
  };

  uploadHandler(type, fileObject) {
    this.attachments[type] = fileObject;
  }

  validateSubmit = values => {
    let isError = false;
    const errors = { employee: {}, others: {} };

    //signature
    if (!this.signature) {
      isError = true;
      if (!this.state.signatureValidationMsg) {
        this.setState({ signatureValidationMsg: "Signature is Required" });
      }
    }

    if (!values.employee.gender) {
      errors.employee["gender"] = true;
      isError = true;
    }
    if (!values.employee.marital_status) {
      errors.employee["marital_status"] = true;
      isError = true;
    }
    if (!values.employee.israeli_resident) {
      errors.employee["israeli_resident"] = true;
      isError = true;
    }
    if (!values.employee.kibbutz_member) {
      errors.employee["kibbutz_member"] = true;
      isError = true;
    }
    if (!values.employee.is_health_fund) {
      errors.employee["is_health_fund"] = true;
      isError = true;
    }

    if (values.employee.is_health_fund === "true") {
      if (!values.employee.health_fund) {
        errors.employee["health_fund"] = true;
        isError = true;
      }
    }

    if (values.exemptionreasons.IMMIGRANT_OR_RETURNING_RESIDENT) {
      if (!values.others.immigrant_or_returning_resident) {
        errors.others["immigrant_or_returning_resident"] = true;
        isError = true;
      }
    }

    if (values.is_additional_income === "true") {
      if (values.employee.additional_income.utilize_additional_credits) {
        errors.employee.additional_income.utilize_additional_credits = true;
      }
    }

    if (!this.signature) {
      isError = true;
    }
    this.setState({ errors: errors });
    return isError;
  };

  setCity = city => {
    this.setState({
      city: city
    });
  };

  setCreditedSettlement = settlement => {
    this.setState({
      settlement: settlement
    });
  };

  onSubmit = async values => {
    if (this.validateSubmit(values)) {
      return;
    }

    let employee = this.getPostData(values);

    let data = { year: values.year, employee: employee };

    console.log(JSON.stringify(data));
    /*post form data to backend*/
    await this.restService
      .post(baseUrl + "/employer/" + uuid + "/form101", data, {
        headers: { "Content-Type": contentTypes.json }
      })
      .then(response => {
        console.log(response);
      })
      .catch(function(error) {
        console.log(error);
        if (error.response) {
          console.log("Error Calling backend: ", error.response.status);
        } else {
          console.log("Upload error. HTTP error/status code=", error.message);
        }
      });
  };

  getPostData = values => {
    let employee = {};
    //employee = values.employee;

    //employee
    if (values.employee) {
      employee["first_name"] = values.employee.first_name;
      employee["name"] = values.employee.name;
      employee["id"] = values.employee.id;
      employee["birth_date"] = values.employee.birth_date;
      employee["immigration_date"] = values.employee.immigration_date;
      employee["address"] = values.employee.address;
      employee.address.city = this.state.city;
      employee.address.street = values.employee.address.street;
      employee.address.house_number = values.employee.address.house_number;
      employee.address.zip_code = values.employee.address.zip_code;
      //children goes here

      employee.children = values.children;
      employee["phone"] = values.employee.phone;
      employee["mobile"] = values.employee.mobile;
      employee["email"] = values.employee.email;
      employee["gender"] = values.employee.gender;
      employee["marital_status"] = values.employee.marital_status;
      employee["israeli_resident"] = values.employee.israeli_resident;
      employee["kibbutz_member"] = values.employee.kibbutz_member;
      if (values.employee.is_health_fund !== "true") {
        employee.health_fund = null;
      } else {
        employee["health_fund"] = values.employee.health_fund;
      }
      employee["current_employer_income"] =
        values.employee.current_employer_income;
      employee.current_employer_income["monthly_income"] =
        values.employee.current_employer_income.monthly_income;
      employee.current_employer_income["additional_income"] =
        values.employee.current_employer_income.additional_income;
      employee.current_employer_income["partial_income"] =
        values.employee.current_employer_income.partial_income;
      employee.current_employer_income["daily_income"] =
        values.employee.current_employer_income.daily_income;
      employee.current_employer_income["allowance"] =
        values.employee.current_employer_income.allowance;
      employee.current_employer_income["scholarship"] =
        values.employee.current_employer_income.scholarship;
      employee.current_employer_income["start_date"] =
        values.employee.current_employer_income.start_date;
    }

    //additional_income
    if (values.is_additional_income !== "true") {
      employee.additional_income = null;
    } else if (values.employee.additional_income) {
      employee.additional_income = {};
      employee.additional_income["monthly_income"] = values.employee
        .additional_income.monthly_income
        ? true
        : false;
      employee.additional_income["additional_income"] = values.employee
        .additional_income.additional_income
        ? true
        : false;

      employee.additional_income["partial_income"] = values.employee
        .additional_income.partial_income
        ? true
        : false;
      employee.additional_income["daily_income"] = values.employee
        .additional_income.daily_income
        ? true
        : false;
      employee.additional_income["allowance"] = values.employee
        .additional_income.allowance
        ? true
        : false;
      employee.additional_income["scholarship"] = values.employee
        .additional_income.scholarship
        ? true
        : false;
      employee.additional_income["additional_income_source"] =
        values.employee.additional_income.additional_income_source;
      employee.additional_income["utilize_additional_credits"] =
        values.employee.additional_income.utilize_additional_credits === "true"
          ? true
          : false;
      employee.additional_income["advanced_study_fund_allowance"] = values
        .employee.additional_income.advanced_study_fund_allowance
        ? true
        : false;
      employee.additional_income["insurances_allowance"] = values.employee
        .additional_income.insurances_allowance
        ? true
        : false;
    }

    //exemption reasons
    let reasons = values.exemptionreasons;
    if (reasons) {
      employee.exemption.reasons = [];
      for (var r in reasons) {
        if (reasons[r]) employee.exemption.reasons.push(r);
      }
    } else {
      employee.exemption.reasons = null;
    }
    if (employee.israeli_resident === "true" && employee.exemption.reasons) {
      employee.exemption.reasons.push("ISRAELI_RESIDENCE");
    } else {
      employee.exemption.reasons = ["ISRAELI_RESIDENCE"];
    }

    //transform dates

    employee.birth_date = transformDate(employee.birth_date);
    employee.immigration_date = transformDate(employee.immigration_date);

    if (employee.current_employer_income) {
      employee.current_employer_income.start_date = transformDate(
        employee.current_employer_income.start_date
      );
    }
    if (values.employee.marital_status !== "MARRIED") {
      employee.spouse = null;
    }

    if (employee.spouse) {
      employee.spouse.birth_date = transformDate(employee.spouse.birth_date);
      employee.spouse.immigration_date = transformDate(
        employee.spouse.immigration_date
      );
    }

    if (values.children) {
      for (var c in values.children) {
        let child = values.children[c];
        child.birth_date = transformDate(child.birth_date);
      }
    }
    employee.children = values.children;
    debugger;
    //exemption - (attachments are added later)
    if (!values.exemptionreasons) {
      employee.exemption = null;
    } else {
      employee.exemption = {};
      if (!values.exemptionreasons.CREDITED_SETTLEMENT) {
        if (employee.exemption.settlement_since) {
          //delete employee.exemption.settlement_since;
          employee.exemption.settlement_since = null;
        }
        if (employee.exemption.settlement) {
          //delete employee.exemption.settlement;
          employee.exemption.settlement = null;
        }
      } else {
        employee.exemption.settlement_since = transformDate(
          values.others.settlement_since
        );
        employee.exemption.settlement = this.state.settlement;
      }

      if (!values.exemptionreasons.IMMIGRANT_OR_RETURNING_RESIDENT) {
        if (employee.exemption.immigrant_or_returning_resident) {
          //delete employee.exemption.immigrant_or_returning_resident;
          employee.exemption.immigrant_or_returning_resident = null;
        }
        if (employee.exemption.immigrant_or_returning_resident_since) {
          //delete employee.exemption.immigrant_or_returning_resident_since;
          employee.exemption.immigrant_or_returning_resident_since = null;
        }
        if (
          employee.exemption.immigrant_or_returning_resident_no_income_until
        ) {
          //delete employee.exemption.immigrant_or_returning_resident_no_income_until;
          employee.exemption.immigrant_or_returning_resident_no_income_until = null;
        }
      } else {
        employee.exemption.immigrant_or_returning_resident =
          values.others.immigrant_or_returning_resident;
        employee.exemption.immigrant_or_returning_resident_since = transformDate(
          values.others.immigrant_or_returning_resident_since
        );
        employee.exemption.immigrant_or_returning_resident_no_income_until = transformDate(
          values.others.immigrant_or_returning_resident_no_income_until
        );
      }

      if (!values.exemptionreasons.DISCHARGED_SERVICE) {
        if (employee.exemption.start_service) {
          //delete employee.exemption.start_service;
          employee.exemption.start_service = null;
        }
        if (employee.exemption.end_service) {
          //delete employee.exemption.end_service;
          employee.exemption.end_service = null;
        }
      } else {
        employee.exemption.start_service = transformDate(
          values.others.start_service
        );
        employee.exemption.end_service = transformDate(
          values.others.end_service
        );
      }
    }

    //attachments
    if (this.attachments) {
      let attachments = this.attachments;
      if (attachments["id"]) {
        //values.employee.id.attachment.type = attachments["id"].type;
        employee.id.attachment = {};
        employee.id.attachment.file_name = attachments["id"].file_name;
        employee.id.attachment.signed_object = attachments["id"].signed_object;
        delete attachments["id"];
      } else {
        employee.id.attachment = null;
      }

      //tax_coordination and attachments;
      if (values.others.is_tax_coordination) {
        employee.tax_coordination = {};
        employee.tax_coordination["reason"] = values.others.tax_coordination;
        employee.tax_coordination["additional_employers"] =
          values.additional_employers;
        if (
          values.others.tax_coordination &&
          values.others.tax_coordination !== "ADDITIONAL_JOBS_SALARY_INCOME"
        ) {
          employee.tax_coordination["attachment"] = {};
          employee.tax_coordination.attachment.file_name =
            attachments["tax_coordination"].file_name;
          employee.tax_coordination.attachment.signed_object =
            attachments["tax_coordination"].signed_object;
          delete attachments["tax_coordination"];
          employee.tax_coordination.additional_employers = [];
        } else if (
          values.others.tax_coordination === "ADDITIONAL_JOBS_SALARY_INCOME"
        ) {
          employee.tax_coordination.additional_employers =
            values.additional_employers;
          for (var e in employee.tax_coordination.additional_employers) {
            delete attachments[e].type;
            employee.tax_coordination.additional_employers[e].attachment =
              attachments[e];
            delete attachments[e];
            employee.tax_coordination["attachment"] = null;
          }
        }
      } else {
        employee.tax_coordination = null;
      }

      //exemption attachments
      if (employee.exemption) {
        employee.exemption.attachments = [];
        for (var k in attachments) {
          if (attachments.hasOwnProperty(k)) {
            employee.exemption.attachments.push(attachments[k]);
          }
        }
      }
    }

    //signature
    employee.signature = this.signature;

    return employee;
  };

  validate = values => {
    /*const errors = {
      employer: {
        name: "",
        address: "",
        phone_number: "",
        deduction_file_number: ""
      },
      employee: { first_name: "" }
    };
    if (!values.employee.first_name) {
      errors.employee.first_name = "Required";
    }
    return errors;*/
  };

  handleSignature(data) {
    let msg = null;
    this.signature = null;
    console.log(data ? data.length : "");
    console.log(data);
    if (!data) {
      msg = "Signature is Required";
    } else if (data.length > 5000) {
      msg = "the signature is too big";
    } else {
      this.signature = data;
    }
    this.setState({ signatureValidationMsg: msg });
  }

  render() {
    return (
      <RTL>
        <MuiThemeProvider theme={theme}>
          <div
            dir="rtl"
            className={classes.root}
            style={{ padding: 16, margin: "auto", maxWidth: 1108 }}
          >
            <CssBaseline />

            <Form
              onSubmit={this.onSubmit}
              mutators={{
                ...arrayMutators
              }}
              initialValues={{
                year: this.currentYear.toString(),
                employer: this.state.employer,
                employee: initialValues.employee,
                exemptionreasons: initialValues.exemptionreasons,
                is_additional_income: initialValues.is_additional_income,
                additional_employers: initialValues.additional_employers,
                others: initialValues.others
              }}
              validate={this.validate}
              render={({
                handleSubmit,
                form: {
                  mutators: { push },
                  reset
                },
                submitting,
                pristine,
                values,
                errors
              }) => (
                <form onSubmit={handleSubmit} noValidate>
                  <WOTSection title={texts.mainHeader}>
                    <Grid container alignItems="flex-start">
                      <WOTRadioGroup>
                        <WOTRadioButton
                          size="6"
                          label={this.currentYear}
                          name="year"
                          value={this.currentYear.toString()}
                        />
                        {this.additionalYear ? (
                          <WOTRadioButton
                            size="6"
                            label={this.additionalYear}
                            name="year"
                            value={this.additionalYear.toString()}
                          />
                        ) : null}
                      </WOTRadioGroup>
                    </Grid>
                  </WOTSection>

                  <WOTSection title={texts.sectionEmployerDetails}>
                    <WOTTextFeild
                      size="3"
                      name="employer.name"
                      label={texts.name}
                      disabled
                    />
                    <WOTTextFeild
                      size="3"
                      name="employer.address"
                      label={texts.address}
                      disabled
                    />
                    <WOTTextFeild
                      size="3"
                      name="employer.phone"
                      label={texts.phone}
                      disabled
                    />
                    <WOTTextFeild
                      size="3"
                      name="employer.deduction_file_number"
                      label={texts.deductionFileNumber}
                      disabled
                    />
                  </WOTSection>
                  <WOTSection title={texts.sectionEmployeeDetails}>
                    <WOTTextFeild
                      size="6"
                      name="employee.first_name"
                      label={texts.firstName}
                      note={texts.employeeFirstNameNote}
                      required
                      validate
                    />
                    <WOTTextFeild
                      size="6"
                      name="employee.name"
                      label={texts.lastName}
                      note={texts.employeeFirstNameNote}
                      required
                    />

                    <WOTTextFeild
                      size="6"
                      name="employee.id.number"
                      label={texts.idNumber}
                      validator={validateId}
                      required
                    />
                    <WOTGrid size="6">
                      <WOTFileUpload
                        uuid={uuid}
                        type="id"
                        action={this.uploadHandler}
                      />
                    </WOTGrid>
                    <WOTDate
                      size="6"
                      name="employee.birth_date"
                      label={texts.birthDate}
                      required={true}
                    />
                    <WOTDate
                      size="6"
                      name="employee.immigration_date"
                      label={texts.immigrationDate}
                    />
                    <WOTSearchSelect
                      size="3"
                      onChange={this.setCity}
                      label={texts.city}
                      data={appData.settlements}
                      required={true}
                    />
                    <WOTTextFeild
                      size="3"
                      name="employee.address.street"
                      label={texts.street}
                      required
                    />
                    <WOTTextFeild
                      size="3"
                      name="employee.address.house_number"
                      label={texts.houseNumber}
                      required={true}
                    />
                    <WOTTextFeild
                      size="3"
                      name="employee.address.zip_code"
                      label={texts.zipCode}
                      note={texts.zipCodeNote}
                    />
                    <WOTTextFeild
                      size="6"
                      name="employee.phone"
                      label={texts.phone}
                    />
                    <WOTTextFeild
                      size="6"
                      name="employee.mobile"
                      label={texts.mobile}
                    />
                    <WOTTextFeild
                      size="12"
                      name="employee.email"
                      label={texts.email}
                      required={true}
                      validator={validateEmail}
                    />
                    <WOTRadioGroup
                      size="3"
                      label={texts.gender}
                      error={
                        !values.employee.gender && this.state.errors.employee
                          ? this.state.errors.employee.gender
                          : false
                      }
                    >
                      <WOTRadioButton
                        label={texts.male}
                        name="employee.gender"
                        value="MALE"
                      />
                      <WOTRadioButton
                        label={texts.female}
                        name="employee.gender"
                        value="FEMALE"
                      />
                    </WOTRadioGroup>
                    <WOTRadioGroup
                      size="3"
                      label={texts.maritalStatus}
                      error={
                        !values.employee.marital_status &&
                        this.state.errors.employee
                          ? this.state.errors.employee.marital_status
                          : false
                      }
                    >
                      <WOTRadioButton
                        label={texts.single}
                        name="employee.marital_status"
                        value="BACHELOR"
                      />
                      <WOTRadioButton
                        label={texts.married}
                        name="employee.marital_status"
                        value="MARRIED"
                      />
                      <WOTRadioButton
                        label={texts.divorcee}
                        name="employee.marital_status"
                        value="DIVORCED"
                      />
                      <WOTRadioButton
                        label={texts.widower}
                        name="employee.marital_status"
                        value="WIDOWER"
                      />
                      <WOTRadioButton
                        label={texts.seperate}
                        name="employee.marital_status"
                        value="SEPARATED"
                      />
                      {values.employee &&
                      values.employee.marital_status === "SEPARATED" ? (
                        <WOTFileUpload
                          uuid={uuid}
                          type="seperate"
                          action={this.uploadHandler}
                        />
                      ) : null}
                    </WOTRadioGroup>
                    <WOTRadioGroup
                      size="2"
                      label={texts.israeliResident}
                      error={
                        !values.employee.israeli_resident &&
                        this.state.errors.employee
                          ? this.state.errors.employee.israeli_resident
                          : false
                      }
                    >
                      <WOTRadioButton
                        label={texts.yes}
                        name="employee.israeli_resident"
                        value="true"
                      />
                      <WOTRadioButton
                        label={texts.no}
                        name="employee.israeli_resident"
                        value="false"
                      />
                    </WOTRadioGroup>
                    <WOTRadioGroup
                      size="2"
                      label={texts.kibbutzMember}
                      error={
                        !values.employee.kibbutz_member &&
                        this.state.errors.employee
                          ? this.state.errors.employee.kibbutz_member
                          : false
                      }
                    >
                      <WOTRadioButton
                        label={texts.yes}
                        name="employee.kibbutz_member"
                        value="true"
                      />
                      <WOTRadioButton
                        label={texts.no}
                        name="employee.kibbutz_member"
                        value="false"
                      />
                    </WOTRadioGroup>
                    <WOTRadioGroup size="2" label={texts.healthFund}>
                      <WOTRadioButton
                        label={texts.yes}
                        name="is_health_fund"
                        value="true"
                      />
                      <WOTRadioButton
                        label={texts.no}
                        name="is_health_fund"
                        value="false"
                        onClick={event => {
                          if (event.target.checked) {
                            values.employee.health_fund = null;
                          }
                        }}
                      />
                      {values.employee && values.is_health_fund === "true" ? (
                        <WOTRadioGroup label={texts.healthFundCashierName}>
                          <WOTRadioButton
                            label={texts.healthFundCashierGeneral}
                            name="employee.health_fund"
                            value="CLALIT"
                          />
                          <WOTRadioButton
                            label={texts.healthFundCashierMaccabi}
                            name="employee.health_fund"
                            value="MACCABI"
                          />
                          <WOTRadioButton
                            label={texts.healthFundCashierUnited}
                            name="employee.health_fund"
                            value="MEUHEDET"
                          />
                          <WOTRadioButton
                            label={texts.healthFundCashierNational}
                            name="employee.health_fund"
                            value="LEUMIT"
                          />
                        </WOTRadioGroup>
                      ) : null}
                    </WOTRadioGroup>
                  </WOTSection>
                  <WOTSection title={texts.sectionChildDetails}>
                    <FieldArray name="children">
                      {({ fields }) =>
                        fields.map((name, index) => (
                          <Grid container alignItems="flex-start" key={name}>
                            <Grid item xs={12}>
                              <Tooltip title="Remove Child">
                                <CancelIcon
                                  onClick={() => fields.remove(index)}
                                  style={{ fontSize: "30px", color: "red" }}
                                ></CancelIcon>
                              </Tooltip>
                            </Grid>
                            <WOTTextFeild
                              size="4"
                              name={`${name}.name`}
                              label={texts.name}
                              required
                            />
                            <WOTTextFeild
                              size="4"
                              name={`${name}.id_number`}
                              label={texts.idNumber}
                              validator={validateId}
                              required
                            />
                            <WOTDate
                              size="4"
                              name={`${name}.birth_date`}
                              label={texts.birthDate}
                              required
                            />
                            <WOTCheckBox
                              size="2"
                              label={texts.custodyCheckBox}
                              name={`${name}.custody`}
                            />
                            <Fragment>
                              {values.children[index]
                                ? (values.children[index].custody = false)
                                : null}
                            </Fragment>

                            {values.children && values.children[index] ? (
                              values.children[index].custody ? (
                                <WOTCheckBox
                                  size="4"
                                  label={texts.allowanceCheckBox}
                                  name={`${name}.allowance`}
                                />
                              ) : (
                                (values.children[index].allowance = false)
                              )
                            ) : null}
                          </Grid>
                        ))
                      }
                    </FieldArray>
                    <Grid item xs={12}>
                      <Tooltip title={texts.addChild}>
                        <AddCircleIcon
                          onClick={() => push("children", undefined)}
                          style={{ fontSize: "30px", color: "green" }}
                        ></AddCircleIcon>
                      </Tooltip>
                    </Grid>
                  </WOTSection>
                  <WOTSection title={texts.sectionEmployerIncome}>
                    <Grid item xs={12}>
                      <FormLabel component="legend">
                        {texts.employerIncomeAccept}
                      </FormLabel>
                    </Grid>
                    <WOTCheckBox
                      size="4"
                      label={texts.monthlyIncome}
                      name="employee.current_employer_income.monthly_income"
                      onClick={this.incrementIncomeCounter}
                    />
                    <WOTCheckBox
                      size="4"
                      label={texts.additionalIncome}
                      name="employee.current_employer_income.additional_income"
                      onClick={event => {
                        this.incrementIncomeCounter(event);
                        this.setAdditionalIncome(event, values);
                      }}
                    />
                    <WOTCheckBox
                      size="4"
                      label={texts.partialIncome}
                      name="employee.current_employer_income.partial_income"
                      onClick={this.incrementIncomeCounter}
                    />
                    <WOTCheckBox
                      size="4"
                      label={texts.dailyIncome}
                      name="employee.current_employer_income.daily_income"
                      onClick={this.incrementIncomeCounter}
                    />
                    <WOTCheckBox
                      size="4"
                      label={texts.allowance}
                      name="employee.current_employer_income.allowance"
                    />
                    <WOTCheckBox
                      size="4"
                      label={texts.scholarship}
                      name="employee.current_employer_income.scholarship"
                    />
                    {this.differentIncomeCounter > 1 ? (
                      <WOTMessage
                        type="warning"
                        title={texts.incomeValidation}
                      />
                    ) : null}
                    {values.employee &&
                    values.employee.current_employer_income
                      .additional_income ? (
                      <WOTMessage
                        type="error"
                        title={texts.incomeAnotherSalaryFullCaution}
                      />
                    ) : null}
                    <WOTDate
                      size="12"
                      name="employee.current_employer_income.start_date"
                      label={texts.incomeTaxYearDateCommencement}
                      required
                    />
                  </WOTSection>
                  <WOTSection title={texts.sectionOtherIncomeDetails}>
                    <Grid container alignItems="flex-start">
                      <WOTRadioGroup
                        labelStyle={{ paddingBottom: 20 }}
                        label={texts.haveOtherIncomeQn}
                      >
                        <WOTRadioButton
                          size="12"
                          label={texts.noOtherIncome}
                          name="is_additional_income"
                          value="false"
                          disabled={
                            values.employee.current_employer_income
                              .additional_income
                          }
                        />
                        <WOTRadioButton
                          size="12"
                          label={texts.additionalIncomeAsBelow}
                          name="is_additional_income"
                          value="true"
                        />
                      </WOTRadioGroup>
                    </Grid>
                    {values.is_additional_income === "true" ? (
                      <Grid container>
                        <WOTGrid item size="12">
                          <FormLabel component="legend">
                            {texts.additionalIncomeBreakDown}
                          </FormLabel>
                        </WOTGrid>
                        <WOTCheckBox
                          size="4"
                          label={texts.monthlyIncome}
                          name="employee.additional_income.monthly_income"
                        />
                        <WOTCheckBox
                          size="4"
                          label={texts.additionalIncome}
                          name="employee.additional_income.additional_income"
                        />
                        <WOTCheckBox
                          size="4"
                          label={texts.partialIncome}
                          name="employee.additional_income.partial_income"
                        />
                        <WOTCheckBox
                          size="4"
                          label={texts.dailyIncome}
                          name="employee.additional_income.daily_income"
                        />
                        <WOTCheckBox
                          size="4"
                          label={texts.allowance}
                          name="employee.additional_income.allowance"
                        />
                        <WOTCheckBox
                          size="4"
                          label={texts.scholarship}
                          name="employee.additional_income.scholarship"
                        />
                        <WOTCheckBox
                          size="4"
                          label={texts.additionalIncomeFromOtherSource}
                          name="employee.additional_income.is_additional_income_source"
                          required
                        />
                        {values.employee.additional_income
                          .is_additional_income_source ? (
                          <WOTTextFeild
                            size="12"
                            name="employee.additional_income.additional_income_source"
                            label={texts.additionalIncomeFromOtherSourceDetails}
                          />
                        ) : null}
                        <WOTRadioGroup
                          label={texts.credits}
                          error={
                            !values.employee.gender &&
                            this.state.errors.employee &&
                            this.state.errors.employee.additional_income
                              ? this.state.errors.employee.additional_income
                                  .utilize_additional_credits
                              : null
                          }
                        >
                          <WOTRadioButton
                            size="12"
                            label={texts.likeToRecieveCreditBasedOnSectionD}
                            name="employee.additional_income.utilize_additional_credits"
                            value="true"
                          />
                          <WOTRadioButton
                            size="12"
                            label={texts.recievingCreditsFromOthers}
                            name="employee.additional_income.utilize_additional_credits"
                            value="false"
                          />
                        </WOTRadioGroup>
                        <Grid item size="12">
                          <FormLabel component="legend">
                            {texts.provisions}
                          </FormLabel>
                        </Grid>
                        <WOTCheckBox
                          size="12"
                          label={texts.provisionsNotRetiringForTrainingFundMsg}
                          name="employee.additional_income.advanced_study_fund_allowance"
                        />
                        <WOTCheckBox
                          size="12"
                          label={
                            texts.provisionsNotSettingAsideForCompensationMsg
                          }
                          name="employee.additional_income.insurances_allowance"
                        />
                      </Grid>
                    ) : null}
                  </WOTSection>
                  {values.employee.marital_status === "MARRIED" ? (
                    <WOTSection title={texts.sectionSpouseDetails}>
                      <WOTTextFeild
                        size="6"
                        name="employee.spouse.first_name"
                        label={texts.firstName}
                        note={texts.employeeFirstNameNote}
                        required
                      />
                      <WOTTextFeild
                        size="6"
                        name="employee.spouse.name"
                        label={texts.lastName}
                        note={texts.employeeFirstNameNote}
                        required
                      />
                      <WOTGrid>
                        <WOTTextFeild
                          size="6"
                          name="employee.spouse.id_number"
                          label={texts.idNumber}
                          validator={validateId}
                          required
                        />
                      </WOTGrid>
                      <WOTDate
                        size="4"
                        name="employee.spouse.birth_date"
                        label={texts.birthDate}
                        required
                      />
                      <WOTDate
                        size="4"
                        name="employee.spouse.immigration_date"
                        label={texts.immigrationDate}
                      />
                      <WOTRadioGroup size="4" label={texts.spouseIncome}>
                        <WOTRadioButton
                          size="12"
                          label={texts.spouseNoIncome}
                          name="employee.spouse.is_salaried"
                          value="false"
                        />
                        <WOTRadioButton
                          size="12"
                          label={texts.spouseHasIncome}
                          name="employee.spouse.is_salaried"
                          value="true"
                        />
                        {values.employee.spouse.is_salaried === "true" ? (
                          <div>
                            {values.employee.spouse.is_salaried === "true" &&
                            !values.employee.spouse.income_type ? (
                              <Typography variant="body2" color="error">
                                {texts.spouseSalariedValidation}
                              </Typography>
                            ) : null}
                            <WOTCheckBoxGroup label={texts.spouseTypeOfIncome}>
                              <WOTCheckBox
                                size="12"
                                label={texts.spouseWorkPensionBusinesIncome}
                                name="employee.spouse.income_type.WORK_OR_ALLOWANCE"
                                required
                              />
                              <WOTCheckBox
                                size="12"
                                label={texts.spouseOtherIncome}
                                name="employee.spouse.income_type.DIFFERENT_INCOME"
                                sectionChangesDuringYear
                                required
                              />
                            </WOTCheckBoxGroup>
                          </div>
                        ) : (
                          (values.employee.spouse.income_type = null)
                        )}
                      </WOTRadioGroup>
                    </WOTSection>
                  ) : (
                    <WOTSection title={texts.sectionSpouseDetails}>
                      <WOTTitle
                        backgroundColor="orange"
                        title={texts.onlyMarriedMsg}
                      />
                    </WOTSection>
                  )}
                  <WOTSection title={texts.sectionChangesDuringYear}>
                    <WOTTitle
                      backgroundColor="orange"
                      title={texts.sectionChangesDuringYearMsg}
                    />
                  </WOTSection>
                  {values.employee.additional_income
                    .utilize_additional_credits === null ||
                  values.employee.additional_income
                    .utilize_additional_credits === "true" ? (
                    <WOTSection title={texts.sectionTaxExemption}>
                      <WOTBoxWrapper>
                        {/*1 */}
                        {values.employee.israeli_resident === "true" ? (
                          <WOTCheckBox
                            size="12"
                            label={texts.residentOfIsraelExemption}
                            name="employee.israeli_resident"
                            disabled
                          ></WOTCheckBox>
                        ) : (
                          <WOTCheckBox
                            size="12"
                            label={texts.residentOfIsraelExemption}
                            name="others.ISRAELI_RESIDENCE"
                            disabled
                          />
                        )}
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        {/*2 */}
                        <WOTCheckBox
                          size="12"
                          label={texts.permanentBlindExemption}
                          name="exemptionreasons.PERMANENT_DISABILITY"
                        />
                        {values.exemptionreasons.PERMANENT_DISABILITY ? (
                          <WOTGrid>
                            <Typography variant="body2" color="textPrimary">
                              {texts.blindCertificateIssuedAfter}
                            </Typography>
                            <WOTFileUpload
                              uuid={uuid}
                              type="DISABILITY_CONFIRMATION"
                              action={this.uploadHandler}
                            />
                            {values.is_additional_income !== "false" ? (
                              <WOTMessage
                                type="error"
                                title={texts.blindAdditionalIncomeCautionMsg}
                              />
                            ) : null}
                          </WOTGrid>
                        ) : null}
                      </WOTBoxWrapper>
                      <Paper style={{ width: "100%", padding: 20, margin: 10 }}>
                        {/*3 */}
                        <WOTCheckBox
                          size="12"
                          label={texts.residentOfEzraExemption}
                          name="exemptionreasons.CREDITED_SETTLEMENT"
                        />
                        {values.exemptionreasons.CREDITED_SETTLEMENT ? (
                          <Grid container>
                            {}
                            <WOTDate
                              size="4"
                              name="others.settlement_since"
                              label="{texts.settlementsince}"
                              required={true}
                            />
                            <WOTSearchSelect
                              size="3"
                              onChange={this.setCreditedSettlement}
                              label={texts.settlement}
                              data={appData.credited_settlements}
                              required={true}
                            />
                            <WOTGrid size="4">
                              <Typography
                                style={{ paddingRight: 10 }}
                                variant="body1"
                                color="textSecondary"
                              >
                                {texts.approvalOfAuthority}
                              </Typography>
                              <WOTFileUpload
                                uuid={uuid}
                                type="CREDITED_SETTLEMENT_AUTHORITY_CONFIRMATION"
                                action={this.uploadHandler}
                              />
                            </WOTGrid>
                          </Grid>
                        ) : null}
                      </Paper>
                      <WOTBoxWrapper>
                        {/*4 */}
                        <WOTCheckBox
                          size="12"
                          label={texts.newImmigrantOrResidentExemption}
                          name="exemptionreasons.IMMIGRANT_OR_RETURNING_RESIDENT"
                        />
                        {values.exemptionreasons
                          .IMMIGRANT_OR_RETURNING_RESIDENT ? (
                          <Grid container>
                            <WOTRadioGroup
                              size="4"
                              label={texts.immigrant_or_returning_resident}
                              error={
                                !values.others
                                  .immigrant_or_returning_resident &&
                                this.state.errors.others
                                  ? this.state.errors.others
                                      .immigrant_or_returning_resident
                                  : null
                              }
                            >
                              <WOTRadioButton
                                label={texts.newImmigrant}
                                name="others.immigrant_or_returning_resident"
                                value="true"
                              />
                              <WOTRadioButton
                                label={texts.resident}
                                name="others.immigrant_or_returning_resident"
                                value="false"
                              />
                            </WOTRadioGroup>
                            <WOTDate
                              size="4"
                              name="others.immigrant_or_returning_resident_since"
                              label={
                                texts.immigrant_or_returning_resident_since
                              }
                              required={true}
                            />
                            <WOTGrid size="4">
                              {values.employee.exemption
                                .immigrant_or_returning_resident === "false" ? (
                                <WOTFileUpload
                                  style={{ paddingTop: 20 }}
                                  uuid={uuid}
                                  type="IMMIGRANT_OR_RETURNING_RESIDENT_CONFIRMATION"
                                  action={this.uploadHandler}
                                />
                              ) : null}
                            </WOTGrid>
                            <WOTGrid size="12">
                              <WOTDate
                                name="others.immigrant_or_returning_resident_no_income_until"
                                label={
                                  texts.immigrant_or_returning_resident_no_income_until_title
                                }
                                required={true}
                                note={texts.eligibilityPeriodContactNoteMsg}
                              />
                            </WOTGrid>
                          </Grid>
                        ) : null}
                      </WOTBoxWrapper>

                      <WOTBoxWrapper>
                        {values.employee.marital_status !== "MARRIED"
                          ? (values.exemptionreasons.SPOUSE_WITHOUT_INCOME = false)
                          : null}
                        {/*5 */}
                        <WOTCheckBox
                          size="12"
                          label={texts.spouseWithoutIncomeExemption}
                          name="exemptionreasons.SPOUSE_WITHOUT_INCOME"
                          note={texts.spouseWithoutIncomeNote}
                          disabled={
                            values.employee.marital_status !== "MARRIED"
                          }
                        />
                        {values.exemptionreasons.SPOUSE_WITHOUT_INCOME ? (
                          <Grid container>
                            <WOTGrid>
                              <Typography
                                style={{ paddingRight: 10 }}
                                variant="body2"
                                color="textPrimary"
                              >
                                {texts.spouseWithoutIncomeMsg}
                              </Typography>
                              <WOTFileUpload
                                uuid={uuid}
                                type="EMPLOYEE_OR_SPOUSE_DISABILITY_CONFIRMATION"
                                action={this.uploadHandler}
                              />
                            </WOTGrid>
                          </Grid>
                        ) : null}
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        {values.employee.marital_status === "MARRIED" ||
                        !(
                          values.children &&
                          JSON.stringify(values.children).includes(
                            '"allowance":true'
                          )
                        )
                          ? (values.exemptionreasons.SEPARATED_SINGLE_PARENT = false)
                          : null}
                        {/*6 */}
                        <WOTCheckBox
                          size="12"
                          label={texts.singleParentExemption}
                          name="exemptionreasons.SEPARATED_SINGLE_PARENT"
                          note={texts.singleParentNote}
                          disabled={
                            values.employee.marital_status === "MARRIED" ||
                            !(
                              this.isValidParent &&
                              JSON.stringify(values.children).includes(
                                '"allowance":true'
                              )
                            )
                          }
                        />
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        <Fragment>
                          {(this.isValidParent = validParent(values.children))}

                          {
                            (values.exemptionreasons.CHILDREN_IN_MY_CUSTODY =
                              !this.isValidParent ||
                              !(
                                (values.employee.gender === "FEMALE" &&
                                  values.employee.marital_status ===
                                    "MARRIED") ||
                                (values.employee.marital_status !== "MARRIED" &&
                                  JSON.stringify(
                                    values.children ? values.children : ""
                                  ).includes('"allowance":true'))
                              )
                                ? false
                                : values.exemptionreasons
                                    .CHILDREN_IN_MY_CUSTODY)
                          }
                        </Fragment>
                        {/*7 */}
                        <WOTCheckBox
                          size="12"
                          label={texts.childrenExemption}
                          name="exemptionreasons.CHILDREN_IN_MY_CUSTODY"
                          note={texts.childrenNote}
                          disabled={
                            !this.isValidParent ||
                            !(
                              (values.employee.gender === "FEMALE" &&
                                values.employee.marital_status === "MARRIED") ||
                              (values.employee.marital_status !== "MARRIED" &&
                                JSON.stringify(
                                  values.children ? values.children : ""
                                ).includes('"allowance":true'))
                            )
                          }
                        />

                        {values.exemptionreasons.SEPARATED_SINGLE_PARENT &&
                        !values.exemptionreasons.CHILDREN_IN_MY_CUSTODY ? (
                          <Typography variant="body2" color="error">
                            {texts.singleParentExemption}
                          </Typography>
                        ) : null}
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        <Fragment>
                          {
                            (this.isChildNotInCustody = childNotInCustody(
                              values.children
                            ))
                          }

                          {
                            (values.exemptionreasons.MY_TODDLERS =
                              !this.isValidParent ||
                              !(
                                (values.employee.gender === "MALE" &&
                                  values.employee.marital_status ===
                                    "MARRIED") ||
                                (values.employee.gender === "FEMALE" &&
                                  values.employee.marital_status !==
                                    "MARRIED" &&
                                  this.isChildNotInCustody)
                              )
                                ? false
                                : values.exemptionreasons.MY_TODDLERS)
                          }
                        </Fragment>
                        {/*8 */}
                        <WOTCheckBox
                          size="12"
                          label={texts.toddlerChildrenExemption}
                          name="exemptionreasons.MY_TODDLERS"
                          note={texts.toddlerChildrenNote}
                          disabled={
                            !this.isValidParent ||
                            !(
                              (values.employee.gender === "MALE" &&
                                values.employee.marital_status === "MARRIED") ||
                              (values.employee.gender === "FEMALE" &&
                                values.employee.marital_status !== "MARRIED" &&
                                this.isChildNotInCustody)
                            )
                          }
                        />
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        {/*9 */}
                        <Fragment>
                          {
                            (values.exemptionreasons.SINGLE_PARENT =
                              !this.isValidParent ||
                              !(
                                values.exemptionreasons
                                  .CHILDREN_IN_MY_CUSTODY ||
                                values.exemptionreasons.MY_TODDLERS
                              )
                                ? false
                                : values.exemptionreasons.SINGLE_PARENT)
                          }
                        </Fragment>
                        <WOTCheckBox
                          size="12"
                          label={texts.singleParentToChildrenExemption}
                          name="exemptionreasons.SINGLE_PARENT"
                          disabled={
                            !this.isValidParent ||
                            !(
                              values.exemptionreasons.CHILDREN_IN_MY_CUSTODY ||
                              values.exemptionreasons.MY_TODDLERS
                            )
                          }
                        />
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        {/*10 */}
                        <WOTCheckBox
                          size="12"
                          label={texts.childrenNotInPossessionExemption}
                          name="exemptionreasons.CHILD_SUPPORT"
                          note={texts.childrenNotInPossessionNote}
                          disabled={
                            !this.isValidParent || !this.isChildNotInCustody
                          }
                        />
                        <Fragment>
                          {values.exemptionreasons.CHILD_SUPPORT ? (
                            <Fragment>
                              <Typography variant="body2" color="textPrimary">
                                {texts.childrenNotInPossessionProofMsg}
                              </Typography>
                              <WOTFileUpload
                                uuid={uuid}
                                type="CHILD_SUPPORT_VERDICT"
                                action={this.uploadHandler}
                              />
                            </Fragment>
                          ) : null}
                        </Fragment>
                      </WOTBoxWrapper>

                      <WOTBoxWrapper>
                        {/*11 */}
                        <Fragment>
                          {
                            (values.exemptionreasons.DISABLED_CHILDREN = this
                              .isValidParent
                              ? values.exemptionreasons.DISABLED_CHILDREN
                              : false)
                          }
                        </Fragment>
                        <WOTCheckBox
                          size="12"
                          label={texts.disabledChildExemption}
                          name="exemptionreasons.DISABLED_CHILDREN"
                          note={texts.disabledChildNote}
                          disabled={!this.isValidParent}
                        />
                        <Fragment>
                          {values.exemptionreasons.DISABLED_CHILDREN ? (
                            <Fragment>
                              <Typography variant="body2" color="textPrimary">
                                {texts.disabledChildProofMsg}
                              </Typography>
                              <WOTFileUpload
                                uuid={uuid}
                                type="DISABLED_CHILDREN_NATIONAL_INSURANCE_CONFIRM"
                                action={this.uploadHandler}
                              />
                            </Fragment>
                          ) : null}
                        </Fragment>
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        {/*12 */}
                        <Fragment>
                          {
                            (values.exemptionreasons.ALIMONY =
                              values.employee.marital_status === "MARRIED"
                                ? values.exemptionreasons.ALIMONY
                                : false)
                          }
                        </Fragment>
                        <WOTCheckBox
                          size="12"
                          label={texts.formerSpousesExemption}
                          name="exemptionreasons.ALIMONY"
                          note={texts.formerSpousesNote}
                          disabled={
                            values.employee.marital_status !== "MARRIED"
                          }
                        />
                        <Fragment>
                          {values.exemptionreasons.ALIMONY ? (
                            <Fragment>
                              <Typography variant="body2" color="textPrimary">
                                {texts.formerSpousePaymentProofMsg}
                              </Typography>
                              <WOTFileUpload
                                uuid={uuid}
                                type="ALIMONY_VERDICT"
                                action={this.uploadHandler}
                              />
                            </Fragment>
                          ) : null}
                        </Fragment>
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        {/*13 */}
                        <Fragment>
                          {
                            (this.isYoungAge = youngAge(
                              values.employee.birth_date,
                              values.employee.spouse
                                ? values.employee.spouse.birth_date
                                : null
                            ))
                          }
                        </Fragment>
                        <WOTCheckBox
                          size="12"
                          label={texts.marriageAgeLessExemption}
                          name="exemptionreasons.YOUNG_AGE"
                          disabled={!this.isYoungAge}
                        />
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        {/*14 */}
                        <WOTCheckBox
                          size="12"
                          label={texts.dischargedSoldierExemption}
                          name="exemptionreasons.DISCHARGED_SERVICE"
                        />
                        <Fragment>
                          {values.exemptionreasons.DISCHARGED_SERVICE ? (
                            <Grid container>
                              <WOTDate
                                size="4"
                                name="others.start_service"
                                label={texts.dateOfCommencement}
                                required={true}
                              />
                              <WOTDate
                                size="4"
                                name="others.end_service"
                                label={texts.serviceEndDate}
                                required={true}
                              />
                              <WOTGrid size="4">
                                <Typography variant="body2" color="textPrimary">
                                  {texts.certificationOfRelease}
                                </Typography>
                                <WOTFileUpload
                                  uuid={uuid}
                                  type="DISCHARGED_SERVICE_CONFIRMATION"
                                  action={this.uploadHandler}
                                />
                              </WOTGrid>
                            </Grid>
                          ) : null}
                        </Fragment>
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        {/*15 */}
                        <WOTCheckBox
                          size="12"
                          label={texts.studiesExemption}
                          name="exemptionreasons.GRADUATED_STUDIES"
                        />
                        <Fragment>
                          {values.exemptionreasons.GRADUATED_STUDIES ? (
                            <Fragment>
                              <Typography variant="body2" color="textPrimary">
                                {texts.statementOnForm119}
                              </Typography>
                              <WOTFileUpload
                                uuid={uuid}
                                type="GRADUATED_STUDIES_FORM119_AFFIDAVIT"
                                action={this.uploadHandler}
                              />
                              <Typography variant="body1" color="textSecondary">
                                {texts.form119Note}
                              </Typography>
                            </Fragment>
                          ) : null}
                        </Fragment>
                      </WOTBoxWrapper>
                    </WOTSection>
                  ) : (
                    <WOTSection title={texts.sectionTaxExemption}>
                      <WOTTitle
                        backgroundColor="orange"
                        title={texts.sectionTaxExemptionNotApplicableMsg}
                      />
                    </WOTSection>
                  )}
                  <WOTSection title={texts.sectionTaxCoordination}>
                    {/*15 */}
                    <WOTCheckBox
                      size="12"
                      label={texts.attachEditTaxCoordination}
                      name="others.is_tax_coordination"
                    ></WOTCheckBox>
                    {values.others.is_tax_coordination ? (
                      <Fragment>
                        <WOTRadioGroup>
                          <WOTRadioButton
                            size="12"
                            label={
                              texts.noIncomeFromBeginningOfYearTillThisEmployer
                            }
                            name="others.tax_coordination"
                            value="NO_INCOME_UNTIL_STARTING_CURRENT_WORK"
                          />
                          <WOTRadioButton
                            size="12"
                            label={texts.haveAddlSalary}
                            name="others.tax_coordination"
                            value="ADDITIONAL_JOBS_SALARY_INCOME"
                            onClick={() => {
                              if (
                                !values.additional_employers ||
                                values.additional_employers.length === 0
                              ) {
                                push("additional_employers", undefined);
                              }
                            }}
                          />
                          <WOTRadioButton
                            size="12"
                            label={texts.hasAssessmentOfficerApproval}
                            name="others.tax_coordination"
                            value="INCOME_TAX_ASSESSOR_APPROVAL"
                          />
                        </WOTRadioGroup>
                        {values.others.tax_coordination ===
                        "NO_INCOME_UNTIL_STARTING_CURRENT_WORK" ? (
                          <Fragment>
                            <Typography variant="body2" color="textPrimary">
                              {texts.taxCoordinationNoIncomeProof}
                            </Typography>

                            <WOTFileUpload
                              uuid={uuid}
                              type="tax_coordination"
                              action={this.uploadHandler}
                            />
                            <Typography variant="body2" color="textSecondary">
                              {texts.taxCoordinationNoIncomeNote}
                            </Typography>
                          </Fragment>
                        ) : null}

                        {values.others.tax_coordination ===
                        "INCOME_TAX_ASSESSOR_APPROVAL" ? (
                          <Fragment>
                            <Typography variant="body2" color="textPrimary">
                              {texts.taxCoordinationTaxAccessorApproval}
                            </Typography>

                            <WOTFileUpload
                              uuid={uuid}
                              type="tax_coordination"
                              action={this.uploadHandler}
                            />
                          </Fragment>
                        ) : null}

                        <FieldArray name="additional_employers">
                          {({ fields }) =>
                            fields.map((name, index) => (
                              <Fragment key={name}>
                                {values.others.tax_coordination ===
                                "ADDITIONAL_JOBS_SALARY_INCOME" ? (
                                  <Grid
                                    container
                                    alignItems="flex-start"
                                    key={name}
                                  >
                                    <Grid item xs={12}>
                                      <Tooltip title="Remove Employer">
                                        <CancelIcon
                                          onClick={() => fields.remove(index)}
                                          style={{
                                            fontSize: "30px",
                                            color: "red",
                                            margin: "15px"
                                          }}
                                        ></CancelIcon>
                                      </Tooltip>
                                    </Grid>
                                    <WOTTextFeild
                                      size="4"
                                      name={`${name}.name`}
                                      label={texts.name}
                                      required
                                    />
                                    <WOTTextFeild
                                      size="4"
                                      name={`${name}.address`}
                                      label={texts.address}
                                      required
                                    />
                                    <WOTTextFeild
                                      size="4"
                                      name={`${name}.deduction_file_number`}
                                      label={texts.deductionFileNumber}
                                      validator={value =>
                                        isNaN(value) || value.length !== 9
                                          ? "Not a valid file Number"
                                          : null
                                      }
                                      required
                                    />
                                    <WOTRadioGroup
                                      error={
                                        values.additional_employers[index] &&
                                        !values.additional_employers[index]
                                          .income_type
                                      }
                                    >
                                      <WOTRadioButton
                                        size="12"
                                        label={texts.working}
                                        name={`${name}.income_type`}
                                        value="WORK"
                                      />
                                      <WOTRadioButton
                                        size="12"
                                        label={texts.allowance}
                                        name={`${name}.income_type`}
                                        value="ALLOWANCE"
                                      />
                                      <WOTRadioButton
                                        size="12"
                                        label={texts.scholarship}
                                        name={`${name}.income_type`}
                                        value="SCHOLARSHIP"
                                      />
                                      <WOTRadioButton
                                        size="12"
                                        label={texts.other}
                                        name={`${name}.income_type`}
                                        value="OTHER"
                                      />
                                    </WOTRadioGroup>
                                    <WOTTextFeild
                                      size="4"
                                      name={`${name}.total_monthly_salary`}
                                      label={texts.monthlyIncome}
                                      required
                                      validator={value =>
                                        !value || isNaN(value)
                                          ? "Not a valid Number"
                                          : null
                                      }
                                    />
                                    <WOTTextFeild
                                      size="4"
                                      name={`${name}.deducted_tax`}
                                      label={texts.taxDeducted}
                                      required
                                      validator={value =>
                                        !value || isNaN(value)
                                          ? "Not a valid Number"
                                          : null
                                      }
                                    />
                                    <WOTGrid>
                                      <Typography
                                        variant="body2"
                                        color="textPrimary"
                                      >
                                        {texts.salaryProofMsg}
                                      </Typography>
                                      <WOTFileUpload
                                        uuid={uuid}
                                        type={index}
                                        action={this.uploadHandler}
                                      />
                                    </WOTGrid>
                                  </Grid>
                                ) : null}
                              </Fragment>
                            ))
                          }
                        </FieldArray>
                        {values.others.tax_coordination ===
                        "ADDITIONAL_JOBS_SALARY_INCOME" ? (
                          <Grid item xs={12}>
                            <Tooltip title="Add Employer">
                              <AddCircleIcon
                                onClick={() => {
                                  if (
                                    values.additional_employers &&
                                    values.additional_employers.length < 3
                                  ) {
                                    push("additional_employers", undefined);
                                  }
                                }}
                                style={{
                                  fontSize: "30px",
                                  color: "green",
                                  margin: "15px"
                                }}
                              ></AddCircleIcon>
                            </Tooltip>
                          </Grid>
                        ) : null}
                      </Fragment>
                    ) : null}
                  </WOTSection>
                  <WOTSection title={texts.sectionDisclaimer}>
                    <WOTBoxWrapper>
                      <Typography variant="subtitle2" paragraph gutterBottom>
                        <b>
                          אני מצהיר/ה כי הפרטים שמסרתי בטופס זה הינם מלאים
                          ונכונים. ידוע לי שהשמטה או מסירת פרטים לא נכונים הינה
                          עבירה על פקודת מס הכנסה.
                          <br />
                          אני מתחייב/ת להודיע למעביד על כל שינוי שיחול בפרטיי
                          האישיים ובפרטים דלעיל תוך שבוע ימים מתאריך השינוי.
                        </b>
                        <br />
                        חתימת המבקש/ת
                      </Typography>
                      <WOTSignature onDraw={this.handleSignature} />

                      <ValidationMsg msg={this.state.signatureValidationMsg} />
                    </WOTBoxWrapper>
                  </WOTSection>

                  <Grid container alignItems="flex-start" spacing={2}>
                    <Grid item size="3" style={{ marginTop: 16 }}>
                      <Button
                        type="button"
                        variant="contained"
                        onClick={reset}
                        disabled={submitting || pristine}
                      >
                        Reset
                      </Button>
                    </Grid>
                    <Grid item size="3" style={{ marginTop: 16 }}>
                      <Button
                        variant="contained"
                        color="primary"
                        type="submit"
                        disabled={submitting}
                      >
                        Submit
                      </Button>
                    </Grid>
                  </Grid>
                  <span
                    style={{
                      display: "block",
                      wordWrap: "break-word"
                    }}
                  >
                    "others :"{JSON.stringify(values.others)}
                    "additional_employers :"
                    {JSON.stringify(values.additional_employers)}
                    "additional_employers :"
                    {JSON.stringify(values.children)}
                  </span>
                </form>
              )}
            />
          </div>
        </MuiThemeProvider>
      </RTL>
    );
  }
}

export default Form101;
