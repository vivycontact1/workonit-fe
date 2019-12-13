import React, { Component } from "react";
import { Form, Field } from "react-final-form";
import { TextField } from "final-form-material-ui";
import RTL from "../utils/RTL.js";
import SignaturePad from "react-signature-canvas";
import SignatureStyles from "./../css/signature.css";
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
  FormLabel
} from "@material-ui/core";
import { theme, classes } from "../utils/Constants.js";
import { texts } from "../data/WOTApplicationTexts.js";

import WOTTextFeild from "../custom/WOTTextField.js";
import WOTRadioButton from "../custom/WOTRadioButton.js";
import WOTDate from "../custom/WOTDate.js";
import WOTSelect from "../custom/WOTSelect.js";
import WOTSection from "../custom/WOTSection.js";
import WOTTitle from "../custom/WOTTitle.js";
import WOTRadioGroup from "../custom/WOTRadioGroup.js";
import WOTCheckBox from "../custom/WOTCheckBox.js";
import WOTBoxWrapper from "../custom/WOTBoxWrapper.js";
import WOTMessage from "../custom/WOTMessage.js";
import WOTGrid from "../custom/WOTGrid.js";
import WOTFileUpload from "../custom/WOTFileUpload.js";
import { validateEmail } from "../utils/Constants.js";
import RestService from "../services/RestService.js";

const uuid = window.location.pathname.split("form101/").pop();

