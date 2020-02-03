import React from "react";
import { Typography, FormHelperText } from "@material-ui/core";

export const ValidationMsg = props => {
  return (
    <Typography variant="body2" color="error">
      {props.msg}
    </Typography>
  );
};

export const FieldValidation = props => {
  return (
    <FormHelperText style={{ color: "#f44336", marginRight: 19 }}>
      {props.msg}
    </FormHelperText>
  );
};

export const getAdditionalYear = currentDate => {
  if (currentDate.getMonth() === 11) {
    return (currentDate.getFullYear() + 1).toString();
  } else if (currentDate.getMonth() === 0) {
    return (currentDate.getFullYear() - 1).toString();
  }
  return null;
};

export const serverDateFormat = date => {
  const fYear = date.getFullYear();
  const fMonth = ("" + (date.getMonth() + 1)).padStart(2, "0");
  const fDay = ("" + date.getDate()).padStart(2, "0");
  return `${fYear}-${fMonth}-${fDay}`;
};

export const transformDate = date => {
  return date && date instanceof Date ? serverDateFormat(date) : date;
};

export const validParent = (children, currentDate) => {
  let validParent = false;
  if (children) {
    for (var key in children) {
      if (children[key] && validChild(children[key], currentDate)) {
        validParent = true;
      }
    }
    return validParent;
  }
};

export const validChild = (child, currentDate) => {
  if (child.name && child.id_number && child.birth_date) {
    var date = new Date(child.birth_date);
    return currentDate.getFullYear() - date.getFullYear() < 19;
  }
  return false;
};

