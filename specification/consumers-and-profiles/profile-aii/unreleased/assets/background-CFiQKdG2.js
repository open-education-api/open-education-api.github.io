import{t as e}from"./jsx-runtime-lTuChwRC.js";import{n as t}from"./lib-BttBLMlh.js";var n=e(),r=`What problem does this profile solve, and for whom?`,i=[{depth:2,text:`Purpose`,id:`purpose`},{depth:2,text:`Parties and roles`,id:`parties-and-roles`},{depth:2,text:`Objects and relations`,id:`objects-and-relations`},{depth:2,text:`Relation to the OEAPI`,id:`relation-to-the-oeapi`},{depth:2,text:`Scope`,id:`scope`}],a={title:`Background`,lastModifiedTime:`2026-12-12T11:33:19.000Z`},o=`docs/background.mdx`;function s(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Callout:i,Mermaid:a}=r;return i||l(`Callout`,!0),a||l(`Mermaid`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(i,{type:`note`,title:`To do`,children:(0,n.jsx)(r.p,{children:`Describe the context of the profile here.`})}),`
`,(0,n.jsx)(r.h2,{id:`purpose`,children:`Purpose`}),`
`,(0,n.jsx)(r.p,{children:`What problem does this profile solve, and for whom?`}),`
`,(0,n.jsx)(r.h2,{id:`parties-and-roles`,children:`Parties and roles`}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Party`}),(0,n.jsx)(r.th,{children:`Role`})]})}),(0,n.jsx)(r.tbody,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{}),(0,n.jsx)(r.td,{})]})})]}),`
`,(0,n.jsx)(r.h2,{id:`objects-and-relations`,children:`Objects and relations`}),`
`,(0,n.jsxs)(r.p,{children:[`The diagram shows the OEAPI objects this profile uses, how they refer to each other, and what the AII profile adds to each of them.
Only the additions are listed per object; the full definitions are in the `,(0,n.jsx)(r.a,{href:`/api`,children:`API Reference`}),`.`]}),`
`,(0,n.jsx)(a,{chart:`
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
`}),`
`,(0,n.jsx)(r.p,{children:`How to read the diagram:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Blue objects`}),` are OEAPI objects that this profile extends, mostly through the AII consumer (`,(0,n.jsx)(r.code,{inline:`true`,children:`consumer.…`}),`).`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`The orange object`}),` (`,(0,n.jsx)(r.code,{inline:`true`,children:`Location`}),`) is new in this profile. It is expected in OEAPI v6.1.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`White objects`}),` are used as they are in OEAPI.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Solid arrows`}),` are references that exist in OEAPI, such as `,(0,n.jsx)(r.code,{inline:`true`,children:`programmeId`}),`. `,(0,n.jsx)(r.strong,{children:`Dashed arrows`}),` are references added through the AII consumer.`]}),`
`,(0,n.jsxs)(r.li,{children:[`A `,(0,n.jsx)(r.strong,{children:`training company`}),` (leerbedrijf) is an `,(0,n.jsx)(r.code,{inline:`true`,children:`Organisation`}),` with `,(0,n.jsx)(r.code,{inline:`true`,children:`organisationType: training_company`}),`. The enrolment refers to it with `,(0,n.jsx)(r.code,{inline:`true`,children:`consumer.trainingCompanyId`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Legal representatives`}),` and the `,(0,n.jsx)(r.strong,{children:`contact persons`}),` of a training company are `,(0,n.jsx)(r.code,{inline:`true`,children:`Person`}),` objects.`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{id:`relation-to-the-oeapi`,children:`Relation to the OEAPI`}),`
`,(0,n.jsx)(r.p,{children:`This profile does not change the OEAPI itself. It is a set of overlays on the OEAPI source:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Added attributes`}),` are placed in the `,(0,n.jsx)(r.code,{inline:`true`,children:`consumer`}),` object with `,(0,n.jsx)(r.code,{inline:`true`,children:`consumerKey: consumer-aii`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Restrictions`}),`, such as extra required attributes, are applied to existing objects.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Removed attributes and parameters`}),` are left out of the profile specification.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`See the `,(0,n.jsx)(r.a,{href:`/changelog`,children:`changelog`}),` for the full list of differences.`]}),`
`,(0,n.jsx)(r.h2,{id:`scope`,children:`Scope`}),`
`,(0,n.jsx)(r.p,{children:`What is in scope, and what is explicitly out of scope.`})]})}function c(e={}){let{wrapper:r}={...t(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{o as __filepath,c as default,r as excerpt,a as frontmatter,i as tableOfContents};
//# sourceMappingURL=background-CFiQKdG2.js.map