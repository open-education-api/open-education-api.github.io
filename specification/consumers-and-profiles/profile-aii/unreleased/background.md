# Background

<Callout type="note" title="To do">
  Describe the context of the profile here.
</Callout>

## Purpose

What problem does this profile solve, and for whom?

## Parties and roles

| Party | Role |
|---|---|
| | |

## Objects and relations

The diagram shows the OEAPI objects this profile uses, how they refer to each other, and what the AII profile adds to each of them.
Only the additions are listed per object; the full definitions are in the [API Reference](/api).

<Mermaid chart={`
classDiagram
  direction TB

  class Organisation {
    organisationType: training_company
    consumer.recordState
    consumer.recognitionContactPersonId
    consumer.secondContactPersonId
  }
  class Programme {
    locations
    consumer.admissionRequirementRules
    consumer.entryPhase
    consumer.studyChoiceCheck, studyChoiceRemarks
    consumer.jointDegreeType, jointDegreeURL
    consumer.educationOffererCode, educationLocationCode
  }
  class ProgrammeOffering {
    locations
    state: archived
    enrolmentPeriods: targetGroups
    consumer.entryDateCode
    consumer.paymentPeriodStartDateTime, EndDateTime
    consumer.maxEnrolmentAttempts, translingual
    consumer.fixus, position and validation notifications
  }
  class Enrolment["ProgrammeOfferingAssociation (enrolment)"] {
    consumer.enrolmentRequestDateTime
    consumer.entryDateTime, entryPhase
    consumer.learningPath
    consumer.numerusFixus
    consumer.tuitionFeePayments
    consumer.notifications
  }
  class Person {
    codeType: education_number
    consumer.nationalities
    consumer.residencePermits
    consumer.priorEducation
    consumer.paymentDetails
    consumer.legalRepresentatives
  }
  class Location {
    locationType
    address
    added ahead of OEAPI v6.1
  }
  class AcademicSession
  class LearningOutcome

  Programme "*" --> "1" Organisation : organisationId
  ProgrammeOffering "*" --> "1" Programme : programmeId
  ProgrammeOffering "*" --> "0..1" Organisation : organisationId
  ProgrammeOffering "*" --> "0..1" AcademicSession : academicSessionId
  Programme "*" --> "*" LearningOutcome : learningOutcomeIds
  Programme "*" --> "*" Location : locations
  ProgrammeOffering "*" --> "*" Location : locations
  Enrolment "*" --> "1" ProgrammeOffering : programmeOfferingId
  Enrolment "*" --> "1" Person : personId
  Enrolment ..> Organisation : trainingCompanyId
  Enrolment ..> AcademicSession : tuitionFeePayments
  Enrolment ..> Enrolment : previousAssociationId
  Person ..> Person : legalRepresentatives
  Organisation ..> Person : contact persons

  style Location fill:#fff4e5,stroke:#dd6b20,stroke-width:2px
  style Organisation fill:#ebf4ff,stroke:#2b6cb0
  style Programme fill:#ebf4ff,stroke:#2b6cb0
  style ProgrammeOffering fill:#ebf4ff,stroke:#2b6cb0
  style Enrolment fill:#ebf4ff,stroke:#2b6cb0
  style Person fill:#ebf4ff,stroke:#2b6cb0
  style AcademicSession fill:#ffffff,stroke:#718096
  style LearningOutcome fill:#ffffff,stroke:#718096
`} />

How to read the diagram:

- **Blue objects** are OEAPI objects that this profile extends, mostly through the AII consumer (`consumer.…`).
- **The orange object** (`Location`) is new in this profile. It is expected in OEAPI v6.1.
- **White objects** are used as they are in OEAPI.
- **Solid arrows** are references that exist in OEAPI, such as `programmeId`. **Dashed arrows** are references added through the AII consumer.
- A **training company** (leerbedrijf) is an `Organisation` with `organisationType: training_company`. The enrolment refers to it with `consumer.trainingCompanyId`.
- **Legal representatives** and the **contact persons** of a training company are `Person` objects.

## Relation to the OEAPI

This profile does not change the OEAPI itself. It is a set of overlays on the OEAPI source:

- **Added attributes** are placed in the `consumer` object with `consumerKey: consumer-aii`.
- **Restrictions**, such as extra required attributes, are applied to existing objects.
- **Removed attributes and parameters** are left out of the profile specification.

See the [changelog](/changelog) for the full list of differences.

## Scope

What is in scope, and what is explicitly out of scope.