export const youngAge = (maleBirthDate, femaleBirthDate, currentDate) => {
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

export const childNotInCustody = children => {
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

const mailformat = `[a-z0-9._%+-]+@[a-z0-9.-]+.[a-z]{2,3}$`;

export const required = value => (value ? undefined : "שדה חובה");

export const validateEmail = value =>
  value
    ? value.match(mailformat)
      ? undefined
      : "שדה אימייל לא חוקי"
    : "שדה חובה";

export const validateId = str => {
  if (!str) {
    return "שדה חובה";
  }
  let result = "מספר הזהות אינו תקין";
  //INPUT VALIDATION

  // Just in case -> convert to string
  var IDnum = String(str);

  if (isNaN(IDnum)) {
    return result;
  }

  // Validate correct input
  if (IDnum.length > 9 || IDnum.length < 5) return result;

  IDnum = IDnum.padStart(9, "0");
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

export const transformData = (
  values,
  city,
  signature,
  settlement,
  attachments
) => {
  let employee = {};
  //employee = values.employee;
  //employee
  if (values.employee) {
    employee["first_name"] = values.employee.first_name || null;
    employee["name"] = values.employee.name || null;
    employee["id"] = values.employee.id || null;
    employee["birth_date"] = transformDate(values.employee.birth_date) || null;
    employee["immigration_date"] =
      transformDate(values.employee.immigration_date) || null;
    employee["address"] = values.employee.address || null;
    employee.address.city = city || null;
    employee.address.street = values.employee.address.street || null;
    employee.address.house_number =
      values.employee.address.house_number || null;
    employee.address.zip_code = values.employee.address.zip_code || null;

    //children goes here
    employee.children = values.children ? values.children : [];
    if (employee.children) {
      for (var c in employee.children) {
        if (employee.children[c]) {
          let child = employee.children[c];
          child.birth_date = transformDate(child.birth_date) || null;
          child.custody = child.custody || false;
        }
      }
    }
    employee["phone"] = values.employee.phone || null;
    employee["mobile"] = values.employee.mobile || null;
    employee["email"] = values.employee.email || null;
    employee["gender"] = values.employee.gender;
    employee["marital_status"] = values.employee.marital_status;
    employee["israeli_resident"] = values.employee.israeli_resident;
    employee["kibbutz_member"] = values.employee.kibbutz_member;
    if (values.is_health_fund !== "true") {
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
    employee.current_employer_income["start_date"] = transformDate(
      values.employee.current_employer_income.start_date
    );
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
    employee.additional_income["allowance"] = values.employee.additional_income
      .allowance
      ? true
      : false;
    employee.additional_income["scholarship"] = values.employee
      .additional_income.scholarship
      ? true
      : false;
    employee.additional_income["additional_income_source"] =
      values.employee.additional_income.additional_income_source || null;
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

  //spouse
  if (values.employee.marital_status !== "MARRIED") {
    employee.spouse = null;
  } else if (values.employee.spouse) {
    employee.spouse = {};
    employee.spouse["first_name"] = values.employee.spouse.first_name || null;
    employee.spouse["name"] = values.employee.spouse.name || null;
    employee.spouse["id_number"] = values.employee.spouse.id_number || null;
    employee.spouse["birth_date"] =
      transformDate(values.employee.spouse.birth_date) || null;
    employee.spouse["immigration_date"] =
      transformDate(values.employee.spouse.immigration_date) || null;
    employee.spouse["income_type"] = values.employee.spouse.income_type;
  }

  //exemption - (attachments are added later)
  if (
    employee.additional_income &&
    !employee.additional_income.utilize_additional_credits
  ) {
    employee.exemption = null;
  } else if (values.exemptionreasons) {
    employee.exemption = {};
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
      employee.exemption.settlement = settlement;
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
      if (employee.exemption.immigrant_or_returning_resident_no_income_until) {
        //delete employee.exemption.immigrant_or_returning_resident_no_income_until;
        employee.exemption.immigrant_or_returning_resident_no_income_until = null;
      }
    } else {
      employee.exemption.immigrant_or_returning_resident =
        values.others.immigrant_or_returning_resident;
      employee.exemption.immigrant_or_returning_resident_since =
        transformDate(values.others.immigrant_or_returning_resident_since) ||
        null;
      employee.exemption.immigrant_or_returning_resident_no_income_until =
        transformDate(
          values.others.immigrant_or_returning_resident_no_income_until
        ) || null;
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
        values.others.start_service || null
      );
      employee.exemption.end_service =
        transformDate(values.others.end_service) || null;
    }
  }

  //attachments
  if (attachments) {
    if (attachments["id"]) {
      //values.employee.id.attachment.type = attachments["id"].type;
      employee.id.attachment = {};
      employee.id.attachment.file_name = attachments["id"].file_name;
      employee.id.attachment.signed_object = attachments["id"].signed_object;
      delete attachments["id"];
    } else {
      employee.id.attachment = null;
    }

    //separated_confirmation
    if (attachments["separated_confirmation"]) {
      if (employee.marital_status === "SEPARATED") {
        employee.separated_confirmation = {};
        employee.separated_confirmation.file_name =
          attachments["separated_confirmation"].file_name;
        employee.separated_confirmation.signed_object =
          attachments["separated_confirmation"].signed_object;
      }
      delete attachments["separated_confirmation"];
    } else {
      employee.separated_confirmation = null;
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
        if (attachments["tax_coordination"]) {
          employee.tax_coordination["attachment"] = {};
          employee.tax_coordination.attachment.file_name =
            attachments["tax_coordination"].file_name;
          employee.tax_coordination.attachment.signed_object =
            attachments["tax_coordination"].signed_object;
          delete attachments["tax_coordination"];
        }
        employee.tax_coordination.additional_employers = [];
      } else if (
        values.others.tax_coordination === "ADDITIONAL_JOBS_SALARY_INCOME"
      ) {
        employee.tax_coordination.additional_employers =
          values.additional_employers;
        for (var e in employee.tax_coordination.additional_employers) {
          if (attachments[e]) {
            delete attachments[e].type;
            employee.tax_coordination.additional_employers[e].attachment =
              attachments[e];
            delete attachments[e];
          }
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
  employee.signature = signature;

  let data = { year: values.year, employee: employee };

  return data;
};

export const bytesToSize = bytes => {
  var sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  if (bytes === 0) return "0 Byte";
  var i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)));
  return Math.round(bytes / Math.pow(1024, i), 2) + " " + sizes[i];
};
