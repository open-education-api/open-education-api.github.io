# Changelog

## Differences from the base OEAPI

Keep this list in step with the overlays in `profile-aii/source/`.

### Base version

- Built on OEAPI `release/6.0` (commit `b352fe0`, 3 December 2026), which uses `x-oeapi-extensible-enum`.

### Consumer

- The generic consumer (`schemas/Consumer.yaml`) uses `consumer-aii` as its example key, and `exampleProperty` is removed. Examples in the API Reference now show the AII consumer instead of `test-consumer`.

### Location

- Added a `Location` schema (`schemas/Location.yaml`), ahead of OEAPI v6.1. It can describe a campus, branch, building, room or desk, using `locationType`.

### Programme

- Added `locations`, a list of `Location` objects, ahead of OEAPI v6.1.
- Added the `consumer-aii` consumer (`consumers/consumer-aii/ProgrammeConsumerAii.yaml`). It started as a copy of the RIO V1 consumer and now differs from it:
  - `consumerKey` is required and fixed to `consumer-aii`.
  - Added `admissionRequirementRules`: rules for admission, such as first-year or continuing-student entry allowed and additional requirements, each with an optional validity period.
  - Added `entryPhase` (`consumers/consumer-aii/EntryPhaseConsumerAii.yaml`): allowed entry phases for enrolment and re-enrolment, whether re-enrolment is allowed, and the end date for (re-)enrolment.
  - Added `studyChoiceRemarks`, and the joint degree fields `jointDegreeType` and `jointDegreeURL`.
  - Removed from the RIO set: `consentParticipationSTAP`, `deficiency`, `requirementsActivities`, `propaedeuticPhase`, `acceleratedRoute`, `sector` and `privateCategory`.

### Programme offering

- Added the `consumer-aii` consumer for programme offerings (`consumers/consumer-aii/ProgrammeOfferingConsumerAii.yaml`): non-regular enrolment, entry date code, payment period, and numerus fixus attributes. Course offerings keep the generic OEAPI consumer.
- `enrolmentPeriods[].targetGroups` uses the values `first_year`, `continuing_students` and `re_enrolment`.
- Added `locations` to programme offerings, ahead of OEAPI v6.1.
- Added `archived` to the offering `state` (`enumerations/offeringState.yaml`). This applies to all offering types.

### Organisation

- Added `training_company` to `organisationType` (`enumerations/organisationType.yaml`), for training companies (leerbedrijven). A training company has no parent organisation.
- Added the `consumer-aii` consumer for organisations (`consumers/consumer-aii/OrganisationConsumerAii.yaml`), with `recordState` (`active`, `inactive`, `deleted`; see ADR 0008) and references to two contact persons.
- Recognitions (erkenningen) use `otherCodes` with `codeType: leerbedrijf_id`.

### Person

- Added `education_number` (onderwijsnummer) to `codeType` (`enumerations/codeType.yaml`). The BSN uses the existing `national_identity_number`.
- Added the `consumer-aii` consumer for persons (`consumers/consumer-aii/PersonConsumerAii.yaml`): confidentiality indicator, preferred surname, multiple nationalities with their documents (`NationalityConsumerAii.yaml`), foreign national number, residence permits, marital status, postcode check, date of death, prior education (`PriorEducationConsumerAii.yaml`), payment details (`PaymentDetailsConsumerAii.yaml`) and legal representatives. Each legal representative has a `relationType` (`mother`, `father`, `guardian`, `other`) and refers to a `Person`, which can be expanded.

### Enrolment (programme offering association)

- Added the `consumer-aii` consumer for programme offering associations (`consumers/consumer-aii/ProgrammeOfferingAssociationConsumerAii.yaml`): enrolment request and sequence, entry date and phase, study choice check, colloquium doctum, external candidate, learning path, training company, mbo chain identifier, end of enrolment and notifications. Other association types keep the generic OEAPI consumer.
- Numerus fixus selection data is grouped in `numerusFixus` (`consumers/consumer-aii/NumerusFixusConsumerAii.yaml`).
- Added `tuitionFeePayments` (`consumers/consumer-aii/TuitionFeePaymentConsumerAii.yaml`): per academic year the institution, whether the fee is paid, the amounts, the number of instalments and the SEPA direct debit details.
- Added `tuition_fee` and `administration_fee` to `costType` (`enumerations/costType.yaml`).

## Versions

### v0.1 (draft)

- First version of the profile.
- Scope: only the endpoints for academic sessions, learning outcomes, organisations, persons, programmes, programme offerings and programme offering associations (set in `include.tags` in `profile.yaml`). Courses, components, groups, buildings and rooms are not part of this version.
