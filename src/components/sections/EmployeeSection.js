import React, { Component } from "react";
import CancelIcon from "@material-ui/icons/Cancel";
import CloudUploadIcon from "@material-ui/icons/CloudUpload";
import { LinearProgress, CardContent } from "@material-ui/core";
import { Grid, Button, Tooltip } from "@material-ui/core";
import { classes } from "../../utils/Constants.js";
import { texts } from "../../data/WOTApplicationTexts.js";
import appData from "../../data/ApplicationData.json";
import WOTTextFeild from "../../custom/WOTTextField.js";
import WOTRadioButton from "../../custom/WOTRadioButton.js";
import WOTDate from "../../custom/WOTDate.js";
import WOTSelect from "../../custom/WOTSelect.js";
import WOTSection from "../../custom/WOTSection.js";
import WOTRadioGroup from "../../custom/WOTRadioGroup.js";
import WOTMessage from "../../custom/WOTMessage.js";
import WOTGrid from "../../custom/WOTGrid.js";
import WOTFileUpload from "../../custom/WOTFileUpload.js";
//On hold for now
class EmployeeSection extends Component {
  constructor(props) {
    super(props);
    this.size = props.size == null ? "12" : props.size;
    console.log("employer name " + props.employerName);

    console.log("employer spouse name " + props.employeeSpouseName);
  }
  size = "12";
  state = { trimmedDataURL: null };
  sigPad = {};
  clear = () => {
    this.sigPad.clear();
  };
  trim = () => {
    this.setState({
      trimmedDataURL: this.sigPad.getTrimmedCanvas().toDataURL("image/png")
    });
  };
  render() {
    let { trimmedDataURL } = this.state;
    return (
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
        <WOTGrid
          size="1"
          style={{
            paddingTop: 10,
            paddingRight: 10
          }}
        >
          <Button
            disabled={this.state.idButtonDisabled}
            className={classes.button}
            onChange={event => this.handleUploadFile(event)}
            component="label"
          >
            <Tooltip title={texts.attachFiles}>
              {this.state.idButtonDisabled ? (
                <CloudUploadIcon style={{ fontSize: "50px" }}></CloudUploadIcon>
              ) : (
                <CloudUploadIcon
                  style={{ fontSize: "50px", color: "green" }}
                ></CloudUploadIcon>
              )}
            </Tooltip>
            <input type="file" style={{ display: "none" }} />
          </Button>
        </WOTGrid>
        {this.state.idButtonDisabled ? (
          <WOTGrid
            size="5"
            style={{
              paddingTop: 40,
              paddingLeft: 10
            }}
          >
            <LinearProgress variant="query" />
          </WOTGrid>
        ) : null}

        <WOTFileUpload buttonDisabled={false} />
        {this.state.idUploadFileName ? (
          <CardContent>
            <Grid container>
              <Grid item xs={10}>
                <WOTMessage type="file" title={this.state.idUploadFileName} />
              </Grid>
              <Grid item xs={2}>
                <CancelIcon
                  style={{
                    fontSize: "50px",
                    color: "red"
                  }}
                  onClick={event => this.handleFileCancel(event)}
                ></CancelIcon>
              </Grid>
            </Grid>
          </CardContent>
        ) : null}

        <WOTDate size="6" name="employee.birth_date" label={texts.birthDate} />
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
          name="employee.phone"
          label={texts.houseNumber}
        />
        <WOTTextFeild
          size="6"
          name="employee.mobile"
          label={texts.zipCode}
          note={texts.zipCodeNote}
        />
        <WOTTextFeild size="12" name="employee.email" label={texts.email} />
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
          <Grid item size="6" style={{ paddingTop: 10, paddingRight: 10 }}>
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
        <WOTMessage title={texts.incomeAnotherSalaryFullCaution} />
      </WOTSection>
    );
  }
}

export default EmployeeSection;
