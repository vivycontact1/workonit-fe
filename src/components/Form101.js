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
import CloudUploadIcon from "@material-ui/icons/CloudUpload";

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
import FileUploadService from "../services/FileUploadService.js";

const validate = values => {
  const errors = {};
  if (!values.firstName) {
    errors.firstName = "Required";
  }
  if (!values.lastName) {
    errors.lastName = "Required";
  }
  if (!values.email) {
    errors.email = "Required";
  }
  return errors;
};

class Form101 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      values: []
    };
  }

  signature = {};

  fileUploadService = new FileUploadService();

  onSubmit = async values => {
    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
    await sleep(300);
    console.log(values);
    window.alert(JSON.stringify(values, 0, 2));
  };

  clear = () => {
    console.log(this.state.values);
    console.log(this.state.values.imageData);
    this.state.values.imageData = null;
    //this.setState({ values: { imageData: null } });
    console.log(this.state.values.imageData);
    this.signature.clear();
  };

  handleEnd = data => {
    console.log(this.signature.isEmpty());
    console.log(this.signature.toDataURL());
    this.state.values.imageData = this.signature.toDataURL();
    //this.setState({ values: { imageData: this.signature.toDataURL() } });
  };

  idUpload = event => {
    console.log("clicked attach files");
    console.log(this.fileUploadService.fileUpload(event));
  };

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
            <Typography variant="h4" align="center" component="h1" gutterBottom>
              Form 101
            </Typography>

            <Form
              onSubmit={this.onSubmit}
              mutators={{
                ...arrayMutators
              }}
              initialValues={{
                year: "2019",
                employee: { additional_income: false }
              }}
              validate={validate}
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
                    <FormLabel component="legend">שנת המס</FormLabel>
                    <Grid item xs={12}>
                      <Field
                        name="year"
                        fullWidth
                        required
                        component={TextField}
                        type="year"
                        disabled
                        variant="outlined"
                      />
                    </Grid>
                  </WOTSection>
                  <WOTSection title={texts.sectionEmployerDetails}>
                    <WOTTextFeild
                      size="3"
                      name="employer.name"
                      label={texts.name}
                    />
                    <WOTTextFeild
                      size="3"
                      name="employer.address"
                      label={texts.address}
                    />
                    <WOTTextFeild
                      size="3"
                      name="employer.phone-number"
                      label={texts.phone}
                    />
                    <WOTTextFeild
                      size="3"
                      name="employer.deduction_file_number"
                      label={texts.deductionFileNumber}
                    />
                  </WOTSection>
                  <WOTSection title={texts.sectionEmployeeDetails}>
                    <WOTTextFeild
                      size="6"
                      name="employee.first_name"
                      label={texts.firstName}
                      note={texts.employeeFirstNameNote}
                    />
                    <WOTTextFeild
                      size="6"
                      name="employee.name"
                      label={texts.lastName}
                      note={texts.employeeFirstNameNote}
                    />
                    <WOTTextFeild
                      size="6"
                      name="employee.id_number"
                      label={texts.idNumber}
                    />
                    <Grid
                      item
                      size="6"
                      style={{ paddingTop: 10, paddingRight: 10 }}
                    >
                      <Button
                        className={classes.button}
                        onClick={event => this.idUpload(event)}
                      >
                        <Tooltip title={texts.attachFiles}>
                          <CloudUploadIcon
                            style={{ fontSize: "50px", color: "green" }}
                          ></CloudUploadIcon>
                        </Tooltip>
                      </Button>
                    </Grid>
                    <WOTDate
                      size="6"
                      name="employee.birth_date"
                      label={texts.birthDate}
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
                    />
                    <WOTSelect
                      size="3"
                      name="employee.address.street"
                      label={texts.street}
                      data={appData.streets}
                    />
                    <WOTTextFeild
                      size="3"
                      name="employee.address.house_number"
                      label={texts.houseNumber}
                    />
                    <WOTTextFeild
                      size="3"
                      name="employee.address.zip_code"
                      label={texts.zipCode}
                      note={texts.zipCodeNote}
                    />
                    <WOTTextFeild
                      size="6"
                      name="employee.address.house_number"
                      label={texts.houseNumber}
                    />
                    <WOTTextFeild
                      size="6"
                      name="employee.address.zip_code"
                      label={texts.zipCode}
                      note={texts.zipCodeNote}
                    />
                    <WOTTextFeild
                      size="12"
                      name="employee.email"
                      label={texts.email}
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
                      <Grid
                        item
                        size="6"
                        style={{ paddingTop: 10, paddingRight: 10 }}
                      >
                        <Tooltip title={texts.attachFiles}>
                          <CloudUploadIcon
                            onClick={() => console.log("clicked attach files")}
                            style={{ fontSize: "50px", color: "green" }}
                          ></CloudUploadIcon>
                        </Tooltip>
                      </Grid>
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
                    </WOTRadioGroup>
                    <WOTTitle
                      backgroundColor="red"
                      title={texts.incomeAnotherSalaryFullCaution}
                    />
                  </WOTSection>
                  <WOTSection title={texts.sectionChildDetails}>
                    <FieldArray name="children">
                      {({ fields }) =>
                        fields.map((name, index) => (
                          <Grid container alignItems="flex-start" key={name}>
                            <Grid item size="12">
                              <Tooltip title="Remove Child">
                                <CancelIcon
                                  onClick={() => fields.remove(index)}
                                  style={{ fontSize: "50px", color: "red" }}
                                ></CancelIcon>
                              </Tooltip>
                            </Grid>
                            <WOTTextFeild
                              size="4"
                              name={`${name}.name`}
                              label={texts.name}
                            />
                            <WOTTextFeild
                              size="4"
                              name={`${name}.idNumber`}
                              label={texts.idNumber}
                            />
                            <WOTDate
                              size="4"
                              name={`${name}.birth_date`}
                              label={texts.birthDate}
                            />
                            <WOTRadioButton
                              size="6"
                              label={texts.custodyCheckBox}
                              name={`${name}.custody`}
                              value="true"
                            />
                            <WOTRadioButton
                              size="6"
                              label={texts.allowanceCheckBox}
                              name={`${name}.allowance`}
                              value="true"
                            />
                          </Grid>
                        ))
                      }
                    </FieldArray>

                    <Grid item size="12">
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
                    <WOTRadioButton
                      size="4"
                      label={texts.monthlyIncome}
                      name="employee.monthly_income"
                      value="true"
                    />
                    <WOTRadioButton
                      size="4"
                      label={texts.additionalIncome}
                      name="employee.additional_income"
                      value="true"
                    />
                    <WOTRadioButton
                      size="4"
                      label={texts.partialIncome}
                      name="employee.partialIncome"
                      value="true"
                    />
                    <WOTRadioButton
                      size="4"
                      label={texts.dailyIncome}
                      name="employee.dailyIncome"
                      value="true"
                    />
                    <WOTRadioButton
                      size="4"
                      label={texts.allowance}
                      name="employee.allowance"
                      value="true"
                    />
                    <WOTRadioButton
                      size="4"
                      label={texts.scholarship}
                      name="employee.scholarship"
                      value="true"
                    />
                    <WOTDate size="12"></WOTDate>
                  </WOTSection>
                  <WOTSection title={texts.sectionOtherIncomeDetails}>
                    <WOTRadioGroup label={texts.haveOtherIncomeQn}>
                      <WOTRadioButton
                        size="12"
                        label={texts.noOtherIncome}
                        name="employee.is_additional_income"
                        value="false"
                      />
                      <WOTRadioButton
                        size="12"
                        label={texts.additionalIncomeAsBelow}
                        name="employee.is_additional_income"
                        value="true"
                      />
                    </WOTRadioGroup>
                    <Grid item size="12">
                      <FormLabel component="legend">
                        {texts.additionalIncomeBreakDown}
                      </FormLabel>
                    </Grid>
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
                    <WOTTextFeild
                      size="12"
                      name="employee.additional_income.additional_income_source"
                      label={texts.idNumber}
                    />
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
                      label={texts.provisionsNotSettingAsideForCompensationMsg}
                      name="employee.additional_income.insurances_allowance"
                    />
                  </WOTSection>
                  <WOTSection title={texts.sectionSpouseDetails}>
                    <WOTTextFeild
                      size="6"
                      name="employee.spouse.first_name"
                      label={texts.firstName}
                      note={texts.employeeFirstNameNote}
                    />
                    <WOTTextFeild
                      size="6"
                      name="employee.spouse.name"
                      label={texts.lastName}
                      note={texts.employeeFirstNameNote}
                    />
                    <WOTTextFeild
                      size="6"
                      name="employee.spouse.id_number"
                      label={texts.idNumber}
                    />

                    <WOTDate
                      size="6"
                      name="employee.spouse.birth_date"
                      label={texts.birthDate}
                    />
                    <WOTDate
                      size="6"
                      name="employee.spouse.immigration_date"
                      label={texts.immigrationDate}
                    />
                    <WOTRadioGroup label={texts.spouseIncome}>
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
                    </WOTRadioGroup>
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
                      />
                    </WOTRadioGroup>
                  </WOTSection>
                  <WOTSection title={texts.sectionChangesDuringYear}>
                    <WOTTitle
                      backgroundColor="orange"
                      title={texts.sectionChangesDuringYearMsg}
                    />
                  </WOTSection>
                  <WOTSection title={texts.sectionTaxExemption}>
                    <WOTBoxWrapper>
                      <WOTCheckBox
                        size="12"
                        label={texts.residentOfIsraelExemption}
                        name="employee.additional_income.scholarship"
                      />
                    </WOTBoxWrapper>
                    <WOTBoxWrapper>
                      <WOTCheckBox
                        size="12"
                        label={texts.permanentBlindExemption}
                        name="employee.additional_income.scholarship"
                      />
                    </WOTBoxWrapper>
                    <WOTBoxWrapper>
                      <WOTCheckBox
                        size="12"
                        label={texts.residentOfEzraExemption}
                        name="employee.additional_income.scholarship"
                      />
                    </WOTBoxWrapper>
                    <WOTBoxWrapper>
                      <WOTCheckBox
                        size="12"
                        label={texts.newImmigrantOrResidentExemption}
                        name="employee.additional_income.scholarship"
                      />
                    </WOTBoxWrapper>
                    <WOTBoxWrapper>
                      <WOTCheckBox
                        size="12"
                        label={texts.spouseWithoutIncomeExemption}
                        name="employee.additional_income.scholarship"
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
                          Clear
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
                  <pre>{JSON.stringify(values)}</pre>
                  <pre>
                    {values.employee && values.employee.birth_date
                      ? JSON.stringify(values.employee.birth_date)
                      : null}
                  </pre>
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
