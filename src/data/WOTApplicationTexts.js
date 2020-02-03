export const texts = {
  //Form
  mainHeader: "כרטיס עובד (טופס 101) לשנת המס",
  // taxYear: "שנת המס",

  //Section 1
  sectionEmployerDetails: "א. פרטי המעביד",
  name: "שם",
  address: "כתובת",
  phone: "מספר טלפון",
  deductionFileNumber: "מספר תיק ניכויים",

  //Section 2
  sectionEmployeeDetails: "ב. פרטי העובד/ת",
  firstName: "שם פרטי",
  lastName: "שם משפחה",
  note_asMentionedInID: 'ע"פ הרשום בת.ז.',
  idNumber: "מספר זהות ",
  idUploadNote: "ניתן לצרף תעודת זהות (עם  הספח)",
  attachFiles: "צרף קבצים...",
  birthDate: "תאריך לידה",
  immigrationDate: "תאריך עליה",
  city: "ישוב",
  street: "רחוב",
  houseNumber: "מספר בית",
  zipCode: "מיקוד",
  zipCodeNote: "ניתן לאתר מיקוד",
  postWebsiteNote: "באתר הדואר",
  //phone
  mobile: "מספר טלפון נייד",
  email: "כתובת דואר אלקטרוני",
  //radio
  gender: "מין",
  male: "זכר",
  female: "נקבה",
  //radio
  maritalStatus: "מצב משפחתי",
  single: "רווק/ה",
  married: "נשוי/אה",
  divorcee: "גרוש/ה",
  widower: "אלמן/ה",
  separate: "פרוד/ה",
  // If employeeSeparate is selected is enabled,
  //below msg is displayed and file will be attached
  separateNote: "יש לצרף אישור פ״ש",
  //radio
  israeliResident: "תושב ישראל",
  yes: "כן",
  no: "לא",
  //radio
  kibbutzMember: "חבר קיבוץ / מושב שיתופי",
  //yes
  //no
  //radio
  healthFund: "חבר בקופת חולים",
  //yes
  //no
  //healthFund yes then below
  //radio
  healthFundCashierName: "שם הקופה",
  healthFundCashierGeneral: "כללית",
  healthFundCashierMaccabi: "מכבי",
  healthFundCashierUnited: "מאוחדת",
  healthFundCashierNational: "לאומית",

  //Section 3 - nested inside employee
  sectionChildDetails:
    "ג. פרטים על ילדיי שבשנת המס טרם מלאו להם 19 שנה (ע״פ ספח תעודת זהות)",
  addChild: "הוסף ילד",
  //name
  //idNumber
  //birth_date
  custodyCheckBox: "הילד נמצא בחזקתי",
  allowanceCheckBox: "אני מקבל/ת בגינו/ה קצבת ילדים מביטוח לאומי",

  //Section 4 - nested inside employee
  sectionEmployerIncome: "ד. פרטים על הכנסותיי ממעביד זה",
  //checkboxes
  employerIncomeAccept: "אני מקבל/ת",
  monthlyIncome: "משכורת חודש",
  additionalIncome: "משכורת נוספת",
  partialIncome: "משכורת חלקית",
  dailyIncome: "שכר עבודה (עובד יומי)",
  //Validation message - Only one of above 4 needs to be selected
  incomeValidation:
    "ניתן לסמן רק עד אחת מהאפשרויות משכורת חודש, משכורת נוספת, משכורת חלקית ושכר עבודה.",
  allowance: "קצבה",
  scholarship: "מלגה",
  /* If no income is selected, fieldMandatoryMsg is shown*/
  //To be shown when incomeAnotherSalary is selected
  //   incomeAnotherSalaryFullCaution: `שים לב!
  // מכיוון שסימנת שזוהי משכורת נוספת עבורך, עליך לערוך תיאום מס ולהגישו למעסיק, אחרת יורד מהשכר שלך מס בשיעור מירבי (כ-48%).
  // ניתן לערוך תיאום מס בדרכים אלה:
  //  1.באינטרנט.
  // 2.ע"י הגשת טופס 116 לפקיד השומה.
  // 3.בחלק ט' של טופס זה.
  // אם כבר יש ברשותך אישור מפקיד השומה, בבקשה צרף אותו בחלק ט' של הטופס.
  // אם כבר יש ברשותך אישור מפקיד השומה, בבקשה צרף אותו בחלק ט' של הטופס.
  // אם עדיין אין ברשותך אישור מפקיד השומה, יש להעביר אותו למעסיק לפני הכנת המשכורת הראשונה.
  // אם זה לא ברור לך - בבקשה צור קשר עם המעסיק.`,

  incomeAnotherSalaryFullCaution: `העובד רשאי לבחור את מקום העבודה בו משכורתו תיחשב כ״משכורת בעד משרה נוספת״.`,
  incomeAnotherSalaryExtraDetails: [
    "יש לבצע תיאום מס ולהגישו למעסיק באחת מהדרכים הבאות:",
    "1. באינטרנט",
    "2. ע״י הגשת טופס 116 לפקיד שומה",
    "3. בסעיף ט׳ (תיאום מס) בטופס הזה",
    "אם התהליך כבר בוצע ויש ברשותך אישור מפקיד שומה, יש באפשרותך לצרף אותו בסעיף ט׳ (תיאום מס) של טופס זה.",
    "לפרטים נוספים, אנא פנה למעסיק שלך."
  ],

  //date
  incomeTaxYearDateCommencement: "תאריך תחילת העבודה בשנת המס",

  //Section 5 - other income details - nested inside employee
  sectionOtherIncomeDetails: "ה. פרטים על הכנסות אחרות",
  haveOtherIncomeQn: "יש לך הכנסות אחרות?",
  noOtherIncome: "אין לי הכנסות אחרות לרבות מלגות",
  /*Additional Salary fields if selected */
  additionalIncomeAsBelow: "יש לי הכנסות נוספות כמפורט להלן",
  additionalIncomeBreakDown: "פירוט הכנסות",
  /*addlIncome all six messages from incomeMonthly to incomeScholarship*/
  additionalIncomeFromOtherSource: "ממקור אחר",
  additionalIncomeFromOtherSourceDetails: "פירוט מקור הכנסה אחר",
  /*end */
  //If addlRevenueAsBelow selected but none is checked, fieldMandatoryMsg is shown
  credits: "נקודות זיכוי",
  likeToReceiveCreditBasedOnSectionD:
    "אבקש לקבל נקודות זיכוי ומדרגות מס כנגד הכנסתי זו (סעיף ד). איני מקבל/ת אותם בהכנסה אחרת",
  receivingCreditsFromOthers:
    "אני מקבל/ת נקודות זיכוי ומדרגות מס בהכנסה אחרת ועל כן איני זכאי/ת להם כנגד הכנסה זו",
  provisions: "הפרשות",
  provisionsNotRetiringForTrainingFundMsg:
    "אין מפרישים עבורי לקרן השתלמות בגין הכנסתי האחרת, או שכל הפרשות המעביד לקרן השתלמות בגין הכנסתי האחרת מצורפות להכנסתי האחרת",
  provisionsNotSettingAsideForCompensationMsg:
    "אין מפרישים עבורי לקצבה/לביטוח אובדן כושר עבודה/פיצויים בגין הכנסתי האחרת, או שכל הפרשות המעביד לקצבה/לביטוח אובדן כושר עבודה/פיצויים בגין הכנסתי האחרת מצורפות להכנסתי האחרת",
  //This section is enabled if employeeMarried is selected
  sectionSpouseDetails: "ו. פרטים על בן/בת הזוג",
  //Otherise below msg is displayed inside section
  sectionNoSpouseMsg: "חלק זה רלוונטי רק אם הינך נשוי/אה",
  //firstName
  //lastName
  //idBy
  //idNumber
  //dob
  //dateOfImmigration
  spouseIncome: "הכנסה",
  spouseNoIncome: "אין לבן/בת הזוג כל הכנסה",
  spouseHasIncome: "יש לבן/בת הזוג הכנסה",
  /* If spouseHasIncome is selected, below are enabled */
  //If none is selected, fieldMandatoryMsg is shown
  spouseTypeOfIncome: "סוג הכנסה",
  spouseWorkPensionBusinessIncome: "עבודה/קיצבה/עסק",
  spouseOtherIncome: "הכנסה אחרת",
  //end
  sectionChangesDuringYear: "ז. שינויים במהלך השנה",

  //always below msg is shown
  sectionChangesDuringYearMsg: `חלק זה, המופיע בטופס 101 המודפס, אינו רלוונטי מכיוון שמדובר בטופס ממוחשב.
 על כל שינוי שיחול בפרטים שמילאת בטופס, יש להודיע למעביד עד שבוע ימים מתאריך השינוי, ע"י מילוי טופס חדש במערכת זו או בכל אמצעי שהמעביד מאפשר.`,

  sectionTaxExemption: "ח. אני מבקש/ת פטור או זיכוי ממס מהסיבות הבאות",
  sectionTaxExemptionNotApplicableMsg:
    "לא ניתן לבקש פטור או זיכוי ממס משום שסימנת בפרק ה' (פרטים על הכנסות אחרות) שהינך מקבל/ת נקודות זיכוי ומדרגות מס בהכנסה אחרת ועל כן אינך זכאי/ת להם כנגד הכנסה זו.",
  residentOfIsraelExemption: "1. אני תושב/ת ישראל",
  permanentBlindExemption: "2. אני נכה 100% / עיוור/ת לצמיתות",
  //If permanentBlind is selected, below messages are shown
  blindCertificateIssuedAfter:
    "אישור משרד הביטחון/האוצר/פקיד השומה/תעודת עיוור שהוצאה לאחר 1.1.94",
  //attachFiles and msg goes here in the button
  permanentBlindCautionMsg: `מכיוון שלא סימנת בפרק ה' כי "אין לי הכנסות אחרות לרבות מלגות", עליך לפנות לפקיד השומה לצורך עריכת תיאום מס.
אם יש לך אישור לתיאום מס מפקיד השומה, תוכל לצרף אותו בחלק ט' של הטופס.  `,
  residentOfCreditedSettlementExemption:
    '3. אני תושב/ת קבוע/ה בישוב מזכה. אני ובני משפחתי מדרגה ראשונה, מתגוררים ביישוב ואין לי "מרכז חיים" נוסף.',
  /*If residentOfCreditedSettlementExemption is selected below are shown */
  settlementsince: "מתאריך",
  settlement: "הישוב",
  approvalOfAuthority: 'אישור של הרשות ע"ג טופס 1312א',
  //attachFiles and msg goes here in the button
  //end
  newImmigrantOrResidentExemption: "4. אני עולה חדש/ה או תושב/ת חוזר/ת",
  //If newImmigrant is selected below are shown,
  newImmigrant: "עולה חדש/ה",
  resident: "תושב/ת חוזר/ת",
  //dated goes here
  //attachFiles goes here
  noIncomeFromStartOfYearToDate: "עד תאריך בשנת המס הנוכחית",
  //date goes here and then below msg
  eligibilityPeriodContactNoteMsg:
    'מי שתקופת זכאותו (42 חודש) אינה רצופה בשל שירות חובה בצה"ל, לימודים על תיכוניים או יציאה לחו"ל יפנה לפקיד השומה.',
  //end,
  spouseWithoutIncomeExemption:
    "5. בגין בן/בת זוגי המתגורר/ת עימי ואין לו/לה הכנסות בשנת המס",
  //validation msg if married is not selected
  spouseWithoutIncomeValidation:
    "ניתן לסמן וי רק אם ציינת בפרק ב' שהינך נשוי/אה.",
  spouseWithoutIncomeNote:
    'רק אם העובד/ת או בן/בת הזוג הגיע/ה לגיל פרישה או שהוא/היא נכה או עיוור/ת עפ"י סעיף 9(5) לפקודה.',
  spouseWithoutIncomeMsg: `אישור נכה או עיוור בגין העובד/ת ו/או בן/בת הזוג`,
  singleParentExemption: "6. אני הורה במשפחה חד הורית החי בנפרד",
  //below validation if child is not filled
  singleParentValidation:
    "לא ניתן לבחור מכיוון שלא ציינת בחלק ג' ילדים בגינם הינך מקבל/ת קצבת ילדים מביטוח לאומי.",
  singleParentNote:
    'ימולא רק ע"י הורה כאמור החי בנפרד ומבקש נקודות זיכוי עבור ילדיו, הנמצאים בחזקתו ובגינם מקבל קצבת ילדים מהמוסד לביטוח לאומי (בהתאם לסעיף 7 להלן) ואינו מנהל משק בית משותף עם יחיד/ה אחר/ת.',
  childrenExemption: "7. בגין ילדי שבחזקתי המפורטים בחלק ג",
  //translate for below validations
  childrenValidation: `ניתן לסמן רק אם מתקיימם אחד מהתנאים הבאים:
1. אינך נשוי/אה ודיווחת על ילדים הנמצאים בחזקתך, בגינם הינך מקבל/ת קצבת ילדים מהביטוח הלאומי.
2. הינך אישה נשואה.</br/>3. סימנת את שדה 9 - אני הורה יחיד לילדי שבחזקתי.`,
  childrenNote:
    'ימולא רק ע"י הורה במשפחה חד הורית שמקבל את קצבת הילדים בגינם, או ע"י אשה נשואה או ע"י הורה יחיד.',

  toddlerChildrenExemption: "8. בגין ילדי הפעוטים",
  toddlerChildrenNote:
    'ימולא ע"י הורה (למעט הורה אשר סימן בפסקה 7 לעיל), אשה לא נשואה שילדיה אינם בחזקתה וכן הורה יחיד',

  singleParentToChildrenExemption:
    "9. אני הורה יחיד לילדי שבחזקתי (המפורטים בסעיף 7 ו-8 לעיל).",
  childrenNotInPossessionExemption:
    "10. בגין ילדי שאינם בחזקתי המפורטים בחלק ג ואני משתתף/ת בכלכלתם.",
  childrenNotInPossessionNote:
    'ימולא ע"י הורה החי בנפרד, שאינו זכאי לנקודות זיכוי בגין ילדיו, אשר המציא פס"ד המחייב אותו בתשלום מזונות.',
  //If selected, below validation when boyPossession is not selected
  childrenNotInPossessionValidation:
    "לא ניתן לסמן משום שלא ציינת בחלק ג' ילדים שאינם בחזקתך.",
  //If no validation
  childrenNotInPossessionProofMsg: "צילום פסק דין המחייב בתשלום מזונות",
  //attachFiles goes here
  disabledChildExemption:
    "11. אני הורה לילד נטול יכולת שטרם מלאו לו 19 שנים, בגינו אני מקבל/ת גמלת ילד נכה מהמוסד לביטוח לאומי.",
  disabledChildNote:
    "בן זוגי אינו מקבל נקודות זיכוי אלה. לילדי, בגינו אני מבקש את נקודות הזיכוי, אין הכנסות בשנה הנוכחית.",
  disabledChildProofMsg: "אישור גמלת ילד נכה מהמוסד לביטוח לאומי לשנה נוכחית",

  //attachFiles goes here
  formerSpousesExemption: "12. בגין מזונות לבן/בת זוגי לשעבר.",
  formerSpousesNote: ' ימולא ע"י מי שנישא בשנית.',
  //below validation if not married
  formerSpouseValidation: "לא ניתן לסמן משום שאינך נשוי/אה.",
  formerSpousePaymentProofMsg: "צילום פסק דין המחייב בתשלום מזונות",

  //attachFiles goes here
  marriageAgeLessExemption:
    "13. מלאו לי או לבן/בת זוגי 16 שנים וטרם מלאו לי או לבן/בת זוגי 18 שנים בשנת המס",
  //If eligible and not checked, below msg is shown
  marriageAgeLessWarning:
    "שים לב! עליך לסמן סעיף זה כדי לקבל את נקודות הזיכוי המגיעות לך.",

  dischargedSoldierExemption: "14. אני חייל/ת משוחרר/ת / שרתתי בשירות לאומי.",
  dateOfCommencement: "תאריך תחילת שירות",
  serviceEndDate: "תאריך סיום שירות",
  certificationOfRelease: "תעודת שחרור/ סיום שירות",

  //attachFiles goes here
  studiesExemption:
    "15. בגין סיום לימודים לתואר אקדמי, סיום התמחות או סיום לימודי מקצוע.",
  statementOnForm119: "הצהרה בטופס 119",
  //attachFiles goes here
  form119Note:
    "ניתן להיעזר בטופס 119 הממוחשב או להוריד את הטופס מאתר רשות המסים",

  sectionTaxCoordination: "ט. תיאום מס",
  attachEditTaxCoordination: "אני מבקש/ת תיאום מס מהסיבות הבאות",
  //If checked below are enabled
  reasonForRequest: "סיבת הבקשה",
  //radios
  noIncomeFromBeginningOfYearTillThisEmployer:
    "לא הייתה לי הכנסה מתחילת שנת המס הנוכחית עד לתחילת עבודתי אצל מעביד זה.",
  haveAddlSalary: "יש לי הכנסות נוספות ממשכורת כמפורט להלן.",
  //If checked, below are enabled
  //this is a component similar to child and has following fields
  //name
  //address
  //deductionFileNumber
  typeOfIncome: "סוג הכנסה",
  //radios
  working: "עבודה",
  //allowance - allowance: "קיצבה",
  //scholarship - scholarship: "מילגה",
  other: "אחר",
  //fields
  // monthlyIncome - monthlyIncome: "הכנסה חודשית",
  salaryProofMsg: "צילום תלוש שכר",
  monthlyIncomeNote: "לפי התלושים",
  taxDeducted: "המס שנוכה",
  taxDeductedNote: "לפי התלושים",
  hasAssessmentOfficerApproval: "פקיד השומה אישר תיאום לפי אישור מצורף.",
  assessmentOfficerApproval: 'אישור תיאום מס ע"י פקיד שומה',
  //attachFiles goes here
  sectionDisclaimer: "י. הצהרה",
  clearSignature: "נקה",
  onlyMarriedMsg: "חלק זה רלוונטי רק אם הינך נשוי/אה",
  //validation messages
  //exemption extra
  immigrant_certificate: "תעודת עולה",
  resident_attachment_text: `אישור משרד הקליטה (תעודת "תושב חוזר" מעל 6 שנים)`,
  immigrant_or_returning_resident_since: "מתאריך",
  immigrant_or_returning_resident_no_income_until_title:
    "לא הייתה לי הכנסה בישראל מתחילת שנת המס הנוכחית עד תאריך",
  blindAdditionalIncomeCautionMsg: `מכיוון שלא סימנת בפרק ה' כי "אין לי הכנסות אחרות לרבות מלגות", עליך לפנות לפקיד השומה לצורך עריכת תיאום מס.
    אם יש לך אישור לתיאום מס מפקיד השומה, תוכל לצרף אותו בחלק ט' של הטופס.`,

  taxCoordinationNoIncomeProof: "צרפ/י הוכחות לחוסר הכנסה",
  taxCoordinationNoIncomeNote: `כגון: אישור משטרת הגבולות בגין שהייה בחו"ל, אישור מחלה וכיו"ב. בהעדר הוכחה יש לפנות לפקיד השומה.
  לתשומת לבך: דמי לידה ודמי אבטלה הינם הכנסה חייבת.`,
  taxCoordinationTaxAccessorApproval: "צרפ/י אישור תיאום מס מפקיד השומה",
  error400:
    "אנו מצטערים, אך ארעה שגיאה בעת שליחת הטופס. אנא פנו לתמיכה באימייל support@workonit.co.il",
  error500:
    "אנו מצטערים, ארעה שגיאה לא מתוכננת, אנא נסו לשלוח את הטופס שוב בעוד מספר שניות. אם הבעיה חוזרת על עצמה, אנא פנו לתמיכה באימייל support@workonit.co.il",
  errorValidation:
    "ישנן שגיאות בטופס (המסומנות באדום), נא לתקן את השגיאות ולשלוח את הטופס שוב",
  signatureValidationMsg: "חובה לחתום על הטופס",
  signatureTooBig: "חתימה אינה תקינה",
  required: "שדה חובה",
  noOptionsText: "",
  lengthText: "מקסימום {0} תווים",
  notValidFileNumber: "מספר תיק ניכויים לא תקין",
  payroll_software: "תוכנת שכר",
  payroll_other: "תוכנה אחרת בשימוש",
  password: "סיסמה",
  sectionEmployerRegistration: "רישום מעסיק",
  employerCreated: "חשבון המעסיק נוצר בהצלחה על מנת להתחיל להשתמש בחשבון:",
  employerCreatedDetails: [
    "",
    "1. יש צורך לאמת את כתובת האימייל, נא לבדוק את תיבת המייל ולעקוב אחר ההוראות המצורפות (במידה והמייל לא התקבל, יש לבדוק את תיבת הספאם)",
    "",
    "2. כמו כן, יש להמתין לאישור החשבון ע״י צוות Workonit"
  ],
  sectionEmployerConfirmation: "אימות מעסיק",
  passwordLength: "סיסמה חייבת להיות באורך של 8 עד 32 תווים",
  allowedLength: "בין {0} ל- {1} תווים בלבד",
  invalidLink: "קוד האימות אינו תקין",
  expiredLink:
    "פג תוקפו של הקישור, אנא פנה לתמיכה support@workonit.co.il וצרף את הקישור הנ״ל",
  employerApprovedMsg: "חשבונך הופעל בהצלחה.",
  employerApprovedMsgDetails: [
    " ",
    "שירות כרטיס העובד הדיגיטלי (טופס 101) זמין בקישור הבא"
  ],
  employerNotApprovedMsg:
    "תודה, חשבונך אומת בהצלחה, נא להמתין לאישור החשבון ע״י צוות Workonit",
  employerNotApprovedMsgDetails: [
    " ",
    "אימייל נוסף ישלח לאחר אישור החשבון ע״י צוות Workonit",
    " ",
    "למידע נוסף ניתן לפנות באימייל ל- support@workonit.co.il"
  ],
  deductionFileNumberExists: "מספר תיק הניכויים כבר קיים במערכת",
  emailExists: "כתובת האימייל כבר קיימת במערכת, אנא השתמש באימייל אחר",
  fileUploadError: "שגיאה ארעה בעת העלאת הקובץ",
  fileUploadCloudError: "שגיאה ארעה בעת העלאת הקובץ",
  fileTooBig: "הקובץ גדול מידי, גודל מקסימלי אפשרי {0}",
  formSubmitTitle: "כרטיס עובד (טופס 101)",
  formSubmitMsg: "Form has been successfully submitted.",
  formSubmitExtraMsg1: "PDF version will be sent to your {email} .",
  formSubmitExtraMsg2: "Please click on the below link to access the pdf",
  fileNotSupported: "סוגי קבצים נתמכים PDF, JPG, GIF או PNG"
};