class Form101 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      values: [],
      fileAttachments: { id: null, seperate: null },
      employer: null,
      currentYear: "",
      additionalYear: ""
    };
    this.restService = new RestService();
    this.signature = {};
    /*file upload usage*/
    this.uploadHandler = this.uploadHandler.bind(this);
    //this.seperatedUploadHandler = this.seperatedUploadHandler.bind(this);

    /* for validations */

    /* load default backend data */
    this.differentIncomeCounter = 0;
  }

  componentDidMount() {
    this.loadEmployerData();
    this.loadYear();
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

  uploadHandler(attachmentType, fileObject) {
    this.setState({
      fileAttachments: { attachmentType: fileObject }
    });
  }

  onSubmit = async values => {
    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
    await sleep(300);
    window.alert(JSON.stringify(values, 0, 2));
    //set values from file uploads
    values.employee.id.attachment.type = this.state.idAttachment.type;
    values.employee.id.attachment.file_name = this.state.idAttachment.file_name;
    values.employee.id.attachment.signed_object = this.state.idAttachment.signed_object;
    window.alert(JSON.stringify(values, 0, 2));
  };

  onChange = async values => {
    values.employee.id.attachment.type = this.state.idAttachment.type;
    values.employee.id.attachment.file_name = this.state.idAttachment.file_name;
    values.employee.id.attachment.signed_object = this.state.idAttachment.signed_object;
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

  clear = () => {
    console.log(this.state.values);
    console.log(this.state.values.imageData);
    // this.state.values.imageData = null;
    this.setState({ values: { imageData: null } });
    console.log(this.state.values.imageData);
    this.signature.clear();
  };

  handleEnd = data => {
    console.log(this.signature.isEmpty());
    console.log(this.signature.toDataURL());
    this.setState({ values: { imageData: this.signature.toDataURL() } });
    //this.setState({ values: { imageData: this.signature.toDataURL() } });
  };

  loadYear() {
    let d = new Date();
    this.setState({ currentYear: d.getFullYear() });
    if (d.getMonth() === 11) {
      this.setState({ additionalYear: d.getFullYear() + 1 });
    } else if (d.getMonth() === 0) {
      this.setState({ additionalYear: d.getFullYear() - 1 });
    }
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
                year: this.state.currentYear.toString(),
                employer: this.state.employer,
                employee: initialValues.employee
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
                values
              }) => (
                <form onSubmit={handleSubmit} noValidate>
                  <WOTSection title={texts.mainHeader}>
                    <Grid container alignItems="flex-start">
                      <WOTRadioGroup>
                        <WOTRadioButton
                          size="6"
                          label={this.state.currentYear}
                          name="year"
                          value={this.state.currentYear.toString()}
                        />
                        {this.state.additionalYear ? (
                          <WOTRadioButton
                            size="6"
                            label={this.state.additionalYear}
                            name="year"
                            value={this.state.additionalYear.toString()}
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
                    <WOTSelect
                      size="3"
                      name="employee.address.city"
                      label={texts.city}
                      data={appData.cities}
                      required={true}
                    />
                    <WOTSelect
                      size="3"
                      name="employee.address.street"
                      label={texts.street}
                      data={appData.streets}
                      required={true}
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
                    <WOTRadioGroup size="3" label={texts.gender}>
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
                    <WOTRadioGroup size="3" label={texts.maritalStatus}>
                      <WOTRadioButton
                        label={texts.single}
                        name="employee.marital_status"
                        value="SINGLE"
                      />
                      <WOTRadioButton
                        label={texts.married}
                        name="employee.marital_status"
                        value="MARRIED"
                      />
                      <WOTRadioButton
                        label={texts.divorcee}
                        name="employee.marital_status"
                        value="DIVORCEE"
                      />
                      <WOTRadioButton
                        label={texts.widower}
                        name="employee.marital_status"
                        value="WIDOWER"
                      />
                      <WOTRadioButton
                        label={texts.seperate}
                        name="employee.marital_status"
                        value="SEPERATE"
                      />
                      {values.employee &&
                      values.employee.marital_status === "SEPERATE" ? (
                        <WOTFileUpload
                          uuid={uuid}
                          type="seperate"
                          action={this.uploadHandler}
                        />
                      ) : null}
                    </WOTRadioGroup>
                    <WOTRadioGroup size="2" label={texts.israeliResident}>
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
                    <WOTRadioGroup size="2" label={texts.kibbutzMember}>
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
                        name="employee.hmo_member"
                        value="true"
                      />
                      <WOTRadioButton
                        label={texts.no}
                        name="employee.hmo_member"
                        value="false"
                      />
                      {values.employee &&
                      values.employee.hmo_member === "true" ? (
                        <WOTRadioGroup label={texts.healthFundCashierName}>
                          <WOTRadioButton
                            label={texts.healthFundCashierGeneral}
                            name="employee.health_fund"
                            value="GENERAL"
                          />
                          <WOTRadioButton
                            label={texts.healthFundCashierMaccabi}
                            name="employee.health_fund"
                            value="MACCABI"
                          />
                          <WOTRadioButton
                            label={texts.healthFundCashierUnited}
                            name="employee.health_fund"
                            value="UNITED"
                          />
                          <WOTRadioButton
                            label={texts.healthFundCashierNational}
                            name="employee.health_fund"
                            value="NATIONAL"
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
                                  style={{ fontSize: "50px", color: "red" }}
                                ></CancelIcon>
                              </Tooltip>
                            </Grid>
                            <WOTTextFeild
                              size="4"
                              name={`employee.${name}.name`}
                              label={texts.name}
                            />
                            <WOTTextFeild
                              size="4"
                              name={`employee.${name}.idNumber`}
                              label={texts.idNumber}
                            />
                            <WOTDate
                              size="4"
                              name={`employee.${name}.birth_date`}
                              label={texts.birthDate}
                            />
                            <WOTCheckBox
                              size="2"
                              label={texts.custodyCheckBox}
                              name={`employee.${name}.custody`}
                              value="true"
                              onClick={() => {
                                if (
                                  values.employee.children &&
                                  !values.employee.children[index].custody
                                )
                                  values.employee.children[
                                    index
                                  ].allowance = false;
                              }}
                            />
                            {values.employee.children &&
                            values.employee.children[index].custody ? (
                              <WOTCheckBox
                                size="4"
                                label={texts.allowanceCheckBox}
                                name={`employee.${name}.allowance`}
                                value="true"
                              />
                            ) : null}
                          </Grid>
                        ))
                      }
                    </FieldArray>

                    <Grid item xs={12}>
                      <Tooltip title={texts.addChild}>
                        <AddCircleIcon
                          onClick={() => push("children", undefined)}
                          style={{ fontSize: "50px", color: "green" }}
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
                      onClick={this.incrementIncomeCounter}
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
                    />
                  </WOTSection>
                  <WOTSection title={texts.sectionOtherIncomeDetails}>
                    <Grid container alignItems="flex-start">
                      <WOTRadioGroup label={texts.haveOtherIncomeQn}>
                        <WOTRadioButton
                          size="6"
                          label={texts.noOtherIncome}
                          name="employee.current_employer_income.additional_income"
                          value={false}
                          disabled={
                            values.employee.current_employer_income
                              .additional_income
                          }
                        />
                        <WOTRadioButton
                          size="6"
                          label={texts.additionalIncomeAsBelow}
                          name="employee.current_employer_income.additional_income"
                          value={true}
                          disabled={
                            !values.employee.current_employer_income
                              .additional_income
                          }
                        />
                      </WOTRadioGroup>
                    </Grid>
                    {values.employee.current_employer_income
                      .additional_income ? (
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
                        />
                        {values.employee.additional_income
                          .is_additional_income_source ? (
                          <WOTTextFeild
                            size="12"
                            name="employee.additional_income.additional_income_source"
                            label={texts.additionalIncomeFromOtherSourceDetails}
                          />
                        ) : null}
                        <WOTRadioGroup label={texts.credits}>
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
                          <WOTRadioGroup label={texts.spouseTypeOfIncome}>
                            <WOTRadioButton
                              size="12"
                              label={texts.spouseWorkPensionBusinesIncome}
                              name="employee.spouse.income_type"
                              value="WORK_OR_ALLOWANCE"
                            />
                            <WOTRadioButton
                              size="12"
                              label={texts.spouseOtherIncome}
                              name="employee.spouse.income_type"
                              value="DIFFERENT_INCOME"
                              sectionChangesDuringYear
                            />
                          </WOTRadioGroup>
                        ) : null}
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
                  {!values.employee.current_employer_income
                    .additional_income ? (
                    <WOTSection title={texts.sectionTaxExemption}>
                      {
                        (values.employee.exemption.reasons.ISRAELI_RESIDENCE =
                          values.employee.israeli_resident === "true"
                            ? true
                            : false)
                      }
                      <WOTBoxWrapper>
                        {values.employee.israeli_resident === "true" ? (
                          <WOTCheckBox
                            size="12"
                            label={texts.residentOfIsraelExemption}
                            name="employee.israeli_resident"
                            disabled
                          />
                        ) : (
                          <WOTCheckBox
                            size="12"
                            label={texts.residentOfIsraelExemption}
                            name="employee.exemption.reasons.ISRAELI_RESIDENCE"
                            disabled
                          />
                        )}
                        {/* employee.exemption.reasons.ISRAELI_RESIDENCE copy
                        above value */}
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        <WOTCheckBox
                          size="12"
                          label={texts.permanentBlindExemption}
                          name="employee.exemption.reasons.CREDITED_SETTLEMENT"
                        />
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        <WOTCheckBox
                          size="12"
                          label={texts.residentOfEzraExemption}
                          name="employee.exemption.reasons.IMMIGRANT_OR_RETURNING_RESIDENT"
                        />
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        <WOTCheckBox
                          size="12"
                          label={texts.newImmigrantOrResidentExemption}
                          name="employee.exemption.reasons.DISCHARGED_SERVICE"
                        />
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        <WOTCheckBox
                          size="12"
                          label={texts.spouseWithoutIncomeExemption}
                          name="employee.additional_income."
                          note={texts.spouseWithoutIncomeNote}
                        />
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        <WOTCheckBox
                          size="12"
                          label={texts.singleParentExemption}
                          name="employee.additional_income.scholarship"
                          note={texts.singleParentNote}
                        />
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        <WOTCheckBox
                          size="12"
                          label={texts.childrenExemption}
                          name="employee.additional_income.scholarship"
                          note={texts.childrenNote}
                        />
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        <WOTCheckBox
                          size="12"
                          label={texts.toddlerChildrenExemption}
                          name="employee.additional_income.scholarship"
                          note={texts.toddlerChildrenNote}
                        />
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        <WOTCheckBox
                          size="12"
                          label={texts.singleParentToChildrenExemption}
                          name="employee.additional_income.scholarship"
                        />
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        <WOTCheckBox
                          size="12"
                          label={texts.childrenNotInPossessionExemption}
                          name="employee.additional_income.scholarship"
                          note={texts.childrenNotInPossessionNote}
                        />
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        <WOTCheckBox
                          size="12"
                          label={texts.inCapacitatedChildExemption}
                          name="employee.additional_income.scholarship"
                          note={texts.inCapacitatedChildNote}
                        />
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        <WOTCheckBox
                          size="12"
                          label={texts.formerSpousesExemption}
                          name="employee.additional_income.scholarship"
                          note={texts.formerSpousesNote}
                        />
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        <WOTCheckBox
                          size="12"
                          label={texts.marriageAgeLessExemption}
                          name="employee.additional_income.scholarship"
                        />
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        <WOTCheckBox
                          size="12"
                          label={texts.dischargedSoldierExemption}
                          name="employee.additional_income.scholarship"
                        />
                      </WOTBoxWrapper>
                      <WOTBoxWrapper>
                        <WOTCheckBox
                          size="12"
                          label={texts.studiesExemption}
                          name="employee.additional_income.scholarship"
                        />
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
                    <WOTCheckBox
                      size="12"
                      label={texts.attachEditTaxCoordination}
                      name="employee.is_tax_coordination"
                    ></WOTCheckBox>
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
                      <Grid
                        item
                        size="12"
                        style={{
                          backgroundColor: "#e0e0e0",
                          marginLeft: 150
                        }}
                      >
                        <SignaturePad
                          canvasProps={{
                            width: 700,
                            height: 200,
                            className: SignatureStyles.sigPad
                          }}
                          ref={ref => {
                            this.signature = ref;
                          }}
                          onEnd={this.handleEnd}
                        />
                      </Grid>

                      <Grid item size="6" style={{ marginTop: 16 }}>
                        <Button
                          type="button"
                          variant="contained"
                          onClick={this.clear}
                        >
                          {texts.clearSignature}
                        </Button>
                      </Grid>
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
                  {this.signature.imageData ? (
                    <Field
                      fullWidth
                      required
                      name="imageData"
                      component={TextField}
                      type="text"
                      label="image data"
                      variant="outlined"
                      value={this.signature.toDataURL("image/png")}
                    />
                  ) : null}
                  <pre>{JSON.stringify(values.year)}</pre>
                  <pre>"Employer :"{JSON.stringify(values.employer)}</pre>
                  <span
                    style={{
                      display: "block",
                      wordWrap: "break-word"
                    }}
                  >
                    "Employee :"{JSON.stringify(values)}
                  </span>
                  <pre>{JSON.stringify(values.employee.children)}</pre>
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
