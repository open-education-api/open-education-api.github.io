# Examples

These examples show how this profile is used, from publishing a programme to enrolling a student.
They all follow one user story, so the examples refer to each other: the enrolment links the person to the programme offering, and so on.
`npm run validate:examples` checks every example on this page against the profile specification.

## User story

All people, organisations and numbers in this story are fictional.

### Who is involved

| Who | Role | Example |
|---|---|---|
| Hogeschool Voorbeeld | Institution offering the programme | [Programme](#programme-opleiding), [Programme offering](#programme-offering-openstelling-opleiding) |
| Yasmine Benali | Prospective student | [Person](#person-persoonsgegevens), [Enrolment](#enrolment-inschrijving) |
| Fatima and Karim Benali | Yasmine's parents and legal representatives | Inside the [Person](#person-persoonsgegevens) example |
| Voorbeeld Techniek B.V. | Training company (leerbedrijf) for mbo students | [Training company](#training-company-leerbedrijf), and the mbo variant of the enrolment |

### User stories

- As an **institution**, I want to publish my programmes and their offerings, including admission rules, enrolment periods and costs, so that prospective students can find them and apply.
- As a **prospective student**, I want to apply for a programme with a numerus fixus, take part in the selection and pay the tuition fee, so that I can start my studies.
- As an **institution**, I want to receive an enrolment with the student's personal data, nationalities, prior education, legal representatives and payment details, so that I can process the enrolment without asking for the same information again.
- As an **mbo institution**, I want to link an enrolment with work-based learning to a recognised training company, so that the student's workplace is registered with the enrolment.

### The story

1. **Publishing (autumn 2026).** Hogeschool Voorbeeld publishes its full-time bachelor's programme HBO-ICT (the *programme*) and the cohort starting in September 2027 (the *programme offering*).
   The cohort has a numerus fixus of 200 places. First-year students can apply from 1 October 2026 to 15 January 2027.
2. **The applicant.** Yasmine Benali was born on 18 March 2010 in Casablanca and has Moroccan and Canadian nationality.
   She moved to Helmond in August 2025 with a residence permit. She left her lycée in Morocco without a diploma, and finishes havo at a school in Helmond in June 2027.
   She will be 17 when the programme starts, so her parents are her legal representatives: her mother lives in Casablanca, her father in Toronto.
3. **Applying (January 2027).** On 10 January 2027 Yasmine applies for the cohort. This creates her *enrolment*, with the state `pending`.
4. **Selection (April 2027).** In the selection on 15 April 2027 she gets ranking number 87, so a place is available. She accepts it on 20 April, and the enrolment becomes `associated`.
5. **Paying.** Yasmine pays the tuition fee for 2027-2028 herself, from her own Dutch account, with a digital direct debit mandate: €2,694.00 tuition plus €50.00 administration costs, in 10 instalments.
6. **Starting (September 2027).** On 1 September 2027 Yasmine starts in the propaedeutic phase.

Separately, the **training company** example shows Voorbeeld Techniek B.V. in Helmond, a company recognised for work-based learning. The mbo variant of the enrolment shows how a `bbl` enrolment refers to it.

## Programme (opleiding)

A full-time professional bachelor's programme at a fictional institution, Hogeschool Voorbeeld.

```http
GET /programmes/6f1c2a3b-4d5e-4f60-8a71-92b3c4d5e6f7?consumer=consumer-aii
```

<Callout type="note" title="Expanded objects">
  The example shows `learningOutcomes` and `locations` as full objects.
  Without expansion, only `learningOutcomeIds` is returned.
  The `expand` parameter of `GET /programmes/{programmeId}` doesn't list `learningOutcomes` or `locations` yet; see the open points below.
</Callout>

```json
{
  "programmeId": "6f1c2a3b-4d5e-4f60-8a71-92b3c4d5e6f7",
  "primaryCode": {
    "codeType": "programme_code",
    "code": "34567"
  },
  "programmeType": "programme",
  "name": [
    {
      "language": "nl-NL",
      "value": "Bachelor HBO-ICT"
    },
    {
      "language": "en-GB",
      "value": "Bachelor of ICT"
    }
  ],
  "abbreviation": "HBO-ICT",
  "description": [
    {
      "language": "nl-NL",
      "value": "Vierjarige hbo-bacheloropleiding waarin studenten leren software en ICT-oplossingen te ontwerpen, bouwen en beheren."
    },
    {
      "language": "en-GB",
      "value": "Four-year professional bachelor's programme in which students learn to design, build and manage software and ICT solutions."
    }
  ],
  "teachingLanguages": [
    "nld"
  ],
  "studyLoad": [
    {
      "studyLoadUnit": "ects",
      "value": 240
    }
  ],
  "qualificationAwarded": "bachelor",
  "qualificationDesignations": [
    "of Science"
  ],
  "modeOfStudy": "full_time",
  "duration": "P4Y",
  "firstStartDateTime": "2015-09-01T00:00:00+02:00",
  "levelOfQualification": "eqf_6",
  "fieldsOfStudy": "0613",
  "admissionRequirements": [
    {
      "language": "nl-NL",
      "value": "Een havo-, vwo- of mbo-4-diploma. Voor havo en vwo gelden geen aanvullende profieleisen."
    },
    {
      "language": "en-GB",
      "value": "A Dutch havo, vwo or mbo level 4 diploma, or an equivalent international diploma."
    }
  ],
  "qualificationRequirements": [
    {
      "language": "nl-NL",
      "value": "Het diploma wordt uitgereikt na het behalen van 240 EC, inclusief propedeuse, stage en afstudeeropdracht."
    },
    {
      "language": "en-GB",
      "value": "The diploma is awarded after obtaining 240 ECTS, including the first-year programme, an internship and a graduation project."
    }
  ],
  "learningOutcomeIds": [
    "0a7d9c1e-1111-4a2b-9c3d-4e5f6a7b8c01",
    "0a7d9c1e-2222-4a2b-9c3d-4e5f6a7b8c02"
  ],
  "learningOutcomes": [
    {
      "learningOutcomeId": "0a7d9c1e-1111-4a2b-9c3d-4e5f6a7b8c01",
      "primaryCode": {
        "codeType": "identifier",
        "code": "LR-ANALYSEREN"
      },
      "name": [
        {
          "language": "nl-NL",
          "value": "Analyseren"
        },
        {
          "language": "en-GB",
          "value": "Analysing"
        }
      ],
      "description": [
        {
          "language": "en-GB",
          "value": "The graduate analyses the context and requirements of an ICT problem and translates them into a problem definition."
        }
      ],
      "childIds": [
        "0a7d9c1e-2222-4a2b-9c3d-4e5f6a7b8c02"
      ],
      "complexityLevel": "bloom_4",
      "fieldsOfStudy": "0613"
    },
    {
      "learningOutcomeId": "0a7d9c1e-2222-4a2b-9c3d-4e5f6a7b8c02",
      "primaryCode": {
        "codeType": "identifier",
        "code": "LR-ANALYSEREN-1"
      },
      "name": [
        {
          "language": "nl-NL",
          "value": "Requirements opstellen"
        },
        {
          "language": "en-GB",
          "value": "Drawing up requirements"
        }
      ],
      "parentIds": [
        "0a7d9c1e-1111-4a2b-9c3d-4e5f6a7b8c01"
      ],
      "complexityLevel": "bloom_3"
    }
  ],
  "assessment": [
    {
      "language": "en-GB",
      "value": "Assessment through projects, portfolios, written exams and a graduation assignment with a final presentation."
    }
  ],
  "resources": [
    "Laptop meeting the programme's minimum specifications",
    "Course literature per unit, listed in the study guide"
  ],
  "link": "https://www.hogeschool-voorbeeld.nl/opleidingen/hbo-ict",
  "otherCodes": [
    {
      "codeType": "identifier",
      "code": "HBO-ICT-VT"
    }
  ],
  "coordinatorIds": [
    "5b6c7d8e-3333-4f00-a1b2-c3d4e5f60708"
  ],
  "organisationId": "1c2d3e4f-4444-4a5b-8c6d-7e8f90a1b2c3",
  "locations": [
    {
      "locationType": "branch_location",
      "primaryCode": {
        "codeType": "identifier",
        "code": "VEST-UTR"
      },
      "name": [
        {
          "language": "nl-NL",
          "value": "Vestiging Utrecht"
        }
      ],
      "address": {
        "addressType": "visit",
        "street": "Voorbeeldlaan",
        "streetNumber": "12",
        "postCode": "3584 AB",
        "city": "Utrecht",
        "countryCode": {
          "iso3166-1-alpha2": "NL"
        }
      },
      "locationPurpose": [
        "education"
      ],
      "validFrom": "2015-09-01T00:00:00+02:00"
    }
  ],
  "validFrom": "2015-09-01T00:00:00+02:00",
  "validTo": null,
  "consumer": {
    "consumerKey": "consumer-aii",
    "type": "programme",
    "educationOffererCode": "123A456",
    "educationLocationCode": "123X456",
    "studyChoiceCheck": "study_choice_check_mandatory",
    "studyChoiceRemarks": [
      {
        "language": "nl-NL",
        "value": "Aanmelders na 1 mei hebben recht op een studiekeuzecheck, maar niet op een gegarandeerde plaats."
      },
      {
        "language": "en-GB",
        "value": "Applicants after 1 May are entitled to a study choice check, but are not guaranteed a place."
      }
    ],
    "admissionRequirementRules": [
      {
        "type": "first_year_enrolment_allowed",
        "ruleValue": "yes",
        "validFrom": "2026-10-01T00:00:00+02:00",
        "validTo": "2027-09-01T00:00:00+02:00"
      },
      {
        "type": "higher_year_enrolment_allowed",
        "ruleValue": "yes",
        "validFrom": "2026-10-01T00:00:00+02:00",
        "validTo": "2027-09-01T00:00:00+02:00"
      },
      {
        "type": "student_allowed",
        "ruleValue": "yes"
      },
      {
        "type": "external_candidate_allowed",
        "ruleValue": "no"
      },
      {
        "type": "mode_of_study_change_allowed",
        "ruleValue": "yes"
      },
      {
        "type": "teachingLanguageChangeAllowed",
        "ruleValue": "no"
      },
      {
        "type": "additional_requirements",
        "description": [
          {
            "language": "nl-NL",
            "value": "Voor het profiel Embedded Systems is wiskunde B vereist."
          },
          {
            "language": "en-GB",
            "value": "Mathematics B is required for the Embedded Systems profile."
          }
        ],
        "ruleValue": "wiskunde B",
        "validFrom": "2026-10-01T00:00:00+02:00",
        "validTo": "2027-09-01T00:00:00+02:00"
      }
    ],
    "entryPhase": {
      "phases": [
        {
          "type": "enrolment",
          "allowed": [
            "propaedeutic_phase"
          ]
        },
        {
          "type": "re_enrolment",
          "allowed": [
            "propaedeutic_phase",
            "post_propaedeutic_phase"
          ]
        }
      ],
      "reEnrolmentAllowed": true,
      "enrolmentEndDateTime": "2027-08-31T23:59:59+02:00"
    }
  }
}
```

### Where the fields come from

| Source field (Opleiding) | In the example |
|---|---|
| OpleidingID | `programmeId` |
| Onderwijscode | `primaryCode` with `codeType: programme_code` |
| InstellingsID | `organisationId`. Expanded, the organisation carries the institution code as `primaryCode` with `codeType: institution_code`. |
| Naam opleiding, Internationale naam | `name`, one entry per language |
| Opleidingsniveau | `levelOfQualification` (EQF: Ad = `eqf_5`, bachelor = `eqf_6`, master = `eqf_7`, doctorate = `eqf_8`) |
| Opleidingsvorm | `modeOfStudy` |
| Voertaal | `teachingLanguages` (ISO 639-2: `nld`, `eng`) |
| Datum ingang, Datum beëindiging | `validFrom`, `validTo` |
| KwalificatieEis | `qualificationRequirements` |
| LeerResultaten | `learningOutcomes`, with a parent and a child outcome |
| Beoordeling, Resources, Opleiding URL | `assessment`, `resources`, `link` |
| VestigingID | `locations` with `locationType: branch_location` |
| Aanvullende identificatie code | `otherCodes` |
| Eerstejaars-/hogerejaarsinstroom toegestaan, Student/extraneus toegestaan, Wijziging opleidingsvorm/voertaal toegestaan, Aanvullende eisen, Datum ingang/beëindiging eisen | `consumer.admissionRequirementRules`, one rule per item |
| Studiekeuzecheck verplicht, Studiekeuzecheck na 1 mei | `consumer.studyChoiceCheck` and `consumer.studyChoiceRemarks` |
| Instroom fase, Instroom herinschrijving fase, Herinschrijving toegestaan | `consumer.entryPhase` |

## Joint degree

For a joint degree, the programme carries the same fields, plus these consumer fields:

```json
{
  "consumer": {
    "consumerKey": "consumer-aii",
    "…": "(all fields from the example above)",
    "jointDegreeType": "joint_degree",
    "jointPartnerCodes": [
      "987A654"
    ],
    "foreignPartners": [
      "Example University, Belgium"
    ],
    "jointDegreeURL": "https://www.hogeschool-voorbeeld.nl/opleidingen/hbo-ict/joint-degree"
  }
}
```

## Programme offering (openstelling opleiding)

The full-time cohort of the HBO-ICT programme above that starts in September 2027.
This example uses a numerus fixus, so the capacity fields are filled in.

```http
GET /programme-offerings/9a8b7c6d-5e4f-4a3b-9c2d-1e0f2a3b4c5d?consumer=consumer-aii
```

```json
{
  "programmeOfferingId": "9a8b7c6d-5e4f-4a3b-9c2d-1e0f2a3b4c5d",
  "primaryCode": {
    "codeType": "offering_code",
    "code": "HBO-ICT-VT-2027"
  },
  "name": [
    {
      "language": "nl-NL",
      "value": "HBO-ICT voltijd, cohort 2027-2028"
    },
    {
      "language": "en-GB",
      "value": "Bachelor of ICT full-time, cohort 2027-2028"
    }
  ],
  "programmeId": "6f1c2a3b-4d5e-4f60-8a71-92b3c4d5e6f7",
  "academicSessionId": "2b3c4d5e-6f70-4a81-92b3-c4d5e6f70819",
  "state": "active",
  "startDateTime": "2027-09-01T00:00:00+02:00",
  "endDateTime": "2031-09-01T00:00:00+02:00",
  "flexibleEntryPeriodStartDateTime": "2028-02-01T00:00:00+01:00",
  "flexibleEntryPeriodEndDateTime": "2028-02-15T00:00:00+01:00",
  "teachingLanguages": [
    "nl"
  ],
  "modesOfDelivery": [
    "presential"
  ],
  "maxNumberStudents": 200,
  "minNumberStudents": 20,
  "pendingNumberStudents": 35,
  "enrolmentPeriods": [
    {
      "targetGroups": [
        "first_year"
      ],
      "startDateTime": "2026-10-01T00:00:00+02:00",
      "endDateTime": "2027-01-15T23:59:59+01:00",
      "enrolmentType": "broker",
      "comment": "Numerus fixus: apply before 15 January to take part in the selection."
    },
    {
      "targetGroups": [
        "continuing_students"
      ],
      "startDateTime": "2026-10-01T00:00:00+02:00",
      "endDateTime": "2027-08-31T23:59:59+02:00",
      "enrolmentType": "broker"
    },
    {
      "targetGroups": [
        "re_enrolment"
      ],
      "startDateTime": "2027-04-01T00:00:00+02:00",
      "endDateTime": "2027-08-31T23:59:59+02:00",
      "enrolmentType": "broker"
    }
  ],
  "priceInformation": [
    {
      "costType": "total_costs",
      "amount": "2694.00",
      "currency": "EUR",
      "displayAmount": [
        {
          "language": "nl-NL",
          "value": "€ 2.694,00 per studiejaar (wettelijk collegegeld)"
        },
        {
          "language": "en-GB",
          "value": "€2,694.00 per academic year (statutory tuition fee)"
        }
      ]
    }
  ],
  "link": "https://www.hogeschool-voorbeeld.nl/opleidingen/hbo-ict/voltijd-2027",
  "supplementaryInformation": [
    {
      "role": "marketing",
      "type": "text_plain",
      "value": [
        {
          "language": "nl-NL",
          "value": "Open dag op zaterdag 14 november 2026 en zaterdag 6 februari 2027."
        },
        {
          "language": "en-GB",
          "value": "Open days on Saturday 14 November 2026 and Saturday 6 February 2027."
        }
      ]
    }
  ],
  "organisationId": "1c2d3e4f-4444-4a5b-8c6d-7e8f90a1b2c3",
  "locations": [
    {
      "locationType": "room",
      "primaryCode": {
        "codeType": "room_code",
        "code": "UTR-D1.12"
      },
      "name": [
        {
          "language": "nl-NL",
          "value": "Lokaal D1.12, gebouw D, Vestiging Utrecht"
        }
      ],
      "floor": "1",
      "locationPurpose": [
        "education"
      ],
      "validFrom": "2027-09-01T00:00:00+02:00"
    }
  ],
  "consumer": {
    "consumerKey": "consumer-aii",
    "nonRegularEnrolment": false,
    "entryDateCode": "2027-09",
    "paymentPeriodStartDateTime": "2027-05-01T00:00:00+02:00",
    "paymentPeriodEndDateTime": "2027-09-01T00:00:00+02:00",
    "maxEnrolmentAttempts": 3,
    "translingual": false,
    "fixusNotification": true,
    "positionNotification": true,
    "validationNotification": false
  }
}
```

### Enrolment periods

Enrolment windows use the OEAPI's own `enrolmentPeriods`, with one period per target group.
This profile uses these values for `targetGroups`:

| Target group | Meaning | Source field |
|---|---|---|
| `first_year` | First-year students (*eerstejaars*) | Datum ingang / beëindiging eerstejaars, Sluiting aanbieding |
| `continuing_students` | Students entering a later year (*hogerejaars*) | Datum ingang / beëindiging hogerejaars |
| `re_enrolment` | Students re-enrolling for the next year (*herinschrijving*) | (Her)inschrijving datum |

### Where the offering fields come from

| Source field | In the example |
|---|---|
| OpenstellingOpleidingID | `programmeOfferingId` |
| AangebodenOpleidingsCohort | the programme offering itself, identified by `primaryCode` with `codeType: offering_code` |
| OpleidingID | `programmeId` (expanded: `programme`) |
| Periode code, Opleidingscohort, Periode datum ingang / beëindiging | `academicSessionId` (expanded: `academicSession`), the study year 2027-2028 |
| Aanvullende identificatie naam | `name` |
| Startdatum, Datum ingang, Datum beëindiging | `startDateTime`, `endDateTime` |
| Tussentijdse instroom, Datum einde instroom | `flexibleEntryPeriodStartDateTime`, `flexibleEntryPeriodEndDateTime` |
| Aantal plaatsen, minimaal aantal studenten, Aantal gereserveerd | `maxNumberStudents`, `minNumberStudents`, `pendingNumberStudents` |
| Opengesteld / verborgen (state) | `state`: `concept`, `cancelled`, `active`, `inactive` or `archived`. This profile adds `archived` to the OEAPI values. |
| Onderwijsvorm (modeOfDelivery) | `modesOfDelivery`, a list. On campus is `presential`; distance learning is `online`; `hybrid` and `blended` also exist. |
| Kosteninformatie (collegegeld) | `priceInformation` with `costType: total_costs` (an extensible enumeration, so a value such as statutory tuition can be added) |
| Locatie / ruimte (rooms) | `locations` with `locationType: room`. OEAPI v6.0 offerings have no `locations`; this profile adds it ahead of v6.1. |
| URL naar aanbodinformatie | `link` |
| Aanvullende informatie | `supplementaryInformation`, with a `role` (`announcement`, `badge`, `marketing`, `promo`) and a `type` (`text_plain`, `text_md`, `uri`, …) |
| Aanbiedende organisatie / vestiging | `organisationId` (expanded: `organisation`) |
| Voertaal | `teachingLanguages` (RFC 4647 on offerings: `nl`, `en`) |
| Enrolment dates for first-year and continuing students, (her)inschrijving datum, Sluiting aanbieding | `enrolmentPeriods` (see above) |
| Inschrijving niet regulier | `consumer.nonRegularEnrolment` |
| InstroomdatumCode | `consumer.entryDateCode` |
| Betalingsdatum ingang / beëindiging | `consumer.paymentPeriodStartDateTime` / `consumer.paymentPeriodEndDateTime` |
| Maximaal aantal pogingen | `consumer.maxEnrolmentAttempts` |
| Taaloverstijgend | `consumer.translingual` |
| Fixus / Rangnummer / Controle notificatie | `consumer.fixusNotification` / `consumer.positionNotification` / `consumer.validationNotification` |

## Training company (leerbedrijf)

A training company is an `Organisation` with `organisationType: training_company`.
Unlike the other organisation types, it has no parent organisation.

```http
GET /organisations/3e4f5a6b-7777-4c8d-9e0f-a1b2c3d4e5f6?consumer=consumer-aii
```

```json
{
  "organisationId": "3e4f5a6b-7777-4c8d-9e0f-a1b2c3d4e5f6",
  "primaryCode": {
    "codeType": "leerbedrijf_id",
    "code": "100123456"
  },
  "organisationType": "training_company",
  "name": [
    {
      "language": "nl-NL",
      "value": "Voorbeeld Techniek B.V."
    }
  ],
  "addresses": [
    {
      "addressType": "visit",
      "street": "Industrieweg",
      "streetNumber": "25A",
      "additional": [
        {
          "language": "nl-NL",
          "value": "tegenover"
        }
      ],
      "postCode": "5701 AB",
      "city": "Helmond",
      "countryCode": {
        "iso3166-1-alpha2": "NL"
      }
    }
  ],
  "otherCodes": [
    {
      "codeType": "leerbedrijf_id",
      "code": "100123456-25187"
    },
    {
      "codeType": "leerbedrijf_id",
      "code": "100123456-25602"
    },
    {
      "codeType": "kvk_organisation_id",
      "code": "12345678"
    },
    {
      "codeType": "kvk_establishment_id",
      "code": "000012345678"
    }
  ],
  "consumer": {
    "consumerKey": "consumer-aii",
    "recordState": "active",
    "recognitionContactPersonId": "7c8d9e0f-5555-4b6c-9d7e-8f90a1b2c3d4",
    "secondContactPersonId": "8d9e0f1a-6666-4c7d-8e9f-90a1b2c3d4e5"
  }
}
```

### Where the training company fields come from

| Source field (Leerbedrijf) | In the example |
|---|---|
| LeerbedrijfID | `organisationId` |
| Erkenning | `primaryCode` with `codeType: leerbedrijf_id` |
| Erkenningsnummers SBB | `otherCodes`, one entry per recognition, with `codeType: leerbedrijf_id`. For now these hold only the number; see the open points. |
| KvK-nummer | `otherCodes` with `codeType: kvk_organisation_id`; the establishment number (vestigingsnummer) uses `kvk_establishment_id` |
| Naam | `name` |
| Type | `organisationType: training_company`, added by this profile |
| State | `consumer.recordState` (`active`, `inactive`, `deleted`), in the consumer until [ADR 0008](https://github.com/open-education-api/governance-decisions) is decided |
| Straat, Plaats | `addresses[].street`, `addresses[].city`, with `addressType: visit` |
| Huisnummer, Huisnummer toevoeging | `addresses[].streetNumber`, for example `25A` |
| Huisnummeraanduiding | `addresses[].additional`, for example `tegenover` |
| Land | `addresses[].countryCode`, as `{"iso3166-1-alpha2": "NL"}` |
| Contactpersoon erkenning, Tweede contactpersoon | `consumer.recognitionContactPersonId`, `consumer.secondContactPersonId`, referring to `Person` objects that hold the contact details |

## Person (persoonsgegevens)

A fictional international student applying for a programme: 17 years old at the start of the programme, with two non-EU nationalities, no BSN yet, a residence permit and two legal representatives. Her prior education shows both cases: a Moroccan lycée she left without a diploma (names only), and a Dutch havo diploma (with institution and programme codes). The legal representatives are shown expanded, as full `Person` objects.

```http
GET /persons/4f5a6b7c-9999-4e0f-8a1b-c2d3e4f5a6b7?consumer=consumer-aii
```

```json
{
  "personId": "4f5a6b7c-9999-4e0f-8a1b-c2d3e4f5a6b7",
  "primaryCode": {
    "codeType": "education_number",
    "code": "100234567"
  },
  "givenName": "Yasmine Noor",
  "surname": "Benali",
  "preferredName": "Yas",
  "displayName": "Yasmine Benali",
  "idCheckName": "BENALI Yasmine Noor",
  "activeEnrolment": false,
  "dateOfBirth": "2010-03-18",
  "cityOfBirth": "Casablanca",
  "countryOfBirth": {
    "iso3166-1-alpha2": "MA"
  },
  "nationality": {
    "iso3166-1-alpha2": "MA"
  },
  "dateOfNationality": "2010-03-18",
  "affiliations": [
    "student"
  ],
  "email": "yasmine.benali@example.com",
  "mobileNumber": "+31 612 345 678",
  "gender": "f",
  "address": {
    "addressType": "postal",
    "street": "Kerkstraat",
    "streetNumber": "14B",
    "additional": [
      {
        "language": "nl-NL",
        "value": "2e verdieping"
      }
    ],
    "postCode": "5701 KL",
    "city": "Helmond",
    "countryCode": {
      "iso3166-1-alpha2": "NL"
    }
  },
  "languageOfChoice": [
    "en-GB"
  ],
  "otherCodes": [
    {
      "codeType": "student_number",
      "code": "2027001234"
    }
  ],
  "consumer": {
    "consumerKey": "consumer-aii",
    "confidentialityIndicator": false,
    "nationalities": [
      {
        "nationality": {
          "iso3166-1-alpha2": "MA"
        },
        "validFrom": "2010-03-18",
        "document": {
          "documentNumber": "MA1234567",
          "issuingCountry": {
            "iso3166-1-alpha2": "MA"
          },
          "issueDate": "2024-02-10"
        }
      },
      {
        "nationality": {
          "iso3166-1-alpha2": "CA"
        },
        "validFrom": "2019-11-05",
        "document": {
          "documentNumber": "CA7654321",
          "issuingCountry": {
            "iso3166-1-alpha2": "CA"
          },
          "issueDate": "2023-06-01"
        }
      }
    ],
    "foreignNationalNumber": "1234567890",
    "residencePermits": [
      {
        "residencePermitId": "NL1234567",
        "validFrom": "2025-08-01",
        "validTo": "2030-08-01"
      }
    ],
    "maritalStatus": "unmarried",
    "postCodeCheckPerformed": true,
    "priorEducation": [
      {
        "startDate": "2021-09-01",
        "endDate": "2025-06-30",
        "institution": {
          "name": "Lycée Al Khansaa"
        },
        "programme": {
          "name": "Baccalauréat Sciences Mathématiques"
        },
        "diplomaObtained": false,
        "subjects": [
          {
            "name": "Mathématiques",
            "result": "17 / 20"
          },
          {
            "name": "Physique-Chimie",
            "result": "16 / 20"
          }
        ]
      },
      {
        "startDate": "2025-08-25",
        "endDate": "2027-07-31",
        "institution": {
          "name": "Voorbeeld College Helmond",
          "code": {
            "codeType": "institution_code",
            "code": "99XX"
          }
        },
        "programme": {
          "name": "havo, profiel Natuur en Techniek",
          "code": {
            "codeType": "programme_code",
            "code": "2626"
          }
        },
        "resultDate": "2027-06-11",
        "diplomaObtained": true,
        "finalResult": "Geslaagd, gemiddeld eindcijfer 7,2",
        "subjects": [
          {
            "name": "Nederlands",
            "result": "6,8"
          },
          {
            "name": "Engels",
            "result": "8,1"
          },
          {
            "name": "Wiskunde B",
            "result": "7,4"
          },
          {
            "name": "Natuurkunde",
            "result": "6,9"
          },
          {
            "name": "Informatica",
            "result": "7,8"
          }
        ]
      }
    ],
    "paymentDetails": {
      "paymentMethod": "digital_mandate",
      "payer": "student",
      "accountType": "sepa",
      "accountHolderName": "Y.N. Benali",
      "iban": "NL91ABNA0417164300",
      "mandateStatus": "active",
      "paymentInInstalments": true,
      "paymentSequenceNumber": "SL-2027-000987",
      "paymentReference": "HV-2027-0001234"
    },
    "legalRepresentatives": [
      {
        "relationType": "mother",
        "personId": "9e0f1a2b-8888-4d5e-9f00-a1b2c3d4e5f6",
        "person": {
          "personId": "9e0f1a2b-8888-4d5e-9f00-a1b2c3d4e5f6",
          "primaryCode": {
            "codeType": "identifier",
            "code": "WV-2027-000451"
          },
          "givenName": "Fatima",
          "surname": "Benali",
          "activeEnrolment": false,
          "email": "f.benali@example.com",
          "mobileNumber": "+212 612 345 678",
          "address": {
            "addressType": "postal",
            "street": "Boulevard d'Anfa",
            "streetNumber": "120",
            "postCode": "20040",
            "city": "Casablanca",
            "countryCode": {
              "iso3166-1-alpha2": "MA"
            }
          },
          "languageOfChoice": [
            "fr-FR"
          ]
        }
      },
      {
        "relationType": "father",
        "personId": "0a1b2c3d-8888-4e5f-8a01-b2c3d4e5f607",
        "person": {
          "personId": "0a1b2c3d-8888-4e5f-8a01-b2c3d4e5f607",
          "primaryCode": {
            "codeType": "identifier",
            "code": "WV-2027-000452"
          },
          "givenName": "Karim",
          "surname": "Benali",
          "activeEnrolment": false,
          "email": "k.benali@example.com",
          "mobileNumber": "+1 416 555 0142",
          "address": {
            "addressType": "postal",
            "street": "Queen Street West",
            "streetNumber": "250",
            "postCode": "M5V 1Z7",
            "city": "Toronto",
            "countryCode": {
              "iso3166-1-alpha2": "CA"
            }
          },
          "languageOfChoice": [
            "en-GB"
          ]
        }
      }
    ]
  }
}
```

### Where the person fields come from

| Source field (Persoonsgegevens) | In the example |
|---|---|
| PersoonsgegevensID | `personId` |
| OWN (onderwijsnummer) | `primaryCode` with `codeType: education_number`, added by this profile |
| StudentID | `otherCodes` with `codeType: student_number` |
| BSN | `otherCodes` with `codeType: national_identity_number`. Not in this example: a person has either a BSN or an onderwijsnummer. |
| Type | `affiliations` (`student`, `employee`, `guest`) |
| Voornamen | `givenName`, all given names in one string |
| Voorvoegsel (tussenvoegsel), Geslachtsnaam | `surnamePrefix`, `surname` |
| Roepnaam | `preferredName` |
| E-mailadres, Telefoonnummer vast, Telefoonnummer mobiel | `email`, `telephoneNumber`, `mobileNumber` |
| Straatnaam, Postcode, Woonplaats | `address.street`, `address.postCode`, `address.city`. A person has one `address` in v6, not a list. |
| Huisnummer + huisletter | `address.streetNumber`, for example `14B` |
| Huisnummer toevoeging, huisnummeraanduiding, overige adresinformatie | `address.additional`, a list of language-tagged texts |
| Land, LandCode | `address.countryCode`, as an ISO 3166-1 object. The country name is not exchanged. |
| Geboortedatum, Geboorteplaats | `dateOfBirth`, `cityOfBirth` |
| Geboorteland, GeboortelandCode | `countryOfBirth`, as an ISO 3166-1 object |
| Nationaliteit, Ingangsdatum geldigheid nationaliteit | `nationality` and `dateOfNationality` hold one nationality. All nationalities go in `consumer.nationalities`. |
| Geslachtsaanduiding | `gender`: `m`, `f`, `x`, `o` (other), `u` (unknown) or `n` (not specified) |
| ActiveEnrolment | `activeEnrolment` |
| Indicatie geheim | `consumer.confidentialityIndicator` |
| Voorkeursachternaam, Voorkeursvoorvoegsels | `consumer.preferredSurname`, `consumer.preferredSurnamePrefix` |
| Nationaliteiten, Persoonsnummer nationaliteit, Nationaliteit documentnummer / land van uitgifte / datum van uitgifte | `consumer.nationalities[]`, each with `nationality`, `validFrom`, `validTo`, `personalNumber` and `document` |
| Vreemdelingennummer | `consumer.foreignNationalNumber` |
| VerblijfsvergunningID | `consumer.residencePermits[]`, each with `residencePermitId`, `validFrom` and `validTo` |
| Burgerlijke staat | `consumer.maritalStatus` |
| PostcodeCheck uitgevoerd | `consumer.postCodeCheckPerformed` |
| Datum overlijden | `consumer.dateOfDeath` |
| Vooropleiding: vanaf, totEnMet | `consumer.priorEducation[].startDate`, `consumer.priorEducation[].endDate` (inclusive) |
| Vooropleiding: instelling | `consumer.priorEducation[].institution`, with a `name`, a `code`, or both. Dutch institutions use `codeType: institution_code` (formerly BRIN). |
| Vooropleiding: opleiding | `consumer.priorEducation[].programme`, with a `name`, a `code`, or both. Dutch programmes use `codeType: programme_code` (crebo or croho). |
| Vooropleiding: datumUitslag, diplomaBehaald, eindresultaat | `consumer.priorEducation[].resultDate`, `diplomaObtained` (required), `finalResult` |
| Vooropleiding: vakken | `consumer.priorEducation[].subjects[]`, each with `name` (required) and `result` |
| Betaalwijze, Wie betaalt, Type betaalgegevens | `consumer.paymentDetails.paymentMethod`, `.payer`, `.accountType` |
| Naam rekeninghouder, IBAN | `consumer.paymentDetails.accountHolderName`, `.iban` (SEPA accounts only) |
| DIM-status | `consumer.paymentDetails.mandateStatus` |
| Betaling in termijnen | `consumer.paymentDetails.paymentInInstalments` |
| Betaalvolgnummer, Betaalkenmerk | `consumer.paymentDetails.paymentSequenceNumber`, `.paymentReference` |
| Wettelijke vertegenwoordiger | `consumer.legalRepresentatives[]`, each with `personId` (expanded: `person`, a full `Person` with name and contact details) |
| Type wettelijke vertegenwoordiger | `consumer.legalRepresentatives[].relationType`: `mother`, `father`, `guardian` or `other` |

## Enrolment (inschrijving)

An enrolment is a `ProgrammeOfferingAssociation` between a person and a programme offering, with `role: student`.
This example links the person and the programme offering from the examples above: Yasmine has accepted her place in the numerus fixus selection for the full-time HBO-ICT cohort 2027, and pays the tuition fee for 2027-2028 in 10 instalments by direct debit.

```http
GET /programme-offering-associations/6b7c8d9e-1111-4a2b-8c3d-e4f5a6b7c8d9?consumer=consumer-aii
```

```json
{
  "associationId": "6b7c8d9e-1111-4a2b-8c3d-e4f5a6b7c8d9",
  "role": "student",
  "state": "associated",
  "startDateTime": "2027-09-01T00:00:00+02:00",
  "expectedEndDateTime": "2031-09-01T00:00:00+02:00",
  "programmeOfferingId": "9a8b7c6d-5e4f-4a3b-9c2d-1e0f2a3b4c5d",
  "personId": "4f5a6b7c-9999-4e0f-8a1b-c2d3e4f5a6b7",
  "consumer": {
    "consumerKey": "consumer-aii",
    "enrolmentRequestDateTime": "2027-01-10T14:32:00+01:00",
    "enrolmentSequenceNumber": 1,
    "entryDateTime": "2027-09-01T00:00:00+02:00",
    "entryDateCode": "2027-09",
    "entryPhase": "propaedeutic_phase",
    "continuingStudentEntry": false,
    "studyChoiceCheckParticipation": false,
    "colloquiumDoctum": false,
    "externalCandidate": false,
    "additionalSupportRequested": false,
    "mutationSequenceNumber": 3,
    "partnerInstitutionNotification": false,
    "stateNotification": true,
    "reEnrolmentNotification": true,
    "numerusFixus": {
      "rankingNumber": 87,
      "placeAvailable": true,
      "placeAccepted": true,
      "placeAcceptedDateTime": "2027-04-20T10:05:00+02:00",
      "rankingAttempt": 1,
      "rankingAttemptDateTime": "2027-04-15T09:00:00+02:00"
    },
    "tuitionFeePayments": [
      {
        "organisationId": "1c2d3e4f-4444-4a5b-8c6d-7e8f90a1b2c3",
        "academicSessionId": "2b3c4d5e-6f70-4a81-92b3-c4d5e6f70819",
        "feePaid": false,
        "fees": [
          {
            "costType": "tuition_fee",
            "amount": "2694.00",
            "currency": "EUR"
          },
          {
            "costType": "administration_fee",
            "amount": "50.00",
            "currency": "EUR"
          }
        ],
        "numberOfInstalments": 10,
        "directDebit": {
          "creditorId": "NL00ZZZ123456780000",
          "mandateReference": "HV-2027-0001234"
        }
      }
    ]
  }
}
```

### Mbo enrolment with a training company

For an mbo enrolment with work-based learning, the consumer also holds the learning path, the training company from the example above, and the mbo chain identifier:

```json
{
  "consumer": {
    "consumerKey": "consumer-aii",
    "…": "(other fields as above, without numerusFixus)",
    "learningPath": "bbl",
    "trainingCompanyId": "3e4f5a6b-7777-4c8d-9e0f-a1b2c3d4e5f6",
    "vetChainId": "MBO-2027-000123"
  }
}
```

### Where the enrolment fields come from

| Source field (Inschrijving, FixusStudent) | In the example |
|---|---|
| InschrijvingID | `associationId` |
| — | `role: student`, required in OEAPI v6 |
| PersoonID | `personId` (expanded: `person`) |
| OpleidingID | `programmeOfferingId` (expanded: `programmeOffering`) |
| Periode | the `academicSession` of the programme offering; not on the association itself |
| Startdatum | `startDateTime` |
| Beëindiging datumtijd | `expectedEndDateTime`, and `actualEndDateTime` once the enrolment has ended |
| Inschrijfstatus | `state`: `pending`, `associated`, `cancelled`, `denied`, `queued` or `finished` |
| Leerbedrijf | `consumer.trainingCompanyId`, referring to an `Organisation` with `organisationType: training_company` |
| Vorige inschrijving | `consumer.previousAssociationId` |
| DatumTijd inschrijfverzoek | `consumer.enrolmentRequestDateTime` |
| Inschrijfvolgnummer | `consumer.enrolmentSequenceNumber` |
| Instroomdatum, Instroomdatumcode, Instroomfase | `consumer.entryDateTime`, `consumer.entryDateCode`, `consumer.entryPhase` |
| Hogerejaarsinstroom | `consumer.continuingStudentEntry` |
| Studiekeuzecheck deelname, Studiekeuzecheck deadline | `consumer.studyChoiceCheckParticipation`, `consumer.studyChoiceCheckDeadline` |
| Colloquium doctum, Extraneus | `consumer.colloquiumDoctum`, `consumer.externalCandidate` |
| Leertraject | `consumer.learningPath` |
| Extra ondersteuning | `consumer.additionalSupportRequested`; the assigned support is in `assignedNeeds` of the `Person` |
| MBOketenID | `consumer.vetChainId` |
| Wijzigingsvolgnummer | `consumer.mutationSequenceNumber` |
| Moment beëindiging (maand), Beëindiging vanwege afstuderen, Beëindiging toelichting | `consumer.endMonth` (`YYYY-MM`), `consumer.endedByGraduation`, `consumer.endReason` |
| Partnerinstelling notificatie, Status melding, Herinschrijving notificatie | `consumer.partnerInstitutionNotification`, `consumer.stateNotification`, `consumer.reEnrolmentNotification` |
| Rangnummer plaats, Plaats beschikbaar, Plaats geaccepteerd (+ datumtijd), Rangnummer poging (+ datumtijd) | `consumer.numerusFixus`: `rankingNumber`, `placeAvailable`, `placeAccepted`, `placeAcceptedDateTime`, `rankingAttempt`, `rankingAttemptDateTime` |
| Instelling, Collegejaar (collegegeld) | `consumer.tuitionFeePayments[].organisationId`, `consumer.tuitionFeePayments[].academicSessionId` |
| Heeft betaald | `consumer.tuitionFeePayments[].feePaid` |
| Te betalen bedrag, Administratiekosten | `consumer.tuitionFeePayments[].fees[]`, `Cost` objects with `costType: tuition_fee` and `costType: administration_fee` (added by this profile) |
| Aantal betaaltermijnen | `consumer.tuitionFeePayments[].numberOfInstalments` (1 to 99) |
| IncassantID, Kenmerk | `consumer.tuitionFeePayments[].directDebit.creditorId` and `.mandateReference`, always together |
| Fixus notificatie, Rangnummer notificatie, Controle notificatie, Taaloverstijgend | on the programme offering consumer, not on the enrolment |
| OpleidingAanmeldjaar | left out: the programme offering already identifies the cohort |

## Not in these examples

- **Left out on purpose:** `instructors`, and *Balie* (service desk).
- **Aanvullende identificatie naam** on the programme: not mapped yet. On the offering it maps to `name`.

## Open points

- **`programmeType`** is required in OEAPI v6, but not in the source data. The example uses `programme`.
- **`expand`** on `GET /programmes/{programmeId}` allows `parent`, `children`, `coordinators`, `instructors` and `organisation`, but not `learningOutcomes` or `locations`.
- **Entry phase end date:** `consumer.entryPhase.enrolmentEndDateTime` on the programme overlaps with the `re_enrolment` enrolment period on the offering. The end date is specific to a cohort, so it probably belongs only on the offering.
- **Opengesteld/verborgen** means whether a programme is currently open for enrolment. That is a real-world status, not a record status (ADR 0008), and is comparable to Edu-API `registrationStatus`. OEAPI covers it on the programme offering: `state: active` (available for students to enrol in) together with `enrolmentPeriods`. Decide whether the programme value can be derived from its offerings, or needs its own consumer field, for example `openForEnrolment`.
- **Notification fields** (`fixusNotification`, `positionNotification`, `validationNotification`) are booleans for now. Confirm whether they are flags, dates or texts.
- **Recognitions** (erkenningen) are only numbers in `otherCodes`. If a recognition needs its own qualification, validity period or contact person, it needs its own structure, for example a list in the consumer.
- **Given names:** OEAPI v6 has one `givenName` string, not a list. All given names go in that string, separated by spaces.
- **Legal representatives** are in the AII consumer for now (`consumer.legalRepresentatives`). Proposed improvement for OEAPI: add legal representatives to the `Person` object itself, so they are available outside this profile. Each legal representative is a `Person`, and OEAPI requires every person to have a `primaryCode` and `activeEnrolment`, which don't fit a parent or guardian. The example uses an identifier assigned by the institution and `activeEnrolment: false`.
- **Type of legal representative** (`relationType`) is an extra attribute added by this profile, with the values `mother`, `father`, `guardian` and `other`. Confirm these values against the source data.
- **Training company on the enrolment:** `consumer.trainingCompanyId` links the enrolment to the training company. Whether this is the best place for that link still needs to be worked out.
- **Learning path** (`learningPath`) is free text for now. Decide on its values, for example the mbo learning paths `bol` and `bbl`, or a broader type.
- **Translingual numerus fixus:** an institution may move a student to a comparable offering in another language. For now, `translingual` is a yes/no on the programme offering; check whether the enrolment needs more.
- **Yes/no fields on the enrolment:** `studyChoiceCheckParticipation` and `additionalSupportRequested` are booleans for now. If they need more values, for example "exempt" for the study choice check, they become extensible enumerations.
- **End month** (`endMonth`) is written as `YYYY-MM`, for example `2028-06`. Confirm that this matches the source data.
- **Prior education** is in the AII consumer (`consumer.priorEducation`), because OEAPI v6 has no place for it. Institution and programme names are plain text, not language-tagged, and results are free text (a description or a grade). This could also be a proposed improvement for OEAPI.
- **Tuition fee on the offering:** the programme offering example still uses `costType: total_costs` for the statutory tuition fee. With `tuition_fee` now available, the offering could use that value too.
- **Payment details of the person:** the values of `mandateStatus` (DIM-status) still need to be agreed, for example with Studielink. For an account outside SEPA there is no field for the account number yet. `paymentSequenceNumber` and `paymentReference` identify a payment, so they may belong on the enrolment's `tuitionFeePayments` rather than on the person.
- **Entry phase values** (`propaedeutic_phase`, `post_propaedeutic_phase`) are placeholders until the list of phases is agreed.
