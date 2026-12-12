import{t as e}from"./jsx-runtime-lTuChwRC.js";import{n as t}from"./lib-BttBLMlh.js";var n=e(),r=`Keep this list in step with the overlays in profile-aii/source/.`,i=[{depth:2,text:`Differences from the base OEAPI`,id:`differences-from-the-base-oeapi`,children:[{depth:3,text:`Base version`,id:`base-version`},{depth:3,text:`Consumer`,id:`consumer`},{depth:3,text:`Location`,id:`location`},{depth:3,text:`Programme`,id:`programme`},{depth:3,text:`Programme offering`,id:`programme-offering`},{depth:3,text:`Organisation`,id:`organisation`},{depth:3,text:`Person`,id:`person`},{depth:3,text:`Enrolment (programme offering association)`,id:`enrolment-programme-offering-association`}]},{depth:2,text:`Versions`,id:`versions`,children:[{depth:3,text:`v0.1 (draft)`,id:`v01-draft`}]}],a={title:`Changelog`,lastModifiedTime:`2026-12-12T10:06:03.000Z`},o=`docs/changelog.mdx`;function s(e){let r={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.h2,{id:`differences-from-the-base-oeapi`,children:`Differences from the base OEAPI`}),`
`,(0,n.jsxs)(r.p,{children:[`Keep this list in step with the overlays in `,(0,n.jsx)(r.code,{inline:`true`,children:`profile-aii/source/`}),`.`]}),`
`,(0,n.jsx)(r.h3,{id:`base-version`,children:`Base version`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Built on OEAPI `,(0,n.jsx)(r.code,{inline:`true`,children:`release/6.0`}),` (commit `,(0,n.jsx)(r.code,{inline:`true`,children:`b352fe0`}),`, 3 December 2026), which uses `,(0,n.jsx)(r.code,{inline:`true`,children:`x-oeapi-extensible-enum`}),`.`]}),`
`]}),`
`,(0,n.jsx)(r.h3,{id:`consumer`,children:`Consumer`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`The generic consumer (`,(0,n.jsx)(r.code,{inline:`true`,children:`schemas/Consumer.yaml`}),`) uses `,(0,n.jsx)(r.code,{inline:`true`,children:`consumer-aii`}),` as its example key, and `,(0,n.jsx)(r.code,{inline:`true`,children:`exampleProperty`}),` is removed. Examples in the API Reference now show the AII consumer instead of `,(0,n.jsx)(r.code,{inline:`true`,children:`test-consumer`}),`.`]}),`
`]}),`
`,(0,n.jsx)(r.h3,{id:`location`,children:`Location`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Added a `,(0,n.jsx)(r.code,{inline:`true`,children:`Location`}),` schema (`,(0,n.jsx)(r.code,{inline:`true`,children:`schemas/Location.yaml`}),`), ahead of OEAPI v6.1. It can describe a campus, branch, building, room or desk, using `,(0,n.jsx)(r.code,{inline:`true`,children:`locationType`}),`.`]}),`
`]}),`
`,(0,n.jsx)(r.h3,{id:`programme`,children:`Programme`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Added `,(0,n.jsx)(r.code,{inline:`true`,children:`locations`}),`, a list of `,(0,n.jsx)(r.code,{inline:`true`,children:`Location`}),` objects, ahead of OEAPI v6.1.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Added the `,(0,n.jsx)(r.code,{inline:`true`,children:`consumer-aii`}),` consumer (`,(0,n.jsx)(r.code,{inline:`true`,children:`consumers/consumer-aii/ProgrammeConsumerAii.yaml`}),`). It started as a copy of the RIO V1 consumer and now differs from it:
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{inline:`true`,children:`consumerKey`}),` is required and fixed to `,(0,n.jsx)(r.code,{inline:`true`,children:`consumer-aii`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Added `,(0,n.jsx)(r.code,{inline:`true`,children:`admissionRequirementRules`}),`: rules for admission, such as first-year or continuing-student entry allowed and additional requirements, each with an optional validity period.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Added `,(0,n.jsx)(r.code,{inline:`true`,children:`entryPhase`}),` (`,(0,n.jsx)(r.code,{inline:`true`,children:`consumers/consumer-aii/EntryPhaseConsumerAii.yaml`}),`): allowed entry phases for enrolment and re-enrolment, whether re-enrolment is allowed, and the end date for (re-)enrolment.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Added `,(0,n.jsx)(r.code,{inline:`true`,children:`studyChoiceRemarks`}),`, and the joint degree fields `,(0,n.jsx)(r.code,{inline:`true`,children:`jointDegreeType`}),` and `,(0,n.jsx)(r.code,{inline:`true`,children:`jointDegreeURL`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Removed from the RIO set: `,(0,n.jsx)(r.code,{inline:`true`,children:`consentParticipationSTAP`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`deficiency`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`requirementsActivities`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`propaedeuticPhase`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`acceleratedRoute`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`sector`}),` and `,(0,n.jsx)(r.code,{inline:`true`,children:`privateCategory`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.h3,{id:`programme-offering`,children:`Programme offering`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Added the `,(0,n.jsx)(r.code,{inline:`true`,children:`consumer-aii`}),` consumer for programme offerings (`,(0,n.jsx)(r.code,{inline:`true`,children:`consumers/consumer-aii/ProgrammeOfferingConsumerAii.yaml`}),`): non-regular enrolment, entry date code, payment period, and numerus fixus attributes. Course offerings keep the generic OEAPI consumer.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{inline:`true`,children:`enrolmentPeriods[].targetGroups`}),` uses the values `,(0,n.jsx)(r.code,{inline:`true`,children:`first_year`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`continuing_students`}),` and `,(0,n.jsx)(r.code,{inline:`true`,children:`re_enrolment`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Added `,(0,n.jsx)(r.code,{inline:`true`,children:`locations`}),` to programme offerings, ahead of OEAPI v6.1.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Added `,(0,n.jsx)(r.code,{inline:`true`,children:`archived`}),` to the offering `,(0,n.jsx)(r.code,{inline:`true`,children:`state`}),` (`,(0,n.jsx)(r.code,{inline:`true`,children:`enumerations/offeringState.yaml`}),`). This applies to all offering types.`]}),`
`]}),`
`,(0,n.jsx)(r.h3,{id:`organisation`,children:`Organisation`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Added `,(0,n.jsx)(r.code,{inline:`true`,children:`training_company`}),` to `,(0,n.jsx)(r.code,{inline:`true`,children:`organisationType`}),` (`,(0,n.jsx)(r.code,{inline:`true`,children:`enumerations/organisationType.yaml`}),`), for training companies (leerbedrijven). A training company has no parent organisation.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Added the `,(0,n.jsx)(r.code,{inline:`true`,children:`consumer-aii`}),` consumer for organisations (`,(0,n.jsx)(r.code,{inline:`true`,children:`consumers/consumer-aii/OrganisationConsumerAii.yaml`}),`), with `,(0,n.jsx)(r.code,{inline:`true`,children:`recordState`}),` (`,(0,n.jsx)(r.code,{inline:`true`,children:`active`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`inactive`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`deleted`}),`; see ADR 0008) and references to two contact persons.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Recognitions (erkenningen) use `,(0,n.jsx)(r.code,{inline:`true`,children:`otherCodes`}),` with `,(0,n.jsx)(r.code,{inline:`true`,children:`codeType: leerbedrijf_id`}),`.`]}),`
`]}),`
`,(0,n.jsx)(r.h3,{id:`person`,children:`Person`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Added `,(0,n.jsx)(r.code,{inline:`true`,children:`education_number`}),` (onderwijsnummer) to `,(0,n.jsx)(r.code,{inline:`true`,children:`codeType`}),` (`,(0,n.jsx)(r.code,{inline:`true`,children:`enumerations/codeType.yaml`}),`). The BSN uses the existing `,(0,n.jsx)(r.code,{inline:`true`,children:`national_identity_number`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Added the `,(0,n.jsx)(r.code,{inline:`true`,children:`consumer-aii`}),` consumer for persons (`,(0,n.jsx)(r.code,{inline:`true`,children:`consumers/consumer-aii/PersonConsumerAii.yaml`}),`): confidentiality indicator, preferred surname, multiple nationalities with their documents (`,(0,n.jsx)(r.code,{inline:`true`,children:`NationalityConsumerAii.yaml`}),`), foreign national number, residence permits, marital status, postcode check, date of death, prior education (`,(0,n.jsx)(r.code,{inline:`true`,children:`PriorEducationConsumerAii.yaml`}),`), payment details (`,(0,n.jsx)(r.code,{inline:`true`,children:`PaymentDetailsConsumerAii.yaml`}),`) and legal representatives. Each legal representative has a `,(0,n.jsx)(r.code,{inline:`true`,children:`relationType`}),` (`,(0,n.jsx)(r.code,{inline:`true`,children:`mother`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`father`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`guardian`}),`, `,(0,n.jsx)(r.code,{inline:`true`,children:`other`}),`) and refers to a `,(0,n.jsx)(r.code,{inline:`true`,children:`Person`}),`, which can be expanded.`]}),`
`]}),`
`,(0,n.jsx)(r.h3,{id:`enrolment-programme-offering-association`,children:`Enrolment (programme offering association)`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Added the `,(0,n.jsx)(r.code,{inline:`true`,children:`consumer-aii`}),` consumer for programme offering associations (`,(0,n.jsx)(r.code,{inline:`true`,children:`consumers/consumer-aii/ProgrammeOfferingAssociationConsumerAii.yaml`}),`): enrolment request and sequence, entry date and phase, study choice check, colloquium doctum, external candidate, learning path, training company, mbo chain identifier, end of enrolment and notifications. Other association types keep the generic OEAPI consumer.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Numerus fixus selection data is grouped in `,(0,n.jsx)(r.code,{inline:`true`,children:`numerusFixus`}),` (`,(0,n.jsx)(r.code,{inline:`true`,children:`consumers/consumer-aii/NumerusFixusConsumerAii.yaml`}),`).`]}),`
`,(0,n.jsxs)(r.li,{children:[`Added `,(0,n.jsx)(r.code,{inline:`true`,children:`tuitionFeePayments`}),` (`,(0,n.jsx)(r.code,{inline:`true`,children:`consumers/consumer-aii/TuitionFeePaymentConsumerAii.yaml`}),`): per academic year the institution, whether the fee is paid, the amounts, the number of instalments and the SEPA direct debit details.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Added `,(0,n.jsx)(r.code,{inline:`true`,children:`tuition_fee`}),` and `,(0,n.jsx)(r.code,{inline:`true`,children:`administration_fee`}),` to `,(0,n.jsx)(r.code,{inline:`true`,children:`costType`}),` (`,(0,n.jsx)(r.code,{inline:`true`,children:`enumerations/costType.yaml`}),`).`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{id:`versions`,children:`Versions`}),`
`,(0,n.jsx)(r.h3,{id:`v01-draft`,children:`v0.1 (draft)`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`First version of the profile.`}),`
`,(0,n.jsxs)(r.li,{children:[`Scope: only the endpoints for academic sessions, learning outcomes, organisations, persons, programmes, programme offerings and programme offering associations (set in `,(0,n.jsx)(r.code,{inline:`true`,children:`include.tags`}),` in `,(0,n.jsx)(r.code,{inline:`true`,children:`profile.yaml`}),`). Courses, components, groups, buildings and rooms are not part of this version.`]}),`
`]})]})}function c(e={}){let{wrapper:r}={...t(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}export{o as __filepath,c as default,r as excerpt,a as frontmatter,i as tableOfContents};
//# sourceMappingURL=changelog-DG2Yumqx.js.map