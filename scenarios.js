const BANK = [
  {
    "id": "A01",
    "pack": "A",
    "title": "A sudden change before breakfast",
    "resident": "Meena",
    "domain": "deterioration",
    "tags": [
      "Meena",
      "Deterioration"
    ],
    "scene": "Meena is usually alert and talkative. She is now drowsy and newly confused. Temperature is 38.2°C and respiratory rate 24/min. She answers slowly but is responsive.",
    "prompt": "Which action should happen first?",
    "options": [
      {
        "text": "Repeat the observations in 20 minutes while Meena rests, then contact the RN if the abnormal readings persist. Continue close observation.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Keep Meena safe, notify the RN promptly of the acute change and observations, then continue monitoring as directed. Repeat observations as directed.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Offer breakfast and fluids first, because dehydration or low intake may explain the confusion and raised temperature. Repeat observations as directed.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Contact whānau for her usual behaviour and recent symptoms before deciding whether the change needs clinical escalation. Repeat observations as directed.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "New confusion, drowsiness, fever and faster breathing are a meaningful change from baseline. Safety and prompt escalation should not wait for a trend, food or family history.",
    "runnerUp": "A repeat set of observations can be useful, but it should occur while escalation is underway rather than before the RN is told.",
    "sources": [
      "careguide",
      "delirium"
    ],
    "visual": "",
    "branch": {
      "wrong": "Twenty minutes later Meena is harder to wake and now needs repeated prompting to answer."
    },
    "group": "Clinical observation"
  },
  {
    "id": "A02",
    "pack": "A",
    "title": "Aroha wants care later",
    "resident": "Aroha",
    "domain": "rights",
    "tags": [
      "Aroha",
      "Consent",
      "Cultural safety"
    ],
    "scene": "Aroha asks to have breakfast first and quiet time for karakia before personal care. The unit is busy and morning care is already running late.",
    "prompt": "Which response best protects choice, dignity and continuity?",
    "options": [
      {
        "text": "Explain the delay to Aroha and ask whether she would accept a shortened wash now, with the rest of care completed later. Keep the discussion private.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Acknowledge her choice, agree a realistic later time, support the karakia request, and tell the team the care time has changed. Offer the person a clear choice.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Leave the room and return when workload allows, because respecting refusal means staff should not negotiate another care time. Keep the discussion private. Check understanding before leaving.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask a whānau member to encourage care now, because familiar people may help Aroha feel comfortable with the normal routine. Keep the discussion private.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Aroha can make choices about her care. Agreeing a specific follow-up time respects her preference and prevents the task being forgotten.",
    "runnerUp": "A shortened wash may be a reasonable option only if Aroha actually wants it; the starting point is her informed choice, not service pressure.",
    "sources": [
      "hdc",
      "privacy"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "A03",
    "pack": "A",
    "title": "Hemi is heading for the exit",
    "resident": "Hemi",
    "domain": "dementia",
    "tags": [
      "Hemi",
      "Dementia",
      "Behaviour"
    ],
    "scene": "Hemi repeatedly walks toward the exit saying he is late for work. Each time a staff member tells him he retired years ago, he becomes more distressed.",
    "prompt": "What is the best immediate approach?",
    "options": [
      {
        "text": "Stand between Hemi and the exit, repeat the facts slowly, and ask him to sit until he accepts that he no longer works. Note any trigger you observe.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Reduce confrontation, check for an unmet need or trigger, use calm familiar language, and offer a safe walk or meaningful activity. Record any change from baseline.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Call whānau straight away and ask them to explain that Hemi is safe, because familiar voices are usually more effective. Record any change from baseline.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Give Hemi space and do not respond unless he becomes aggressive, because repeated staff attention can reinforce exit-seeking. Record any change from baseline. Keep your tone calm.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Distress in dementia can communicate routine, fear, pain or another unmet need. A calm, non-confrontational approach reduces escalation and helps identify function.",
    "runnerUp": "Whānau may provide useful background, but staff should first reduce immediate distress and risk rather than outsourcing the response.",
    "sources": [
      "careguide",
      "delirium"
    ],
    "visual": "",
    "branch": null,
    "group": "Dementia & behaviour"
  },
  {
    "id": "A04",
    "pack": "A",
    "title": "Peter wants to skip his transfer aid",
    "resident": "Peter",
    "domain": "moving",
    "tags": [
      "Peter",
      "Moving & handling"
    ],
    "scene": "Peter says his legs feel unusually strong and asks to stand without the prescribed transfer aid. His current plan specifies one staff member plus that aid.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Allow one supervised attempt without the aid and stay close enough to steady Peter if his knees start to buckle. Recheck the environment first.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask a second worker to assist the unplanned stand, because two staff reduce the risk created by removing the aid. Record any change in mobility.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Use the assessed method, encourage Peter to do as much as he safely can, and report the improvement for reassessment. Keep the person safely supported.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Complete the transfer for Peter with minimal participation until a physiotherapist has formally changed his mobility plan.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "The current assessed method remains the safest guide until reviewed. Independence is supported by maximising Peter’s participation within that plan.",
    "runnerUp": "A second worker can add support, but extra staff do not make an unassessed transfer method automatically safe.",
    "sources": [
      "worksafe",
      "careguide"
    ],
    "visual": "",
    "branch": {
      "wrong": "Peter’s knees buckle during the unplanned transfer attempt and staff have to lower him safely."
    },
    "group": "Moving & falls"
  },
  {
    "id": "A05",
    "pack": "A",
    "title": "The blister pack and chart disagree",
    "resident": "June",
    "domain": "medication",
    "tags": [
      "June",
      "Medication"
    ],
    "scene": "You are trained and authorised to assist with June’s medicines. The blister pack label appears to show a different dose from the current medication chart.",
    "prompt": "What is the best next action?",
    "options": [
      {
        "text": "Use the dose on the current chart because it is the legal record, and note the blister-pack discrepancy for review afterwards. Follow the medication record process.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Use the dose on the blister pack because the pharmacy packed it and it is likely to reflect the newest prescription. Document the medication concern.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Pause the medication step and clarify the discrepancy with the authorised nurse or prescriber before any dose is given. Document the medication concern. Observe for any new symptoms.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Ask June what she normally takes and use her answer to decide which source is most likely to be current. Observe for any new symptoms.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "A dose discrepancy means the medicine cannot be safely confirmed. The correct response is to stop and clarify rather than choose a source or guess.",
    "runnerUp": "The chart is important, but a visible discrepancy still needs resolution before administration; assuming one source is right can cause an error.",
    "sources": [
      "careguide",
      "hdc"
    ],
    "visual": "<div class=\"chart\"><table><tr><th>Source</th><th>Medicine</th><th>Dose shown</th><th>Time</th></tr><tr><td>Current chart</td><td>Example medicine</td><td>5 mg</td><td>08:00</td></tr><tr><td>Blister label</td><td>Same medicine</td><td>10 mg</td><td>08:00</td></tr></table></div>",
    "branch": null,
    "group": "Medication & scope"
  },
  {
    "id": "A06",
    "pack": "A",
    "title": "Sam coughs after a sip",
    "resident": "Sam",
    "domain": "nutrition",
    "tags": [
      "Sam",
      "Dysphagia"
    ],
    "scene": "Sam is following his documented swallowing plan. After a sip at morning tea he coughs twice and his voice becomes wet and gurgly.",
    "prompt": "What should happen first?",
    "options": [
      {
        "text": "Stop oral intake, keep Sam positioned safely, follow the swallowing plan, and report the change promptly. Continue close supervision.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Offer one smaller sip while closely observing, because the cough may have been caused by taking the drink too quickly.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Change to a thicker drink immediately, because thicker fluids are usually safer when a wet voice appears after drinking. Record intake afterward.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask Sam whether he feels fine and continue the prescribed drink if he says the cough has settled completely. Follow the current eating plan.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Coughing and a wet voice are swallowing warning signs. Stop and follow the existing plan rather than testing another sip or making an unprescribed texture change.",
    "runnerUp": "A smaller sip may sound cautious, but another trial can increase aspiration risk when warning signs are already present.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": {
      "wrong": "Sam coughs again and his voice becomes wetter after more fluid is offered."
    },
    "group": "Nutrition & swallowing"
  },
  {
    "id": "A07",
    "pack": "A",
    "title": "Three needs at the same time",
    "resident": "Priority",
    "domain": "prioritisation",
    "tags": [
      "Priority",
      "Safety"
    ],
    "scene": "Hemi is trying to stand without his walker. June’s call bell is sounding for a cup of tea. Peter’s daughter is waiting for an update about yesterday’s GP call.",
    "prompt": "Which need should be addressed first?",
    "options": [
      {
        "text": "Go to June’s call bell first because an unseen request could always be more urgent than a situation already visible.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Make Hemi safe first, then acknowledge the call bell and family request and organise the lower-risk needs. Keep the highest-risk resident in view.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Finish the family update first because interrupted conversations can cause information errors and reduce trust. Delegate lower-risk tasks if support is available.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask the family member to watch Hemi for a moment while you answer June’s call bell and locate another care worker. Reassess competing needs once immediate danger is controlled.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "A known immediate falls risk takes priority. Once controlled, the other requests still need timely acknowledgement and follow-up.",
    "runnerUp": "The call bell could be important, but here a concrete high-risk event is already occurring in front of you.",
    "sources": [
      "careguide",
      "hdc"
    ],
    "visual": "",
    "branch": null,
    "group": "Documentation & handover"
  },
  {
    "id": "A08",
    "pack": "A",
    "title": "A used needle scratches your finger",
    "resident": "IPC",
    "domain": "ipc",
    "tags": [
      "IPC",
      "Worker safety"
    ],
    "scene": "While clearing equipment, a used needle causes a small puncture to your finger. There is little bleeding and the injury looks minor.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Wash the area, report the exposure immediately, and follow the workplace pathway for prompt occupational or medical assessment. Avoid unnecessary environmental contamination.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Wash and cover the area, then finish the care round before reporting because the puncture is superficial and not actively bleeding.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask whether the resident has a known blood-borne infection before deciding whether a formal exposure report is necessary. Avoid unnecessary environmental contamination. Keep contaminated items contained.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Clean the area and monitor yourself for symptoms, because formal review is mainly needed for deep punctures or visible blood exposure. Avoid unnecessary environmental contamination.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Needlestick injuries require prompt first aid, reporting and assessment regardless of how minor the puncture looks.",
    "runnerUp": "Knowing the source resident’s history can later inform risk assessment, but it must not delay the worker’s exposure pathway.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": {
      "wrong": "The needlestick exposure is now harder to assess because time has passed since the injury."
    },
    "group": "Infection prevention"
  },
  {
    "id": "A09",
    "pack": "A",
    "title": "Vomiting and diarrhoea on the unit",
    "resident": "IPC",
    "domain": "ipc",
    "tags": [
      "IPC",
      "Outbreak"
    ],
    "scene": "Two residents have vomited since breakfast and a third has developed diarrhoea. No organism has been identified yet.",
    "prompt": "Which response is best?",
    "options": [
      {
        "text": "Separate only the residents who are unwell and keep normal shared activities running until a specific organism is confirmed. Follow the local waste process.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Increase routine cleaning and wait for another case, because three people may still represent unrelated food or medication effects. Follow the local waste process. Avoid unnecessary environmental contamination.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Report the cluster promptly and follow the facility IPC process, including hand hygiene, PPE and contamination controls as directed. Keep contaminated items contained.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Wear gloves for every resident interaction, because universal glove use is the safest temporary control during an uncertain outbreak. Avoid unnecessary environmental contamination.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "A symptom cluster warrants timely reporting and local outbreak/IPC measures; action should not wait for organism confirmation.",
    "runnerUp": "Separating symptomatic residents can be part of control, but it is not enough on its own and should sit within the facility IPC process.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Infection prevention"
  },
  {
    "id": "A10",
    "pack": "A",
    "title": "Meena is reviewed again",
    "resident": "Meena",
    "domain": "deterioration",
    "tags": [
      "Meena",
      "Trend"
    ],
    "scene": "Thirty minutes later Meena remains more confused than baseline. Her respiratory rate is 26/min. The next step depends on what has already happened earlier in the shift.",
    "prompt": "Which principle should guide the next action?",
    "options": [
      {
        "text": "Treat the new readings as a fresh event and wait for a complete set of vital signs before sharing any update with the RN. Keep the person safely at rest.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Continue or escalate the existing clinical response, clearly communicate the trend and any new symptoms, and follow directions given. Record any further change. Keep the person safely at rest.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Contact whānau now for consent to further assessment because Meena’s confusion means she cannot participate in decisions. Keep the person safely at rest.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Focus on lowering her temperature with drinks and lighter clothing before repeating escalation, provided she remains responsive. Keep the person safely at rest.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "A worsening trend should be linked to the existing escalation rather than treated as an isolated number. Communicate what changed and what has already been done.",
    "runnerUp": "A full set of observations may be useful, but collecting more data must not delay communication of a worsening pattern.",
    "sources": [
      "careguide",
      "delirium"
    ],
    "visual": "",
    "branch": null,
    "group": "Clinical observation"
  },
  {
    "id": "A11",
    "pack": "A",
    "title": "Hemi suddenly resists personal care",
    "resident": "Hemi",
    "domain": "dementia",
    "tags": [
      "Hemi",
      "Changed behaviour",
      "Pain"
    ],
    "scene": "Hemi is usually calm during personal care. Today he pushes your hands away, grimaces and guards his lower abdomen.",
    "prompt": "What is the best first action?",
    "options": [
      {
        "text": "Pause non-urgent care, keep Hemi comfortable, observe the new physical signs and promptly report the change. Record any change from baseline.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Ask a second worker to assist so the essential hygiene task can be completed with less prolonged distress. Record any change from baseline. Note any trigger you observe.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Use shorter instructions and continue if Hemi does not clearly say the word “no”, because dementia can affect verbal responses. Record any change from baseline.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Offer a preferred activity first and return to care later, without reporting unless the resistance continues into the next shift. Record any change from baseline.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "A sudden behaviour change plus guarding and grimacing can indicate pain or illness. Stop escalating the interaction and report the new physical signs.",
    "runnerUp": "A preferred activity may reduce distress, but it should not replace reporting an abrupt change that could have a physical cause.",
    "sources": [
      "careguide",
      "delirium"
    ],
    "visual": "",
    "branch": null,
    "group": "Dementia & behaviour"
  },
  {
    "id": "A12",
    "pack": "A",
    "title": "A red tender area on Moana’s sacrum",
    "resident": "Moana",
    "domain": "skin",
    "tags": [
      "Moana",
      "Skin",
      "Pressure injury"
    ],
    "scene": "During personal care you notice persistent redness/discolouration over Moana’s sacrum and she says it is tender. The area does not resolve when pressure is relieved.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Gently massage around the area to improve circulation, then recheck it at the next planned repositioning time. Continue pressure relief.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Apply a protective dressing from the treatment trolley so friction is reduced until the RN can review it later. Record the skin appearance.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Relieve pressure according to the plan, protect the skin from moisture, report promptly and document the location and appearance. Keep the area clean and dry.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Keep Moana in bed for the rest of the shift, because avoiding movement is the most reliable way to prevent further pressure damage. Continue pressure relief.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Persistent redness/discolouration and tenderness may be an early pressure injury. Care staff should relieve pressure, protect skin, report and document rather than independently treat.",
    "runnerUp": "A dressing may sometimes be clinically appropriate, but selecting treatment independently can exceed the HCA role and delay assessment.",
    "sources": [
      "skin",
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Skin & pressure care"
  },
  {
    "id": "A13",
    "pack": "A",
    "title": "June’s daughter asks for details",
    "resident": "June",
    "domain": "rights",
    "tags": [
      "June",
      "Privacy",
      "Whānau"
    ],
    "scene": "June is alert beside you. Her daughter asks what new medicine the GP started and what the GP said about June’s kidney function. You do not know what June has agreed to share.",
    "prompt": "What should you do first?",
    "options": [
      {
        "text": "Check what June wants shared, keep within your role, and direct detailed clinical questions to the appropriate clinician if needed.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Give a brief summary because June’s daughter visits daily and is clearly involved in supporting her care and appointments. Document the agreed plan.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Decline all discussion because health information can never be shared with family unless a written privacy form is on file. Check understanding before leaving.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Answer the medicine question only, because medication names are less sensitive than information about kidney function or diagnoses. Document the agreed plan.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Family involvement does not automatically authorise disclosure. Start with June’s wishes and consent, then stay within your own role.",
    "runnerUp": "A close whānau relationship is relevant context, but it is not a substitute for checking the person’s preferences where they can decide.",
    "sources": [
      "hdc",
      "privacy"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "A14",
    "pack": "A",
    "title": "Moana’s fluid chart is trending down",
    "resident": "Moana",
    "domain": "nutrition",
    "tags": [
      "Moana",
      "Hydration",
      "Chart"
    ],
    "scene": "Fluid chart: 07:00–09:00 = 220 mL; 09:00–11:00 = 90 mL. Moana’s mouth is dry and her urine is darker than usual. She is alert and has no fluid restriction documented.",
    "prompt": "Which response is best?",
    "options": [
      {
        "text": "Encourage appropriate fluids, record intake and observations, and report the change so the wider picture can be assessed. Record intake afterward. Keep the person upright if required.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Set a target of 250 mL every hour for the rest of the shift so the falling intake trend is corrected quickly. Keep the person upright if required.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Offer a full jug at the bedside and reassess at dinner, because alert residents can usually self-correct mild dehydration. Keep the person upright if required.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Wait for hypotension, tachycardia or confusion before escalating, because the current signs are not specific to dehydration. Continue close supervision.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Care staff can encourage intake when safe, document trends and report concerns. They should not diagnose or prescribe an independent fluid regimen.",
    "runnerUp": "A numerical hourly target may sound organised, but fluid plans must fit the person’s clinical needs and authorised care plan.",
    "sources": [
      "careguide"
    ],
    "visual": "<div class=\"chart\"><table><tr><th>Time block</th><th>Oral fluid</th><th>Observation</th></tr><tr><td>07:00–09:00</td><td>220 mL</td><td>Usual behaviour</td></tr><tr><td>09:00–11:00</td><td>90 mL</td><td>Dry mouth</td></tr><tr><td>11:00 now</td><td>—</td><td>Darker urine</td></tr></table></div>",
    "branch": null,
    "group": "Nutrition & swallowing"
  },
  {
    "id": "A15",
    "pack": "A",
    "title": "An unwitnessed fall beside the bed",
    "resident": "Peter",
    "domain": "moving",
    "tags": [
      "Peter",
      "Falls"
    ],
    "scene": "Peter is found sitting on the floor beside his bed after an unwitnessed fall. He is awake, says he is fine and asks you to help him stand. No obvious injury is visible.",
    "prompt": "What is the best first response?",
    "options": [
      {
        "text": "Help Peter stand with a second worker because remaining on the floor increases distress and pressure risk if there is no visible injury. Keep the person safely supported.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask Peter to weight-bear using the bedrail while you support him, because his ability to stand helps identify whether injury is likely. Recheck the environment first.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Keep Peter safe and comfortable where he is, get the appropriate assessment/help under the falls process, and do not automatically lift him. Keep the person safely supported.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Move Peter into a chair first so the RN can assess him comfortably and you can inspect the floor area for what caused the fall. Keep the person safely supported.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "An unwitnessed fall can involve injuries that are not obvious. Follow the post-fall process and avoid an unassessed lift or test transfer.",
    "runnerUp": "Comfort matters, but moving first can worsen an injury and destroy useful information about the event.",
    "sources": [
      "worksafe",
      "careguide"
    ],
    "visual": "",
    "branch": {
      "wrong": "After being moved, the resident reports new hip pain that was not obvious while they were on the floor."
    },
    "group": "Moving & falls"
  },
  {
    "id": "A16",
    "pack": "A",
    "title": "Write the post-fall record",
    "resident": "Peter",
    "domain": "documentation",
    "tags": [
      "Peter",
      "Documentation"
    ],
    "scene": "Peter was found on the floor at 11:45 beside his bed. He said, “I slipped getting my slippers.” You stayed with him, called for RN assessment and did not move him before review.",
    "prompt": "Which progress note is strongest?",
    "options": [
      {
        "text": "Peter had another unsafe episode and probably forgot to use his call bell. RN reviewed and staff will monitor closely. Keep the account objective. Include who was informed.",
        "correct": false,
        "critical": false
      },
      {
        "text": "11:45 Peter found seated on floor beside bed; stated “I slipped getting my slippers.” Stayed with Peter, RN called for assessment; not moved before review.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Peter fell at 11:45. No obvious injury. Incident form completed and family should be contacted once RN has finished the assessment. Update the written record.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Unwitnessed fall at 11:45 due to trying to get slippers independently. Neurological observations and pain monitoring required. Include who was informed.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "The strongest record uses observable facts, the person’s own words, times and actions taken without adding assumptions or diagnoses.",
    "runnerUp": "“No obvious injury” can be useful if actually assessed within role, but the stronger note avoids implying a cause or plan that has not yet been established.",
    "sources": [
      "careguide",
      "hdc"
    ],
    "visual": "",
    "branch": null,
    "group": "Documentation & handover"
  },
  {
    "id": "A17",
    "pack": "A",
    "title": "Lunch and a wet voice again",
    "resident": "Sam",
    "domain": "nutrition",
    "tags": [
      "Sam",
      "Dysphagia",
      "Nutrition"
    ],
    "scene": "At lunch Sam is on his prescribed texture. After several mouthfuls he begins coughing and his voice again sounds wet. He is breathing normally and can speak.",
    "prompt": "What is the best sequence?",
    "options": [
      {
        "text": "Pause intake → keep Sam upright/safe → follow the swallowing plan → report the change → document what happened. Continue close supervision. Record intake afterward.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Offer water → ask Sam to clear his throat → slow the meal → report only if coughing happens again during the meal. Record intake afterward.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Change to a softer meal → thicken the drink → continue with smaller spoonfuls → document the adjustment for the next shift.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Finish the current mouthful → stop food → lie Sam back to rest → call whānau → wait for the RN before further observation. Follow the current eating plan.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "When swallowing warning signs recur, stop oral intake and follow the existing plan. Do not improvise textures or give more fluid as a test.",
    "runnerUp": "Slowing the meal can be appropriate when the person is swallowing safely; it is not enough once aspiration warning signs appear.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Nutrition & swallowing"
  },
  {
    "id": "A18",
    "pack": "A",
    "title": "June refuses a medicine after dizziness",
    "resident": "June",
    "domain": "medication",
    "tags": [
      "June",
      "Medication",
      "Consent"
    ],
    "scene": "June says she does not want her lunchtime medicine because yesterday it made her feel dizzy. She is alert and understands the discussion.",
    "prompt": "What is the best care-staff response?",
    "options": [
      {
        "text": "Respect the refusal, leave the medicine sealed at bedside and ask June to call when she changes her mind. Follow the medication record process.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Listen to the reason, provide information within role, respect the refusal, report promptly and document the event and symptoms. Follow the medication record process.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Explain that prescribed medicine should not be skipped and ask another worker to reinforce why the dose is important. Keep the medicine secure.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Record “refused” and continue the medication round, because an informed refusal means no further care-staff action is required. Observe for any new symptoms.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "June can refuse. The possible adverse effect still needs reporting and documentation so the clinical team can review the medicine safely.",
    "runnerUp": "Simply recording refusal respects choice but misses the important new symptom and need for clinical follow-up.",
    "sources": [
      "careguide",
      "hdc"
    ],
    "visual": "",
    "branch": null,
    "group": "Medication & scope"
  },
  {
    "id": "A19",
    "pack": "A",
    "title": "Mary’s pain breaks through",
    "resident": "Mary",
    "domain": "palliative",
    "tags": [
      "Mary",
      "Palliative care",
      "Pain"
    ],
    "scene": "Mary has been comfortable but is now restless and rates her pain 8/10. You are not authorised to alter or prescribe medication.",
    "prompt": "What should happen first?",
    "options": [
      {
        "text": "Use comfort measures in the plan, stay with Mary and promptly alert the RN or appropriate clinician about the severe new pain. Follow the comfort-focused plan. Update the care record.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Reposition Mary and reassess after 30 minutes because non-drug comfort measures should be tried before requesting extra medication. Support whānau communication.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask whānau whether this looks like Mary’s usual pain behaviour, then decide whether the RN needs to be interrupted immediately. Keep comfort measures going.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Wait until the next scheduled medicine round because changing palliative medicines too frequently can increase sedation and confusion. Follow the comfort-focused plan.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Severe uncontrolled pain needs prompt escalation while comfort measures continue within scope. Care staff should not independently change medication.",
    "runnerUp": "Repositioning may help, but it should not create a delay in escalating severe pain.",
    "sources": [
      "healthnz",
      "hdc"
    ],
    "visual": "",
    "branch": null,
    "group": "Palliative care"
  },
  {
    "id": "A20",
    "pack": "A",
    "title": "Whānau want Mary to eat a full meal",
    "resident": "Mary",
    "domain": "palliative",
    "tags": [
      "Mary",
      "Palliative care",
      "Whānau"
    ],
    "scene": "Mary is increasingly drowsy and taking only small sips. Whānau ask staff to insist on a full meal because “she needs strength”.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Follow the end-of-life plan, offer food or fluid only as wanted and safe, provide mouth care, and explain the comfort-focused approach with the RN. Follow the comfort-focused plan.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Ask whānau to bring favourite foods and keep offering small amounts whenever Mary wakes, even if she turns her head away at first. Update the care record.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Stop all oral offers for the rest of the day because reduced intake means the dying process has reached a stage where feeding is unsafe. Support whānau communication. Follow the comfort-focused plan.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Encourage Mary firmly to take a few spoonfuls, because maintaining nutrition remains important until she loses the ability to swallow. Support whānau communication.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Reduced appetite and thirst are common near end of life. Comfort, preference and swallowing safety guide care; intake should not be forced.",
    "runnerUp": "Favourite foods can be meaningful when Mary wants them, but repeated offers despite turning away can increase distress.",
    "sources": [
      "healthnz",
      "hdc"
    ],
    "visual": "",
    "branch": null,
    "group": "Palliative care"
  },
  {
    "id": "A21",
    "pack": "A",
    "title": "June becomes shaky and sweaty",
    "resident": "June",
    "domain": "diabetes",
    "tags": [
      "June",
      "Diabetes",
      "Deterioration"
    ],
    "scene": "June is suddenly shaky, sweaty and says she feels weak. Your workplace allows trained staff to check capillary blood glucose. Her result is 3.2 mmol/L and she is awake and able to swallow.",
    "prompt": "What is the best first response?",
    "options": [
      {
        "text": "Follow June’s documented hypoglycaemia plan promptly, stay with her, recheck/escalate as directed, and record the episode. Continue observation for change.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Give a full meal immediately because longer-acting carbohydrate is the safest way to prevent the glucose falling again. Continue observation for change. Recheck glucose as directed.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask June to rest for 15 minutes and repeat the glucose before treating, because meters can give unexpectedly low readings.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Call whānau to ask how June usually manages low glucose at home before using the facility’s treatment plan. Keep the person safe from falls.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "A documented hypo plan should be followed promptly when symptoms and a low reading are present and the person can swallow. Delay can allow deterioration.",
    "runnerUp": "A meal may be part of later management, but the immediate treatment sequence should follow the person’s authorised hypoglycaemia plan.",
    "sources": [
      "careguide"
    ],
    "visual": "<div class=\"chart\"><table><tr><th>Time</th><th>Capillary glucose</th><th>Symptoms</th></tr><tr><td>12:30</td><td>6.8 mmol/L</td><td>None recorded</td></tr><tr><td>13:50</td><td>3.2 mmol/L</td><td>Shaky, sweaty, weak</td></tr></table></div>",
    "branch": {
      "wrong": "June becomes more drowsy and is now less able to swallow safely."
    },
    "group": "Clinical observation"
  },
  {
    "id": "A22",
    "pack": "A",
    "title": "Sam refuses mouth care",
    "resident": "Sam",
    "domain": "oralcare",
    "tags": [
      "Sam",
      "Oral care",
      "Consent"
    ],
    "scene": "Sam has dry lips and food residue in his mouth after lunch. When you offer oral care he turns away and closes his mouth. He can communicate yes/no reliably.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Pause and respect the refusal, explore comfort or timing, offer again later if appropriate, and report concerns if oral health or swallowing safety is affected. Keep dentures stored safely.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Complete a quick mouth clean because food residue creates infection risk and Sam may not understand the consequences of refusing. Record the mouth finding. Keep dentures stored safely.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask a colleague to hold the suction toothbrush while you reassure Sam, because two staff can finish the care more gently. Keep dentures stored safely. Maintain comfort and privacy.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Document refusal and do not offer oral care again that day, because repeating the offer could be interpreted as pressure. Record the mouth finding. Keep dentures stored safely.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "A capable person can refuse oral care. Staff can explore reasons, offer alternatives or a later time, and report relevant clinical concerns without forcing the task.",
    "runnerUp": "Avoiding pressure is appropriate, but a later respectful re-offer can still be reasonable if Sam is comfortable with that approach.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Nutrition & swallowing"
  },
  {
    "id": "A23",
    "pack": "A",
    "title": "Aroha needs continence care",
    "resident": "Aroha",
    "domain": "personalcare",
    "tags": [
      "Aroha",
      "Personal care",
      "Dignity"
    ],
    "scene": "Aroha has had an episode of urinary incontinence and asks for help. The door is open and another resident’s visitor is walking past the room.",
    "prompt": "What should happen first?",
    "options": [
      {
        "text": "Close the door or screen, explain what you will do, obtain agreement and provide continence care while promoting Aroha’s participation.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Gather all supplies first and leave Aroha seated as she is, because minimising interruptions will protect dignity once care begins. Encourage safe participation.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask the visitor to wait outside the corridor, then bring a second worker so continence care can be completed more quickly. Explain each step clearly. Preserve privacy throughout.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Move Aroha to the bathroom immediately before closing the door, because prompt cleaning is the highest priority after incontinence. Offer the person choices.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Privacy and informed participation should be established before exposing or moving the person for intimate care, unless immediate safety dictates otherwise.",
    "runnerUp": "Gathering supplies first is practical, but the open doorway creates an immediate privacy issue that should be corrected straight away.",
    "sources": [
      "hdc",
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "A24",
    "pack": "A",
    "title": "Soiled linen after personal care",
    "resident": "IPC",
    "domain": "ipc",
    "tags": [
      "IPC",
      "Linen"
    ],
    "scene": "A bed sheet is visibly soiled with urine. You are wearing gloves and an apron. The linen bag is just outside the room.",
    "prompt": "Which handling sequence is best?",
    "options": [
      {
        "text": "Roll the linen inward without shaking it, place it directly in the designated bag, remove PPE safely and perform hand hygiene.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Carry the sheet at arm’s length to the bag, then shake it once over the bag so loose debris does not stay inside the room. Avoid unnecessary environmental contamination.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Place the linen on the bathroom floor while you remake the bed, then bag all used linen together once the room is tidy. Keep contaminated items contained. Follow the local waste process.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Rinse the visibly soiled section in the hand basin first, then place the damp sheet in the linen bag to reduce contamination. Keep contaminated items contained.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Soiled linen should be contained with minimal handling and no shaking, then PPE removed appropriately and hand hygiene performed.",
    "runnerUp": "Carrying it away promptly is sensible, but shaking disperses contamination and is specifically avoided.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Infection prevention"
  },
  {
    "id": "A25",
    "pack": "A",
    "title": "Sam keeps nodding but has not understood",
    "resident": "Sam",
    "domain": "rights",
    "tags": [
      "Sam",
      "Communication",
      "Interpreter"
    ],
    "scene": "You are explaining a new personal-care routine. Sam smiles and nods, but his answers show he does not understand what will happen.",
    "prompt": "What is the best next step?",
    "options": [
      {
        "text": "Use an appropriate communication method or competent interpreter where practicable, check understanding and obtain informed agreement before proceeding. Document the agreed plan. Keep the discussion private.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Ask Sam’s daughter to translate because she knows his communication style and can explain the routine in familiar language. Offer the person a clear choice. Keep the discussion private.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Repeat the explanation more loudly and slowly, then proceed if Sam continues to nod and does not actively resist the care. Check understanding before leaving.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Postpone the care until the RN is free, because only registered clinicians can decide whether communication is sufficient for consent. Offer the person a clear choice.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Effective communication must enable understanding. A competent interpreter or appropriate communication aid may be needed before meaningful consent.",
    "runnerUp": "Family may provide support, but they should not automatically replace a competent interpreter for consent or sensitive information.",
    "sources": [
      "hdc",
      "privacy"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "A26",
    "pack": "A",
    "title": "A positive urine dipstick",
    "resident": "Meena",
    "domain": "urinary",
    "tags": [
      "Meena",
      "Urinalysis"
    ],
    "scene": "Meena reports urinary frequency and remains more confused than usual. A dipstick completed under the workplace process shows leukocytes and nitrites.",
    "prompt": "What is the best care-worker interpretation and action?",
    "options": [
      {
        "text": "Tell Meena she likely has a UTI, record the result and reassure her that antibiotics can usually resolve the confusion quickly. Note any further symptoms.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Record the symptoms and result, report promptly for clinical assessment, and avoid diagnosing because the dipstick is only one part of assessment. Follow the urinary care plan.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Repeat the test after encouraging extra water, because concentrated urine can produce misleading infection markers on a first dipstick. Continue comfort measures.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Wait for fever or dysuria before reporting, because dipstick abnormalities are common in older people and may not indicate illness. Note any further symptoms.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Urinalysis can support assessment but does not independently confirm the cause. Care staff observe, test if authorised, document and report rather than diagnose.",
    "runnerUp": "Repeat testing might later be requested, but it should not delay reporting a symptomatic change from baseline.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Clinical observation"
  },
  {
    "id": "A27",
    "pack": "A",
    "title": "Peter is breathless and SpO₂ is 90%",
    "resident": "Peter",
    "domain": "respiratory",
    "tags": [
      "Peter",
      "Vital signs",
      "Deterioration"
    ],
    "scene": "Peter’s usual SpO₂ is 95–96%. After minimal movement he is visibly breathless and the reading is 90% on a correctly positioned probe.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Sit Peter comfortably and coach slow breathing for ten minutes, then repeat the reading before contacting the RN if it remains below baseline. Continue close observation.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Keep Peter safe, promptly escalate the breathlessness and low reading, and repeat observations or take emergency action as directed by severity and policy. Record breathing changes.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Document 90% as a likely COPD-related reading and compare it with the next routine observation before deciding whether this is deterioration. Keep the person upright if tolerated.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Remove the probe and rely mainly on appearance, because pulse oximeters are too variable after activity to justify immediate escalation. Repeat observations as directed.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Breathlessness plus a significant drop from baseline requires prompt escalation. A recheck may happen, but it should not delay communication.",
    "runnerUp": "Rest and repeat observations are sensible supportive actions, but they should occur while the acute change is being escalated.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": {
      "wrong": "Peter’s breathing rate rises further and he can no longer speak a full sentence comfortably."
    },
    "group": "Clinical observation"
  },
  {
    "id": "A28",
    "pack": "A",
    "title": "Hospital transfer after Peter’s fall",
    "resident": "Peter",
    "domain": "documentation",
    "tags": [
      "Peter",
      "Handover",
      "Anticoagulant"
    ],
    "scene": "Peter later requires hospital assessment after a fall. He takes an anticoagulant and cannot remember all his medicines accurately when stressed.",
    "prompt": "Which transfer handover is strongest?",
    "options": [
      {
        "text": "Send the current medication pack and give a verbal description of the fall; hospital staff can obtain the rest of his history electronically. Keep the account objective.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Send the latest observation chart and emergency contact details, then ask the RN to forward medication information after Peter arrives. Record the time of the event.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Provide relevant transfer documentation, current medicines and allergies, baseline, fall details, observations and key risks according to the facility process. Update the written record.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Give the ambulance crew a concise verbal handover only, because too much paperwork can delay transfer when head injury is possible. Keep the account objective. Include who was informed.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Continuity of information is especially important after a fall in a person taking an anticoagulant. Medication and risk information can materially change hospital assessment.",
    "runnerUp": "A concise verbal handover is useful, but it should not replace the relevant written/structured information required by the transfer process.",
    "sources": [
      "careguide",
      "hdc"
    ],
    "visual": "",
    "branch": null,
    "group": "Documentation & handover"
  },
  {
    "id": "A29",
    "pack": "A",
    "title": "Whānau gather around Mary",
    "resident": "Mary",
    "domain": "rights",
    "tags": [
      "Mary",
      "End of life",
      "Cultural safety"
    ],
    "scene": "Mary is nearing death. Whānau ask for more family to be present and want quiet time for karakia and waiata at the bedside.",
    "prompt": "What is the best care-staff approach?",
    "options": [
      {
        "text": "Apply the usual visitor number consistently, because equal rules are the fairest way to protect other residents and staff workload. Offer the person a clear choice.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Agree to every request immediately, because cultural and spiritual practices should override routine facility restrictions at end of life. Document the agreed plan. Keep the discussion private.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Check Mary’s known wishes and plan, coordinate with the team, and support the whānau practice as far as safety, privacy and her preferences allow. Document the agreed plan.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Ask one whānau member to represent everyone, because a single spokesperson prevents mixed messages and keeps end-of-life care organised. Document the agreed plan.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Cultural safety means asking, listening and accommodating meaningful practices where possible while centring the person’s wishes, safety and other residents’ rights.",
    "runnerUp": "Being fully accommodating sounds supportive, but person-centred cultural care is not a blanket rule that overrides all other considerations.",
    "sources": [
      "hdc",
      "privacy"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "A30",
    "pack": "A",
    "title": "Final priority board: four residents change at once",
    "resident": "Integrated",
    "domain": "prioritisation",
    "tags": [
      "Integrated",
      "Prioritisation"
    ],
    "scene": "Meena is more drowsy than earlier; Sam coughs with a wet voice while drinking; Hemi is walking toward the exit but is calm; Mary’s whānau ask when the RN can discuss tomorrow’s plan.",
    "prompt": "Which order best reflects immediate care priorities?",
    "options": [
      {
        "text": "Sam swallowing risk → Meena deterioration → Hemi exit risk → Mary’s whānau request, while calling for help so urgent needs are shared. Acknowledge the other requests once the first risk is controlled. Keep the highest-risk resident in view.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Meena deterioration → Mary’s whānau request → Sam swallowing risk → Hemi exit risk, because clinical updates should precede behavioural issues. Acknowledge the other requests once the first risk is controlled.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Hemi exit risk → Sam swallowing risk → Meena deterioration → Mary’s whānau request, because preventing a fall or absconding is the first visible risk.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Mary’s whānau request → Meena deterioration → Sam swallowing risk → Hemi exit risk, because end-of-life communication should never be delayed. Acknowledge the other requests once the first risk is controlled.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Stop the active swallowing hazard first, then address the acute deterioration. Hemi is calm and can be kept under observation while urgent clinical risks are shared with colleagues. The whānau request is important but not time-critical.",
    "runnerUp": "Meena’s deterioration is highly urgent and nearly tied for first, but Sam is actively swallowing with aspiration warning signs at this exact moment.",
    "sources": [
      "careguide",
      "hdc"
    ],
    "visual": "",
    "branch": null,
    "group": "Documentation & handover"
  },
  {
    "id": "B01",
    "pack": "B",
    "title": "Confusion that changes through the day",
    "resident": "Meena",
    "domain": "deterioration",
    "tags": [
      "Meena",
      "Delirium vs dementia"
    ],
    "scene": "Meena has dementia in her history, but today her attention keeps drifting. She is sleepy at breakfast, more alert at lunch, then suddenly disoriented again. This pattern started yesterday.",
    "prompt": "What is the best care-staff response?",
    "options": [
      {
        "text": "Document the fluctuating pattern and promptly report the acute change for assessment rather than assuming it is her usual dementia. Keep the person safely at rest.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Use familiar dementia routines for the rest of the shift and report only if the confusion is still present tomorrow. Repeat observations as directed.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask whānau whether this is normal for Meena, then decide whether a clinical review is needed. Record any further change. Keep the person safely at rest.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Reduce stimulation and let Meena sleep because fluctuating alertness commonly occurs as dementia progresses. Repeat observations as directed.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "An acute, fluctuating change in attention or awareness can indicate delirium. In aged care, sudden confusion should trigger prompt assessment rather than being attributed automatically to dementia.",
    "runnerUp": "Checking with whānau can provide useful baseline information, but it should not delay clinical escalation of a sudden fluctuating change.",
    "sources": [
      "delirium",
      "careguide"
    ],
    "visual": "",
    "branch": {
      "wrong": "Twenty minutes later Meena is harder to keep awake and now needs repeated prompting to answer."
    },
    "group": "Clinical observation"
  },
  {
    "id": "B02",
    "pack": "B",
    "title": "A resident stops joining activities",
    "resident": "Mereana",
    "domain": "rights",
    "tags": [
      "Mereana",
      "Low mood and depression"
    ],
    "scene": "Mereana has recently lost her sister. For two weeks she has stayed in her room, eaten less, and says, “Nothing feels worth the effort anymore.” She denies pain and is not acutely confused.",
    "prompt": "What is the best response within a care worker’s role?",
    "options": [
      {
        "text": "Encourage one preferred activity, record the change in mood and intake, and report the sustained change for appropriate assessment. Offer the person a clear choice.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Give Mereana more privacy for another week because grief is expected and reporting it too early may feel intrusive. Keep the discussion private.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Tell her that staying isolated can worsen depression and insist she attends at least one group activity each day. Check understanding before leaving. Document the agreed plan.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask whānau to take over support for her mood because emotional wellbeing sits outside day-to-day care work. Offer the person a clear choice.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Persistent withdrawal, low motivation and reduced intake are meaningful changes. Care staff can support preferred activity and connection, observe objectively, and report for assessment rather than diagnose.",
    "runnerUp": "Allowing privacy can be respectful, but a sustained functional and mood change still needs communication to the clinical team.",
    "sources": [
      "careguide",
      "hdc"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "B03",
    "pack": "B",
    "title": "Two residents ask for privacy together",
    "resident": "June",
    "domain": "rights",
    "tags": [
      "June",
      "Sexuality and intimacy"
    ],
    "scene": "June and another competent resident say they are in a relationship and ask staff not to interrupt while they spend private time together in June’s room.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Respect their privacy and choices while following the service’s usual safety, consent and privacy processes for both residents.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Refuse because intimate relationships between residents create safeguarding risks that care staff should prevent. Document the agreed plan.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask both families for permission before allowing private time because family involvement protects vulnerable older adults. Offer the person a clear choice.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Allow the visit only with the door partly open so staff can confirm both residents remain safe and comfortable. Check understanding before leaving.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Adults in care retain rights to dignity, privacy, relationships and informed choice. Staff should support these rights while remaining alert to consent, capacity and any specific safety concerns.",
    "runnerUp": "Safety matters, but routine surveillance or family permission is not automatically required when competent adults make their own choices.",
    "sources": [
      "hdc",
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "B04",
    "pack": "B",
    "title": "No bowel motion for four days",
    "resident": "Elsie",
    "domain": "bowel",
    "tags": [
      "Elsie",
      "Bowels and constipation"
    ],
    "scene": "Elsie usually opens her bowels every one to two days. She has had no bowel motion for four days and now reports bloating and reduced appetite. She takes regular opioid pain medicine.",
    "prompt": "What is the best next action?",
    "options": [
      {
        "text": "Report the changed bowel pattern and symptoms promptly, check the care plan, and continue prescribed bowel-care measures within your role.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Encourage a large high-fibre meal and extra fluids immediately because constipation is most often caused by low fibre. Record bowel-pattern changes.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Wait until day five because bowel frequency varies widely and opioid-related constipation is expected. Record bowel-pattern changes. Continue the prescribed bowel plan.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Give an over-the-counter laxative from the medication room if Elsie says she has used the same product before. Record bowel-pattern changes.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Four days without a bowel motion plus bloating and reduced appetite is a meaningful change, especially with opioid use. Care staff should report and follow the prescribed bowel plan rather than add treatment independently.",
    "runnerUp": "Food and fluids can help some people, but they must fit the person’s care plan and do not replace escalation of a significant change.",
    "sources": [
      "careguide"
    ],
    "visual": "<div class=\"chart\"><table><tr><th>Day</th><th>Bowel motion</th><th>Other notes</th></tr>\n<tr><td>Mon</td><td>Yes</td><td>Usual</td></tr><tr><td>Tue</td><td>No</td><td>Eating normally</td></tr>\n<tr><td>Wed</td><td>No</td><td>Reduced appetite</td></tr><tr><td>Thu</td><td>No</td><td>Bloating</td></tr><tr><td>Fri</td><td>No</td><td>Discomfort</td></tr></table></div>",
    "branch": null,
    "group": "Clinical observation"
  },
  {
    "id": "B05",
    "pack": "B",
    "title": "Pressure in the chest during a walk",
    "resident": "Wiremu",
    "domain": "cardiac",
    "tags": [
      "Wiremu",
      "Cardiac symptoms"
    ],
    "scene": "Wiremu stops during a short walk and says he has a new heavy pressure across the centre of his chest. He looks pale and says the discomfort is not easing with rest.",
    "prompt": "What should happen first?",
    "options": [
      {
        "text": "Stop the activity, keep Wiremu safe and at rest, call for urgent clinical help and follow the facility’s emergency process. Continue close observation.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Sit Wiremu down, take a full set of observations, and only call the RN once all readings have been completed. Repeat observations as directed.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Offer water and reassurance while asking whether he has had indigestion before, because chest discomfort can have several causes. Repeat observations as directed.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Return him to his room in the wheelchair so the episode can be assessed privately away from other residents. Keep the person at rest. Record any further symptoms. Continue close observation.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "New persistent central chest pressure with pallor is potentially serious. Immediate safety and urgent escalation come before completing non-essential observations or relocating the person.",
    "runnerUp": "Observations are useful, but collecting them must not delay urgent escalation when symptoms suggest a time-critical problem.",
    "sources": [
      "careguide",
      "hdc"
    ],
    "visual": "",
    "branch": {
      "wrong": "Wiremu becomes clammy and says the pressure is stronger while you are still deciding what to do."
    },
    "group": "Clinical observation"
  },
  {
    "id": "B06",
    "pack": "B",
    "title": "Ravi nearly collapses after standing",
    "resident": "Ravi",
    "domain": "deterioration",
    "tags": [
      "Ravi",
      "Syncope and collapse"
    ],
    "scene": "Ravi stands from his chair, becomes very pale and says the room is spinning. His knees soften but you support him back into the chair before he falls.",
    "prompt": "What is the best first response?",
    "options": [
      {
        "text": "Keep Ravi safely seated or lying as appropriate, call for help, observe him and report the near-collapse promptly before attempting another transfer. Keep the person safely at rest.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Let him rest for five minutes, then try standing again slowly because postural dizziness often settles after a brief pause. Continue close observation.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Give Ravi a sweet drink in case the dizziness is caused by low blood glucose, then reassess his balance. Keep the person safely at rest. Repeat observations as directed. Record any further change.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Walk Ravi back to bed with two staff so he can recover somewhere more comfortable and private. Record any further change. Keep the person safely at rest.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "A near-collapse is a change that needs assessment. Repeating the transfer or assuming a cause can increase falls risk; keep the person safe and escalate.",
    "runnerUp": "Allowing rest is sensible, but a second stand should not be used as a test before the episode has been reported and assessed.",
    "sources": [
      "careguide",
      "worksafe"
    ],
    "visual": "",
    "branch": null,
    "group": "Clinical observation"
  },
  {
    "id": "B07",
    "pack": "B",
    "title": "COPD but breathing is different today",
    "resident": "Peter",
    "domain": "respiratory",
    "tags": [
      "Peter",
      "Respiratory care"
    ],
    "scene": "Peter has COPD. His usual respiratory rate is 18–20. Today it is 28, he is using shoulder muscles to breathe and can only speak in short phrases. SpO₂ is 94%, close to his usual range.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Escalate the increased work of breathing promptly even though the oxygen saturation is close to Peter’s usual value. Keep the person upright if tolerated.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Repeat the oxygen saturation in 15 minutes because the near-normal reading makes immediate escalation less urgent. Continue close observation.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Encourage Peter to walk slowly back to his room so you can see whether the breathlessness settles with movement. Keep the person upright if tolerated.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask him to use his usual inhaler without telling the RN because the symptoms are consistent with his known COPD. Repeat observations as directed.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Breathing effort, respiratory rate and ability to speak matter alongside SpO₂. A near-baseline saturation does not cancel visible respiratory distress.",
    "runnerUp": "Repeating SpO₂ can be useful, but it should not delay escalation of increased work of breathing.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Clinical observation"
  },
  {
    "id": "B08",
    "pack": "B",
    "title": "Dentures are rubbing a sore spot",
    "resident": "Elsie",
    "domain": "oralcare",
    "tags": [
      "Elsie",
      "Oral health and mouth care"
    ],
    "scene": "During mouth care Elsie removes her dentures and you notice a red ulcerated area on the gum underneath. She says the dentures have been hurting for two days.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Leave the dentures out if comfortable, provide mouth care within the plan, report the sore area and document what you observed. Maintain comfort and privacy.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Clean the dentures thoroughly and put them back in so the gum is protected from food and further irritation. Keep dentures stored safely. Record the mouth finding.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Apply a topical oral gel from the bathroom cupboard because reducing pain will help Elsie continue wearing the dentures. Record the mouth finding.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask Elsie to avoid eating solid food until the gum has healed, then mention the issue at the next routine review. Keep dentures stored safely.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "A painful ulcerated area under dentures needs observation, comfort measures within scope and timely reporting. Care staff should not independently select treatment or dietary restrictions.",
    "runnerUp": "Cleaning dentures is good care, but replacing painful dentures over an ulcerated area can worsen irritation.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Nutrition & swallowing"
  },
  {
    "id": "B09",
    "pack": "B",
    "title": "Pain without the word pain",
    "resident": "Hemi",
    "domain": "dementia",
    "tags": [
      "Hemi",
      "Pain and dementia"
    ],
    "scene": "Hemi, who has dementia, cannot clearly rate pain. He repeatedly grimaces, guards his right hip and refuses to stand after being comfortable earlier in the day.",
    "prompt": "What is the best interpretation and response?",
    "options": [
      {
        "text": "Treat the new non-verbal signs as possible pain or injury, keep him safe and report the change promptly for assessment.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Assume the refusal is behavioural because Hemi cannot describe pain reliably and use distraction before escalating. Keep your tone calm.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask whānau whether Hemi normally grimaces when anxious, then wait for their reply before changing the care plan. Keep your tone calm.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Encourage one supported stand because weight-bearing is the quickest way to distinguish pain from fear of movement. Reduce unnecessary stimulation.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Pain may be expressed through facial expression, guarding, movement change or refusal. A new cluster of signs needs safety and assessment rather than a behavioural label.",
    "runnerUp": "Distraction can support comfort, but it should not replace assessment of new physical signs.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Dementia & behaviour"
  },
  {
    "id": "B10",
    "pack": "B",
    "title": "Little urine and lower abdominal discomfort",
    "resident": "Moana",
    "domain": "urinary",
    "tags": [
      "Moana",
      "Urinary care"
    ],
    "scene": "Moana has passed only a small amount of urine since early morning. She now says her lower abdomen feels uncomfortable and she repeatedly tries to toilet without success.",
    "prompt": "What is the best next action?",
    "options": [
      {
        "text": "Report the reduced urine output and discomfort promptly, continue observation and follow the urinary care plan or clinical directions. Follow the urinary care plan.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Encourage two large glasses of water immediately because low urine output usually reflects dehydration. Continue comfort measures. Note any further symptoms.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Wait for the next toileting round because frequent attempts can occur with anxiety and may settle when she relaxes. Note any further symptoms.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Perform a urine dipstick first so the RN receives evidence about whether infection is causing the symptoms. Note any further symptoms. Follow the urinary care plan. Continue comfort measures.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Reduced urine output with discomfort and repeated unsuccessful toileting may signal a urinary problem that needs timely assessment. The cause should not be assumed.",
    "runnerUp": "A dipstick may sometimes be part of assessment, but it does not take priority over reporting a meaningful change in output and symptoms.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Clinical observation"
  },
  {
    "id": "B11",
    "pack": "B",
    "title": "Perineal care after incontinence",
    "resident": "Aroha",
    "domain": "personalcare",
    "tags": [
      "Aroha",
      "Perineal care"
    ],
    "scene": "Aroha needs assistance after an episode of urinary incontinence. She can wash some areas herself but needs help with perineal care.",
    "prompt": "Which approach best combines infection prevention, dignity and independence?",
    "options": [
      {
        "text": "Provide privacy, encourage Aroha to do what she can, use appropriate hygiene and cleanse from front toward back where relevant. Explain each step clearly.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Complete all perineal care yourself so contamination is controlled consistently and the task is finished quickly. Offer the person choices.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask another worker to remain in the room throughout because two staff provide better safeguarding during intimate care. Explain each step clearly. Encourage safe participation.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Use strong antiseptic wipes routinely because standard soap and water may not remove enough microorganisms after incontinence. Offer the person choices.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Intimate care should preserve dignity and participation while using appropriate hygiene. Front-to-back cleansing helps reduce contamination risk where relevant.",
    "runnerUp": "Staff assistance may be needed, but taking over tasks the person can safely do reduces independence without adding benefit.",
    "sources": [
      "careguide",
      "hdc"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "B12",
    "pack": "B",
    "title": "Dressing after a stroke",
    "resident": "Aroha",
    "domain": "personalcare",
    "tags": [
      "Aroha",
      "Dressing assistance"
    ],
    "scene": "Aroha has right-sided weakness after a stroke. She wants to dress herself but needs help getting her blouse on.",
    "prompt": "Which technique best supports her ability and comfort?",
    "options": [
      {
        "text": "Encourage her participation and place the affected arm into the garment first, then assist with the stronger side as needed. Encourage safe participation.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Put the stronger arm into the sleeve first because it gives Aroha more control while you guide the weaker arm second. Encourage safe participation.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Dress both arms for her because handling a weak limb independently risks shoulder injury and fatigue. Explain each step clearly. Preserve privacy throughout.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask Aroha to pull the blouse over her head first, then thread whichever arm is easiest while seated. Preserve privacy throughout.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "With one-sided weakness, dressing the affected side first generally reduces pulling and makes the task easier while still encouraging participation.",
    "runnerUp": "Starting with the stronger side can seem easier, but it can make placing the affected limb more difficult afterward.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "B13",
    "pack": "B",
    "title": "Wrinkled sheets under a frail resident",
    "resident": "Moana",
    "domain": "skin",
    "tags": [
      "Moana",
      "Bed making and pressure care"
    ],
    "scene": "While making Moana’s occupied bed you notice damp linen and several deep wrinkles beneath her sacrum. She is at high risk of pressure injury.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Keep Moana safe, replace the damp linen and smooth the bed surface while using the assessed moving method and skin plan. Avoid friction on the affected area.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Place a dry drawsheet over the damp linen so Moana is not exposed while you wait for the next scheduled bed change. Continue pressure relief.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Apply extra barrier cream before remaking the bed because skin protection is more important than minor wrinkles. Continue pressure relief.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask Moana to remain on one side until the next care round so pressure is kept off the sacrum without disturbing the bedding. Avoid friction on the affected area.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Clean, dry, smooth bedding reduces moisture, friction and pressure risk. Bed care should use the person’s assessed handling method and protect skin integrity.",
    "runnerUp": "A barrier product can be useful when prescribed or directed, but it does not replace removing damp, wrinkled linen.",
    "sources": [
      "skin",
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Skin & pressure care"
  },
  {
    "id": "B14",
    "pack": "B",
    "title": "Sam refuses mouth care again",
    "resident": "Sam",
    "domain": "oralcare",
    "tags": [
      "Sam",
      "Refusal and mouth care"
    ],
    "scene": "Sam says no to evening mouth care for the second night. His mouth looks dry and he has food residue around his teeth, but he is alert and understands you.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Respect the refusal, explore the reason, offer an acceptable alternative or later time, and record/report the repeated difficulty as appropriate. Keep dentures stored safely.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Explain that mouth care is essential and continue because leaving food residue creates an avoidable infection risk. Keep dentures stored safely. Maintain comfort and privacy.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask a family member to persuade Sam because repeated refusal suggests he does not understand the consequences well enough. Offer mouth care again later.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Skip mouth care without further discussion because competent adults can refuse and no documentation is needed. Record the mouth finding. Keep dentures stored safely.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Sam can refuse care. Person-centred care means exploring why, offering alternatives and communicating repeated issues that may affect health.",
    "runnerUp": "Health risks are real, but they do not justify forcing routine care on a competent person.",
    "sources": [
      "hdc",
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Nutrition & swallowing"
  },
  {
    "id": "B15",
    "pack": "B",
    "title": "Hemi cannot hear your instructions",
    "resident": "Hemi",
    "domain": "rights",
    "tags": [
      "Hemi",
      "Hearing and communication"
    ],
    "scene": "Hemi’s left hearing aid is in place, but the dining room is noisy and he keeps misunderstanding your instructions about using his walker.",
    "prompt": "What should you change first?",
    "options": [
      {
        "text": "Move to a quieter position, face Hemi, speak clearly at a normal pace and check what he understood. Document the agreed plan.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Speak louder from close beside his hearing aid because volume is the main barrier when someone has hearing loss. Check understanding before leaving.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask another resident who knows Hemi well to repeat the instructions in simpler language. Check understanding before leaving.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Use written instructions only because visual information is more reliable than speech for people with hearing impairment.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Reducing background noise, facing the person and checking understanding supports effective communication without assuming louder speech is better.",
    "runnerUp": "Louder speech can distort sound and does not address background noise or comprehension.",
    "sources": [
      "hdc",
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "B16",
    "pack": "B",
    "title": "A new obstacle for a resident with low vision",
    "resident": "Mereana",
    "domain": "personalcare",
    "tags": [
      "Mereana",
      "Vision and environment"
    ],
    "scene": "Mereana has significant visual impairment and usually walks independently along a familiar route to the bathroom. A cleaning trolley is now partly blocking that route.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Remove or safely relocate the obstacle and tell Mereana about any unavoidable environmental change before she walks through the area. Encourage safe participation.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Guide Mereana around the trolley each time because changing the environment could disrupt cleaning workflow for other staff. Offer the person choices.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask Mereana to wait in her room until cleaning is finished because this removes the immediate falls risk completely. Preserve privacy throughout.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Move the trolley slightly closer to the wall and rely on Mereana’s cane to identify the remaining obstruction. Encourage safe participation. Offer the person choices.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Consistent, uncluttered environments support independence and reduce falls risk for people with visual impairment. Remove hazards where possible and communicate changes.",
    "runnerUp": "Guiding can be appropriate, but removing the avoidable hazard preserves greater independence.",
    "sources": [
      "careguide",
      "hdc"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "B17",
    "pack": "B",
    "title": "An old medicine patch is still in place",
    "resident": "June",
    "domain": "medication",
    "tags": [
      "June",
      "Medication patch"
    ],
    "scene": "Before assisting with a scheduled transdermal patch, you notice another patch already on June’s upper back. You cannot confirm from the record whether it was meant to be removed.",
    "prompt": "What is the best next action?",
    "options": [
      {
        "text": "Pause the medication step, do not add another patch, and clarify the existing patch and documentation with the authorised nurse. Observe for any new symptoms.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Remove the old patch and apply the new one because scheduled transdermal medicines normally require replacement. Follow the medication record process.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Apply the new patch to a different site and document that the previous patch was found still attached. Document the medication concern.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask June whether the old patch was placed today and proceed according to her recollection if she seems confident. Observe for any new symptoms.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "An uncertain existing patch creates a potential duplicate-dose problem. Stop and clarify rather than removing or adding medication based on assumption.",
    "runnerUp": "Removing the old patch may ultimately be correct, but it should not be done until the medication record and instructions are confirmed.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Medication & scope"
  },
  {
    "id": "B18",
    "pack": "B",
    "title": "The cream label and care plan differ",
    "resident": "Moana",
    "domain": "medication",
    "tags": [
      "Moana",
      "Topical medication"
    ],
    "scene": "Moana has two prescribed topical creams. The medication label says one is for her lower legs, but the current care plan refers to applying it to a skin fold.",
    "prompt": "What should you do?",
    "options": [
      {
        "text": "Pause and clarify the discrepancy with the authorised nurse before applying either cream to an uncertain site. Observe for any new symptoms.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Follow the medication label because pharmacy dispensing information takes priority over the care plan. Follow the medication record process.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Follow the care plan because it is the most person-specific instruction available to care staff. Follow the medication record process.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Apply a small amount to both sites and document the uncertainty so the RN can review it later. Keep the medicine secure. Document the medication concern.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "A discrepancy about the medicine or application site must be resolved before administration. Care staff should not choose between conflicting instructions.",
    "runnerUp": "Either document may ultimately be correct, which is exactly why clarification is required before application.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Medication & scope"
  },
  {
    "id": "B19",
    "pack": "B",
    "title": "The insulin dose is unclear",
    "resident": "June",
    "domain": "medication",
    "tags": [
      "June",
      "Insulin and scope"
    ],
    "scene": "You are trained and authorised under local policy to assist with June’s insulin. The chart is smudged and you cannot confidently read whether the dose is 8 units or 18 units.",
    "prompt": "What is the safest response?",
    "options": [
      {
        "text": "Do not give the insulin until the dose is clarified through the authorised medication process. Follow the medication record process.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Give 8 units because using the smaller possible dose reduces the immediate risk of severe hypoglycaemia. Keep the medicine secure.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask June what dose she normally receives and use that amount if it matches one of the two possible readings. Observe for any new symptoms.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask a second care worker to read the chart and proceed if both of you agree on the same number. Document the medication concern.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "An unreadable insulin dose is an unsafe medication instruction. The dose must be clarified by the appropriate authorised clinician or process.",
    "runnerUp": "Using a second person can help identify a simple reading issue, but agreement between care workers cannot replace clarification of an ambiguous prescription.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": {
      "wrong": "Later, June becomes shaky and confused, forcing an urgent review of the insulin decision."
    },
    "group": "Medication & scope"
  },
  {
    "id": "B20",
    "pack": "B",
    "title": "A rash becomes breathing difficulty",
    "resident": "Peter",
    "domain": "deterioration",
    "tags": [
      "Peter",
      "Allergy and anaphylaxis"
    ],
    "scene": "After a newly administered medicine, Peter develops widespread hives and says his throat feels tight. Within minutes he becomes wheezy and visibly short of breath.",
    "prompt": "What is the best first response?",
    "options": [
      {
        "text": "Treat this as an emergency, call for urgent help and follow the organisation’s anaphylaxis/emergency process immediately. Keep the person safely at rest.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Take a complete set of vital signs before calling the RN so the severity of the reaction can be communicated accurately.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Give Peter water and keep him seated while you check whether the throat tightness settles on its own. Repeat observations as directed. Keep the person safely at rest.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Look up the medicine side-effect list first because hives and wheeze can occur without a true allergy. Record any further change.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Throat tightness, wheeze and breathing difficulty after a medicine are emergency warning signs. Emergency response must not wait for full observations or diagnostic certainty.",
    "runnerUp": "Observations are useful during emergency management, but they must not delay calling for help.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": {
      "wrong": "Peter’s wheeze becomes louder and he now struggles to finish a sentence."
    },
    "group": "Clinical observation"
  },
  {
    "id": "B21",
    "pack": "B",
    "title": "Dizziness after a new medicine",
    "resident": "June",
    "domain": "medication",
    "tags": [
      "June",
      "Side effect vs adverse reaction"
    ],
    "scene": "June started a new medicine yesterday. Today she reports dizziness when standing but has no rash, swelling or breathing difficulty.",
    "prompt": "What is the best care-staff approach?",
    "options": [
      {
        "text": "Keep June safe from falls, observe the symptom, report the possible medicine-related effect and document what she describes. Follow the medication record process.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Record the dizziness as an allergy so the medicine is not given again until a prescriber reviews it. Document the medication concern. Follow the medication record process.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Advise June to stop the medicine because dizziness is an adverse reaction and continued doses may worsen it. Follow the medication record process.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Encourage extra fluids and wait until tomorrow because mild side effects usually settle after the first few doses. Document the medication concern.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Dizziness may be a side effect or adverse effect and can increase falls risk. Care staff should keep the person safe, report and document rather than label an allergy or stop treatment independently.",
    "runnerUp": "Stopping the medicine may eventually be clinically appropriate, but that decision belongs with an authorised clinician unless an emergency process applies.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Medication & scope"
  },
  {
    "id": "B22",
    "pack": "B",
    "title": "The syringe-driver alarm sounds",
    "resident": "Mary",
    "domain": "palliative",
    "tags": [
      "Mary",
      "Palliative medication equipment"
    ],
    "scene": "Mary is receiving continuous subcutaneous palliative medication through a syringe driver. The pump alarm sounds and Mary appears uncomfortable. You are not trained to troubleshoot the device.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Stay with Mary, use comfort measures within the plan, promptly call the RN or trained clinician and do not alter the device yourself.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Silence the alarm and restart the pump because stopping continuous medication may leave Mary without symptom control. Update the care record.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Check the tubing and reconnect anything that appears loose, then call the RN if the alarm continues. Keep comfort measures going. Update the care record.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Turn the pump off so no incorrect dose can be delivered while you wait for someone trained to arrive. Support whānau communication. Follow the comfort-focused plan.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "When equipment delivering medication alarms, an untrained care worker should not troubleshoot, restart or stop therapy independently. Comfort and prompt escalation are appropriate.",
    "runnerUp": "Silencing or restarting may seem helpful, but it can hide the problem or alter medication delivery.",
    "sources": [
      "healthnz",
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Palliative care"
  },
  {
    "id": "B23",
    "pack": "B",
    "title": "Redness around an IV site",
    "resident": "Wiremu",
    "domain": "deterioration",
    "tags": [
      "Wiremu",
      "IV site observation"
    ],
    "scene": "Wiremu has an IV line managed by nursing staff. You notice new redness, swelling and tenderness around the site while assisting him to wash.",
    "prompt": "What should you do?",
    "options": [
      {
        "text": "Stop manipulating the area, report the new site changes promptly and follow directions from the RN. Keep the person safely at rest.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Elevate the arm and apply a cool pack because swelling at an IV site usually improves with local care. Repeat observations as directed.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Remove the dressing to inspect the insertion point more closely before deciding whether the RN needs to review it. Continue close observation.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Document the redness and mention it at handover because the IV line is outside a care worker’s scope. Continue close observation.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Care workers may notice changes around devices even when they do not manage them. New redness, swelling or tenderness should be reported promptly without manipulating the line.",
    "runnerUp": "Waiting until handover recognises scope boundaries but delays communication of a potentially important change.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Clinical observation"
  },
  {
    "id": "B24",
    "pack": "B",
    "title": "Swelling at a subcutaneous fluid site",
    "resident": "Moana",
    "domain": "deterioration",
    "tags": [
      "Moana",
      "Subcutaneous fluids"
    ],
    "scene": "Moana is receiving subcutaneous fluids under a clinical plan. You notice the site is increasingly swollen and she says it feels sore.",
    "prompt": "What is the best action?",
    "options": [
      {
        "text": "Report the site change promptly, avoid altering the infusion yourself and continue comfort measures as directed. Repeat observations as directed.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Massage the swelling gently to help the fluid disperse through the tissue more evenly. Repeat observations as directed.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Slow the fluid rate slightly until the swelling reduces, then tell the RN at the next medication round. Repeat observations as directed.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Remove the cannula because pain and swelling mean the site is no longer suitable. Record any further change. Keep the person safely at rest.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Pain and swelling at a subcutaneous infusion site need clinical review. A care worker should not independently change the rate, remove the device or massage the site.",
    "runnerUp": "Reducing the rate sounds cautious, but changing prescribed therapy is still outside the care worker’s role unless specifically authorised.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Clinical observation"
  },
  {
    "id": "B25",
    "pack": "B",
    "title": "Coughing during a PEG feed",
    "resident": "Sam",
    "domain": "nutrition",
    "tags": [
      "Sam",
      "PEG feeding"
    ],
    "scene": "Sam receives some nutrition through a PEG under an established plan. During care he develops repeated coughing and looks increasingly uncomfortable while the feed is running.",
    "prompt": "What is the best response for a care worker?",
    "options": [
      {
        "text": "Stop what you are doing, keep Sam safe and promptly alert the RN or trained clinician according to the feeding plan and your scope.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Reduce the feed rate because slower feeding may improve tolerance while avoiding an unnecessary interruption. Continue close supervision.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Flush the tube with water to check that a blockage is not causing the coughing and discomfort. Record intake afterward. Keep the person upright if required.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Reposition Sam flatter in bed so abdominal pressure is reduced and continue the feed while observing him. Keep the person upright if required.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "New coughing and distress during enteral feeding need prompt review. Care workers should follow the feeding plan and scope rather than change the rate, flush or reposition in a way that may increase risk.",
    "runnerUp": "Changing the rate can sound reasonable, but it is still an unplanned treatment change and may delay assessment of a new problem.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Nutrition & swallowing"
  },
  {
    "id": "B26",
    "pack": "B",
    "title": "The NG tube marking has changed",
    "resident": "Sam",
    "domain": "nutrition",
    "tags": [
      "Sam",
      "NG tube safety"
    ],
    "scene": "Sam has a nasogastric tube managed by trained staff. You notice the external tube marking is several centimetres different from the documented position.",
    "prompt": "What should happen next?",
    "options": [
      {
        "text": "Do not use the tube, report the changed position promptly and follow the organisation’s tube-placement process. Continue close supervision.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Gently advance the tube back to the documented marking, then ask the RN to confirm it before the next feed. Follow the current eating plan. Keep the person upright if required.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Secure the tube at its current position and continue care because external markings can shift with facial movement.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask Sam whether the tube feels different and continue using it if he has no discomfort or coughing. Continue close supervision.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "A changed external tube position may indicate displacement. The tube should not be used until appropriately assessed according to policy.",
    "runnerUp": "Repositioning the tube might seem to restore the old marking, but tube manipulation and placement verification require trained clinical management.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Nutrition & swallowing"
  },
  {
    "id": "B27",
    "pack": "B",
    "title": "Removing PPE after splash care",
    "resident": "Aroha",
    "domain": "ipc",
    "tags": [
      "Aroha",
      "PPE removal"
    ],
    "scene": "After assisting with a task involving body-fluid splash risk, your gloves and apron are visibly contaminated. Your face protection is not visibly soiled.",
    "prompt": "What principle should guide PPE removal?",
    "options": [
      {
        "text": "Remove contaminated PPE carefully in the organisation’s recommended sequence, avoid touching contaminated surfaces and perform hand hygiene.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Remove the face protection first because it is closest to the eyes and therefore carries the greatest infection risk. Keep contaminated items contained.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Keep the gloves on while removing all other PPE so your bare hands never contact any used equipment. Perform hand hygiene afterward. Keep contaminated items contained.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Rinse reusable-looking PPE at the sink before disposal so contamination is reduced before it enters the waste stream. Avoid unnecessary environmental contamination.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "PPE removal should minimise self-contamination and be followed by hand hygiene. Exact sequencing follows local procedure and the PPE used.",
    "runnerUp": "Keeping gloves on throughout can transfer contamination from the gloves to the face, mask or clothing.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Infection prevention"
  },
  {
    "id": "B28",
    "pack": "B",
    "title": "A bag of heavily soiled linen",
    "resident": "Moana",
    "domain": "ipc",
    "tags": [
      "Moana",
      "Soiled linen"
    ],
    "scene": "Moana’s sheets are heavily soiled with body fluid. The linen hamper is just outside the room.",
    "prompt": "What is the safest handling approach?",
    "options": [
      {
        "text": "Use the required PPE, roll or contain the linen without shaking it, place it directly in the designated hamper and perform hand hygiene. Follow the local waste process.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Shake the linen gently over the bed first so loose material stays in the room instead of contaminating the corridor. Follow the local waste process.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Carry the linen against your uniform so you can keep both hands free to open doors and the hamper lid. Perform hand hygiene afterward.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Rinse the linen in the bathroom sink before bagging it because removing visible contamination reduces laundry exposure. Avoid unnecessary environmental contamination. Perform hand hygiene afterward.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Soiled linen should be handled as little as possible, not shaken, kept away from clothing and placed directly into the correct laundry system.",
    "runnerUp": "Pre-rinsing may seem like contamination control but can spread organisms into the environment and is not routine care practice.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Infection prevention"
  },
  {
    "id": "B29",
    "pack": "B",
    "title": "A used needle has no nearby sharps bin",
    "resident": "June",
    "domain": "ipc",
    "tags": [
      "June",
      "Sharps disposal"
    ],
    "scene": "You finish an authorised injection-related assistance task and notice the sharps container has been moved to another room. A used needle is on the tray.",
    "prompt": "What is the safest action?",
    "options": [
      {
        "text": "Keep the sharp controlled and immediately use an approved sharps container without recapping, following the local safe-disposal process. Follow the local waste process.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Recap the needle carefully so it can be carried safely to the sharps container in the other room. Perform hand hygiene afterward. Keep contaminated items contained.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Leave the needle on the tray and ask another worker to bring the sharps bin when they next pass the room. Avoid unnecessary environmental contamination. Keep contaminated items contained.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Wrap the needle in gauze before carrying it because a padded covering reduces the risk of accidental puncture. Perform hand hygiene afterward.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Used sharps should go directly into an approved sharps container and should not be recapped or left unsecured.",
    "runnerUp": "Recapping seems protective but is a recognised needlestick risk.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Infection prevention"
  },
  {
    "id": "B30",
    "pack": "B",
    "title": "A resident wants to complain",
    "resident": "June",
    "domain": "rights",
    "tags": [
      "June",
      "Right to complain"
    ],
    "scene": "June says she is unhappy with how a staff member spoke to her and wants to make a formal complaint, but she worries staff will treat her differently afterward.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Take the concern seriously, explain or help her access the complaint process and advocacy/support options, and do not discourage her from complaining. Document the agreed plan.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Offer to resolve the issue informally first and ask June to wait before making a formal complaint so relationships are not damaged. Check understanding before leaving.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Tell June complaints are handled by management and that care staff should stay out of the process to remain neutral. Document the agreed plan. Offer the person a clear choice.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask the staff member for their side of the story before helping June complain so the issue can be assessed fairly. Keep the discussion private. Check understanding before leaving.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "People using health and disability services have a right to complain and to support. Care staff should not obstruct or retaliate against a complaint.",
    "runnerUp": "Informal resolution may be an option if June wants it, but it should not become a barrier to the formal process she has requested.",
    "sources": [
      "hdc"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "C01",
    "pack": "C",
    "title": "Chest pain or the unanswered call bell?",
    "resident": "Wiremu",
    "domain": "prioritisation",
    "tags": [
      "Wiremu",
      "Prioritisation and chest pain"
    ],
    "scene": "Wiremu tells you he has new central chest pressure and looks pale. At the same moment, another resident’s call bell has been ringing for about 20 seconds and a colleague is helping someone in the bathroom.",
    "prompt": "What should you do first?",
    "options": [
      {
        "text": "Stay with Wiremu, call for urgent help and direct another staff member to check the call bell as soon as someone is available. Reassess competing needs once immediate danger is controlled.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Check the call bell first because it could represent an unseen emergency while Wiremu is awake and talking to you. Acknowledge the other requests once the first risk is controlled.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Take Wiremu’s full observations before calling for help so the RN can immediately decide whether emergency services are needed.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Help Wiremu back to his room for privacy, then ask the colleague to assess the call bell while you notify the RN. Reassess competing needs once immediate danger is controlled.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Known time-critical symptoms take priority. Stay with the person at immediate risk, activate help, and delegate the lower-information task if possible.",
    "runnerUp": "The unanswered bell could be urgent, but a visible potentially serious cardiac symptom is already known and should not be left.",
    "sources": [
      "careguide",
      "hdc"
    ],
    "visual": "",
    "branch": null,
    "group": "Documentation & handover"
  },
  {
    "id": "C02",
    "pack": "C",
    "title": "A late medicine and a choking resident",
    "resident": "June",
    "domain": "prioritisation",
    "tags": [
      "Sam",
      "Emergency prioritisation"
    ],
    "scene": "June’s time-critical medicine is already 20 minutes late. Across the dining room, Sam suddenly cannot speak and is making ineffective attempts to cough.",
    "prompt": "What should happen first?",
    "options": [
      {
        "text": "Respond immediately to Sam’s airway emergency and call for help; the medication delay can be managed once the emergency is controlled. Reassess competing needs once immediate danger is controlled.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Give June the medicine first because it is already late, then join the choking response if Sam has not recovered. Reassess competing needs once immediate danger is controlled. Delegate lower-risk tasks if support is available.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask a family member to stay with Sam while you notify the RN about both problems and wait for direction. Reassess competing needs once immediate danger is controlled.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Move Sam to a quieter area before starting the emergency response so other residents are not distressed. Reassess competing needs once immediate danger is controlled.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Airway obstruction is immediately life-threatening and outranks a medication timing issue. Emergency response comes first.",
    "runnerUp": "Late medication matters, but it does not take priority over an acute airway emergency.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Documentation & handover"
  },
  {
    "id": "C03",
    "pack": "C",
    "title": "Head strike while taking an anticoagulant",
    "resident": "Peter",
    "domain": "moving",
    "tags": [
      "Peter",
      "Fall + anticoagulant"
    ],
    "scene": "Peter falls and says he hit the side of his head on the bedside cabinet. He is awake and talking. His medication record shows an anticoagulant.",
    "prompt": "What is the best care-staff response?",
    "options": [
      {
        "text": "Keep Peter safe, avoid an unassessed lift, urgently report the head strike and anticoagulant use, and follow the post-fall escalation process. Record any change in mobility. Keep the person safely supported.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Help Peter into bed with two staff, then monitor him closely because he is alert and has no visible bleeding. Keep the person safely supported. Recheck the environment first.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Apply a cold pack and repeat neurological observations in 30 minutes before deciding whether the RN needs to be called. Record any change in mobility.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask Peter whether he wants hospital assessment, because an alert competent resident should decide before staff escalate the fall. Ask another worker to assist if required.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "A head strike in a person taking an anticoagulant can carry significant bleeding risk even when they initially appear well. Prompt assessment and complete medication information matter.",
    "runnerUp": "Comfort and monitoring are appropriate after assessment, but moving him first can worsen an unrecognised injury and delay escalation.",
    "sources": [
      "careguide",
      "fallcase"
    ],
    "visual": "",
    "branch": {
      "wrong": "Peter later reports a worsening headache and nausea, increasing the urgency of the earlier fall decision."
    },
    "group": "Moving & falls"
  },
  {
    "id": "C04",
    "pack": "C",
    "title": "Dementia, but walking suddenly worsens",
    "resident": "Hemi",
    "domain": "deterioration",
    "tags": [
      "Hemi",
      "Delirium in dementia"
    ],
    "scene": "Hemi usually walks steadily with his frame. Today he is suddenly inattentive, misjudges the chair when sitting and needs much more help to stand. He also has a mild cough.",
    "prompt": "What is the best interpretation?",
    "options": [
      {
        "text": "Treat the sudden cognitive and motor change as possible acute illness or delirium and report it promptly for assessment. Keep the person safely at rest.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Increase supervision and wait to see whether his mobility returns to baseline after a good night’s sleep. Record any further change.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Assume dementia progression because new mobility difficulty is common as cognitive impairment becomes more advanced. Continue close observation.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask physiotherapy to review the frame before escalating medically because the main new problem is mobility. Record any further change.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Sudden attention and motor-function changes in a person with dementia can be important clues to delirium or acute illness. They should not be attributed automatically to dementia progression.",
    "runnerUp": "Extra supervision is sensible for safety, but it must occur alongside—not instead of—clinical escalation.",
    "sources": [
      "delirium",
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Clinical observation"
  },
  {
    "id": "C05",
    "pack": "C",
    "title": "Exit-seeking after several toilet attempts",
    "resident": "Hemi",
    "domain": "dementia",
    "tags": [
      "Hemi",
      "Behaviour as communication"
    ],
    "scene": "Hemi repeatedly walks toward the exit saying he must “go home”. In the last hour he has also visited the toilet four times, passed only small amounts of urine and looks uncomfortable.",
    "prompt": "What is the best next approach?",
    "options": [
      {
        "text": "Reduce confrontation, keep Hemi safe, recognise the new urinary pattern as a possible unmet physical need and report it promptly. Record any change from baseline.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Redirect him to a familiar activity and wait to see whether the exit-seeking settles before mentioning the toileting pattern. Keep your tone calm. Record any change from baseline.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Use a keypad or staff positioning to prevent access to the exit because repeated leaving attempts are now the main safety concern. Record any change from baseline.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Call whānau to reassure Hemi by phone, because hearing a familiar voice may reduce his need to leave. Record any change from baseline. Keep your tone calm.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Behaviour can communicate discomfort or illness. New frequency with small urine amounts and discomfort deserves clinical attention while staff continue calm, safe support.",
    "runnerUp": "Redirection may reduce distress, but it can miss a physical trigger that needs assessment.",
    "sources": [
      "careguide",
      "delirium"
    ],
    "visual": "",
    "branch": null,
    "group": "Dementia & behaviour"
  },
  {
    "id": "C06",
    "pack": "C",
    "title": "Low glucose but swallowing is unsafe",
    "resident": "June",
    "domain": "diabetes",
    "tags": [
      "June",
      "Hypoglycaemia + dysphagia"
    ],
    "scene": "June is sweaty, confused and drowsier than usual. Her blood glucose is low. She is coughing when trying to swallow and cannot safely take food or drink.",
    "prompt": "What is the best first response?",
    "options": [
      {
        "text": "Call for urgent clinical help and follow the organisation’s hypoglycaemia/emergency plan without giving oral food or fluid while swallowing is unsafe. Continue observation for change.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Give glucose gel or a sweet drink in small amounts because correcting the low glucose is the fastest way to restore alertness. Keep the person safe from falls. Continue observation for change.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Repeat the glucose in ten minutes before escalating because a single low reading may be affected by cold hands or meter error. Keep the person safe from falls.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Lay June flat and wait for the RN because any treatment should be delayed until a clinician arrives. Record the glucose reading. Continue observation for change.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Low glucose with reduced alertness and unsafe swallowing requires urgent help. Oral treatment can create aspiration risk when the person cannot swallow safely.",
    "runnerUp": "Rapid glucose treatment is important, but the route must be safe and follow the emergency plan.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": {
      "wrong": "June becomes less responsive and now needs an emergency response while oral treatment remains unsafe."
    },
    "group": "Clinical observation"
  },
  {
    "id": "C07",
    "pack": "C",
    "title": "Thirst, frequency and high glucose",
    "resident": "June",
    "domain": "diabetes",
    "tags": [
      "June",
      "Hyperglycaemia"
    ],
    "scene": "June is unusually thirsty, has passed urine several times and is more tired than usual. A blood glucose check performed under the care plan is markedly higher than her usual range.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Record the result and symptoms, encourage care-plan-approved fluids if appropriate, and report the change promptly for clinical assessment. Record the glucose reading.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Give extra insulin using June’s usual correction dose even though the care plan does not authorise you to adjust it. Recheck glucose as directed.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Restrict drinks until the glucose falls because frequent urination may worsen dehydration if she keeps drinking. Keep the person safe from falls.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Repeat the glucose at the end of the shift because hyperglycaemia is less immediately dangerous than hypoglycaemia. Record the glucose reading.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Marked hyperglycaemia with symptoms needs timely reporting. Care staff should not independently change insulin or restrict fluids unless the plan directs it.",
    "runnerUp": "Rechecking may be part of monitoring, but it should not delay communication of a symptomatic significant change.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Clinical observation"
  },
  {
    "id": "C08",
    "pack": "C",
    "title": "Low intake but a fluid restriction exists",
    "resident": "Wiremu",
    "domain": "nutrition",
    "tags": [
      "Wiremu",
      "Hydration + fluid restriction"
    ],
    "scene": "Wiremu has heart failure and a documented fluid restriction. His mouth is dry and he has drunk less than usual this morning. A colleague suggests giving two large glasses of water immediately.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Check the current fluid plan, offer permitted fluids within that plan, record intake and report the reduced intake or symptoms for review. Continue close supervision.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Give the two glasses because dry mouth and low intake indicate dehydration, which is a more immediate risk than fluid overload. Continue close supervision.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Withhold all further fluid until the RN reviews him because any extra intake may worsen heart failure. Keep the person upright if required.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask Wiremu how much he normally drinks at home and use that amount as the safest guide for the rest of the shift. Follow the current eating plan.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Hydration support must account for prescribed restrictions. Care staff can support intake within the plan and report concerns rather than overriding or stopping the restriction.",
    "runnerUp": "Giving extra fluid may seem responsive to dehydration signs, but it can be unsafe in someone with a clinical fluid restriction.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Nutrition & swallowing"
  },
  {
    "id": "C09",
    "pack": "C",
    "title": "Family offers thin water despite the plan",
    "resident": "Sam",
    "domain": "nutrition",
    "tags": [
      "Sam",
      "Dysphagia + family request"
    ],
    "scene": "Sam’s swallowing plan specifies thickened fluids. His daughter says he hates them and offers him a cup of thin water, saying, “He drinks this fine at home.”",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Explain the current swallowing plan and risk, do not provide or endorse thin fluids, and involve the RN or speech-language clinician if the family wants the plan reviewed. Keep the person upright if required.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Let Sam decide because competent adults can choose risk, even if staff know the drink is outside the current swallowing plan. Record intake afterward. Keep the person upright if required.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Allow a few supervised sips so the family can see whether he actually coughs before deciding whether to stop. Record intake afterward. Keep the person upright if required.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask the daughter to sign a note accepting responsibility for the risk, then allow the thin water if Sam agrees. Record intake afterward. Keep the person upright if required.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Staff should follow the current swallowing plan and not trial an unsafe texture independently. Concerns about the plan should be reviewed through the clinical team.",
    "runnerUp": "Choice matters, but informed-risk decisions around a swallowing plan need proper clinical discussion rather than an informal bedside override.",
    "sources": [
      "careguide",
      "hdc"
    ],
    "visual": "",
    "branch": null,
    "group": "Nutrition & swallowing"
  },
  {
    "id": "C10",
    "pack": "C",
    "title": "A shower is refused for the third day",
    "resident": "Elsie",
    "domain": "personalcare",
    "tags": [
      "Elsie",
      "Personal care refusal"
    ],
    "scene": "Elsie has refused a shower for three days. She is alert, has no acute skin problem and says she dislikes the cold bathroom in the morning.",
    "prompt": "What is the best person-centred response?",
    "options": [
      {
        "text": "Explore the reason, offer alternatives such as a later shower or wash, respect her choice and document/report ongoing hygiene needs appropriately. Explain each step clearly.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Explain that three days is too long and proceed with a shower because hygiene needs now outweigh preference. Encourage safe participation. Explain each step clearly.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask family to persuade Elsie because repeated refusal can create health risks that she may underestimate. Preserve privacy throughout. Offer the person choices. Encourage safe participation.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Stop offering showers until Elsie requests one herself so she does not feel pressured by repeated staff approaches. Encourage safe participation. Explain each step clearly.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Refusal should trigger curiosity, not coercion. Alternatives can meet hygiene needs while respecting choice, dignity and comfort.",
    "runnerUp": "Health risks can justify review, but routine personal care should not be forced on a competent resident.",
    "sources": [
      "hdc",
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "C11",
    "pack": "C",
    "title": "You see a colleague handle a resident roughly",
    "resident": "Aroha",
    "domain": "safeguarding",
    "tags": [
      "Aroha",
      "Safeguarding staff conduct"
    ],
    "scene": "You see a colleague yank Aroha’s arm during a transfer and say, “Stop making this difficult.” Aroha looks frightened. The colleague tells you they are just having a bad day.",
    "prompt": "What should you do?",
    "options": [
      {
        "text": "Ensure Aroha is safe, record what you directly observed and report the concern promptly through the service’s safeguarding or incident pathway.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Speak privately to the colleague first and only report if they refuse to apologise or change their behaviour. Record only what you observed.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask Aroha whether she wants you to report it, and keep it confidential if she says no because she is competent. Maintain the person’s privacy. Continue supportive listening.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Wait to see whether the behaviour happens again so you can distinguish a one-off lapse from a pattern of abuse. Maintain the person’s privacy. Continue supportive listening.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Witnessed rough handling and intimidation are safety and safeguarding concerns. Staff should protect the resident and report objective observations rather than handle the matter informally.",
    "runnerUp": "Addressing a colleague may be appropriate in some settings, but it should not replace required reporting of a witnessed safety concern.",
    "sources": [
      "hdc",
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "C12",
    "pack": "C",
    "title": "She still wants her son involved",
    "resident": "Moana",
    "domain": "safeguarding",
    "tags": [
      "Moana",
      "Safeguarding + autonomy"
    ],
    "scene": "Moana says her son pressures her about money, but she also says she wants him involved in appointments and does not want staff to “ban him from my life.”",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Support Moana’s stated choices while addressing the financial-safety concern through the appropriate safeguarding process and discussing what involvement she wants. Follow the safeguarding process.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Exclude the son from all care discussions until the financial concern is resolved because safeguarding must take priority over family involvement. Record only what you observed. Follow the safeguarding process.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Do not report the money concern because Moana has clearly chosen to keep her son involved in her life. Follow the safeguarding process. Record only what you observed.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask Moana to appoint another family member for all decisions so staff are not caught between safety and her relationship with her son. Follow the safeguarding process. Record only what you observed.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Safeguarding should not erase a competent person’s preferences and relationships. The concern can be escalated while staff clarify and respect the involvement Moana wants.",
    "runnerUp": "Excluding the son may sometimes become necessary for safety, but it should not be imposed automatically without assessment and Moana’s wishes.",
    "sources": [
      "hdc",
      "privacy"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "C13",
    "pack": "C",
    "title": "Private information in a busy lounge",
    "resident": "June",
    "domain": "rights",
    "tags": [
      "June",
      "Privacy in shared spaces"
    ],
    "scene": "June asks you about a recent test result while sitting in a busy lounge where other residents and visitors can hear.",
    "prompt": "What is the best first response?",
    "options": [
      {
        "text": "Offer to move to a more private place before discussing any personal health information within your role.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Answer quietly because June initiated the discussion and therefore has accepted the privacy risk. Keep the discussion private.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Tell June only the main result and save the details for later because brief information is less sensitive. Check understanding before leaving.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask whether she minds others hearing, and continue in the lounge if she says she does not care. Offer the person a clear choice.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Privacy is part of respectful care. A private setting is the safest default for personal health information even when the resident initiates the conversation.",
    "runnerUp": "Asking preference can matter, but offering privacy first reduces unnecessary disclosure and supports an informed choice.",
    "sources": [
      "hdc",
      "privacy"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "C14",
    "pack": "C",
    "title": "Family member offers to interpret a sensitive issue",
    "resident": "Sam",
    "domain": "rights",
    "tags": [
      "Sam",
      "Interpreter + privacy"
    ],
    "scene": "Sam needs to discuss a sensitive continence problem. His adult son offers to interpret because Sam has limited English and the son is already visiting.",
    "prompt": "What is the best approach?",
    "options": [
      {
        "text": "Offer an appropriate competent interpreter or communication support where reasonably practicable, and ask Sam what support he wants before discussing the sensitive issue.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Use the son because familiar family usually provide the most accurate interpretation and can support Sam emotionally. Document the agreed plan. Offer the person a clear choice.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Use simple English without an interpreter because continence care is routine and does not require detailed clinical consent. Keep the discussion private. Check understanding before leaving.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask the son to interpret only the questions, then have him leave while staff explain the care plan in English. Keep the discussion private. Check understanding before leaving.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Effective communication and privacy matter especially for sensitive topics. Family can support if the person wants, but should not automatically replace a competent interpreter.",
    "runnerUp": "Family interpretation may sometimes be acceptable by preference, but the resident should be offered appropriate communication support rather than having it assumed.",
    "sources": [
      "hdc"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "C15",
    "pack": "C",
    "title": "Whānau request tikanga after death",
    "resident": "Mary",
    "domain": "rights",
    "tags": [
      "Mary",
      "Tikanga after death"
    ],
    "scene": "Mary has died. Her whānau ask for time with her body and say there are tikanga they wish to follow before staff complete routine post-death care.",
    "prompt": "What is the best care-staff approach?",
    "options": [
      {
        "text": "Listen to the whānau’s requests, check Mary’s known wishes and local policy, and coordinate with the RN so culturally important practices are supported where possible. Offer the person a clear choice.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Begin routine post-death care immediately because infection control and documentation always take priority over family practices. Offer the person a clear choice. Keep the discussion private.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Agree to every request without checking because tikanga Māori should override normal facility procedures after death. Document the agreed plan. Offer the person a clear choice.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Ask the whānau to wait outside while staff prepare the body, then invite them back once standard care is complete. Keep the discussion private. Check understanding before leaving.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Culturally safe care after death is person- and whānau-led where possible, while still considering the person’s wishes, legal requirements and service processes.",
    "runnerUp": "Routine care remains important, but it should not automatically erase time-sensitive cultural practices.",
    "sources": [
      "hdc",
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Rights & communication"
  },
  {
    "id": "C16",
    "pack": "C",
    "title": "A staff member develops vomiting at work",
    "resident": "Unit",
    "domain": "ipc",
    "tags": [
      "Unit",
      "Outbreak + staff illness"
    ],
    "scene": "A care worker on the unit suddenly develops vomiting after helping several residents. Three residents also have gastrointestinal symptoms.",
    "prompt": "What is the best immediate approach for the team?",
    "options": [
      {
        "text": "Treat the situation as a possible outbreak, follow the facility’s staff-illness and IPC process and reduce opportunities for further transmission. Follow the local waste process.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Keep the worker on non-food duties because sending staff home may worsen staffing pressure during the suspected outbreak. Avoid unnecessary environmental contamination. Keep contaminated items contained.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Wait for laboratory confirmation before changing staffing or resident routines because the symptoms may have unrelated causes. Perform hand hygiene afterward.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Give the worker PPE and assign them only to residents who are already symptomatic so they cannot spread illness to unaffected residents. Avoid unnecessary environmental contamination.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Symptomatic staff can contribute to transmission. A cluster requires prompt IPC action according to local outbreak and staff-illness procedures.",
    "runnerUp": "Reassigning duties may seem practical, but continuing to work while acutely symptomatic can increase transmission risk.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Infection prevention"
  },
  {
    "id": "C17",
    "pack": "C",
    "title": "Which PPE for likely splash?",
    "resident": "Aroha",
    "domain": "ipc",
    "tags": [
      "Aroha",
      "PPE selection"
    ],
    "scene": "You are about to assist with a task where body fluid may splash toward your face and clothing. Hand contact with contaminated material is also likely.",
    "prompt": "What is the best PPE principle?",
    "options": [
      {
        "text": "Use PPE selected for the anticipated exposure, including hand, clothing and face/eye protection as required by the task and local procedure.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Use gloves only because hand contamination is the main pathway and other PPE is needed only once splashing actually occurs. Avoid unnecessary environmental contamination.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Use an apron and mask but skip eye protection because ordinary masks also protect the eyes from most droplets. Follow the local waste process. Avoid unnecessary environmental contamination.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Wear the maximum PPE available for every body-fluid task because extra barriers are always safer than risk-based selection. Keep contaminated items contained. Avoid unnecessary environmental contamination.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "PPE should match the anticipated exposure. Splash risk can require gloves, gown/apron and eye/face protection depending on the task and policy.",
    "runnerUp": "More PPE is not automatically safer; correct selection and safe use matter.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Infection prevention"
  },
  {
    "id": "C18",
    "pack": "C",
    "title": "A tablet is found on the floor",
    "resident": "June",
    "domain": "medication",
    "tags": [
      "June",
      "Medication found on floor"
    ],
    "scene": "After the morning medication round you find an unidentified tablet on the floor beside June’s chair. You cannot tell whether it belongs to her or another resident.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Secure the tablet according to medication policy, report it promptly and check the relevant medication records rather than assuming who missed a dose.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Ask June whether she dropped it and give it back to her if she says it looks like one of her usual tablets. Observe for any new symptoms. Follow the medication record process.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Dispose of it immediately and document that an unknown tablet was found so there is no risk of another resident taking it. Follow the medication record process.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Leave it in a labelled cup for the RN to identify later because handling it could create a medication error. Keep the medicine secure. Document the medication concern.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "An unidentified tablet may indicate an omitted or incorrect dose. It should be handled through the medication-incident process so records and residents can be checked safely.",
    "runnerUp": "Disposal removes ingestion risk, but doing so before reporting and identification may destroy useful information about a possible medication error.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Medication & scope"
  },
  {
    "id": "C19",
    "pack": "C",
    "title": "The MAR looks as if a dose may have been given twice",
    "resident": "June",
    "domain": "medication",
    "tags": [
      "June",
      "Possible duplicate dose"
    ],
    "scene": "Two staff signatures appear beside the same scheduled dose on June’s medication record. June says she cannot remember whether she was given the medicine once or twice.",
    "prompt": "What should happen next?",
    "options": [
      {
        "text": "Treat it as a possible duplicate dose, promptly notify the authorised nurse and follow the medication-incident and monitoring process before giving any further related dose. Observe for any new symptoms.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Assume one signature is a correction because duplicate signing is more common than duplicate administration, and continue the chart as normal. Follow the medication record process.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask both staff members separately and wait for their answers before telling the RN so unnecessary incident reporting is avoided. Keep the medicine secure. Document the medication concern. Observe for any new symptoms.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Skip June’s next dose automatically because withholding medication is the safest way to compensate for a possible duplicate dose. Follow the medication record process. Keep the medicine secure.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "A possible duplicate dose needs prompt clinical review and incident management. Care staff should not assume the record is wrong or independently compensate with a later omission.",
    "runnerUp": "Clarifying with involved staff is useful, but it should occur within—not before—prompt escalation of a possible medication error.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": {
      "wrong": "June later reports new dizziness, making the unresolved medication record more clinically important."
    },
    "group": "Medication & scope"
  },
  {
    "id": "C20",
    "pack": "C",
    "title": "A patch site becomes red and blistered",
    "resident": "June",
    "domain": "medication",
    "tags": [
      "June",
      "Patch skin reaction"
    ],
    "scene": "June has a prescribed transdermal patch. During care you notice marked redness and small blisters under the current patch site. She says it burns.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Report the skin reaction promptly and follow medication instructions or RN direction rather than moving or replacing the patch independently. Follow the medication record process.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Remove the patch and apply a new one to unaffected skin because the current site is clearly irritated. Keep the medicine secure. Document the medication concern.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Apply barrier cream around and beneath the patch so June can keep receiving the medicine without further irritation. Observe for any new symptoms.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Leave the patch in place until the scheduled change because removing it early could reduce the prescribed dose. Follow the medication record process.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "A significant skin reaction at a medication site needs clinical review. Care staff should not independently remove, replace or apply products beneath a patch unless specifically authorised.",
    "runnerUp": "Removing the irritant may ultimately be appropriate, but medication delivery and replacement timing need authorised direction.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Medication & scope"
  },
  {
    "id": "C21",
    "pack": "C",
    "title": "Low blood pressure with new dizziness",
    "resident": "Ravi",
    "domain": "deterioration",
    "tags": [
      "Ravi",
      "Blood pressure change"
    ],
    "scene": "Ravi’s blood pressure is much lower than his usual reading and he feels dizzy even while seated. His pulse is faster than normal and he looks pale.",
    "prompt": "What is the best response?",
    "options": [
      {
        "text": "Keep Ravi safe, promptly report the symptomatic change from baseline and repeat observations or escalate further as directed.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Give Ravi water and salty food first because low blood pressure is commonly caused by dehydration in older people. Keep the person safely at rest.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Stand Ravi with two staff to see whether the dizziness worsens, because postural symptoms help identify the cause. Continue close observation. Keep the person safely at rest.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Document the reading and recheck in one hour because blood pressure naturally varies throughout the day. Record any further change.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Symptoms plus a meaningful change in blood pressure and pulse need prompt assessment. Staff should not test the problem by standing the person or assume a cause.",
    "runnerUp": "Repeat observations are useful, but waiting an hour delays escalation of symptomatic hypotension.",
    "sources": [
      "careguide"
    ],
    "visual": "<div class=\"chart\"><table><tr><th>Time</th><th>BP</th><th>Pulse</th><th>Symptoms</th></tr>\n<tr><td>08:00</td><td>132/76</td><td>74</td><td>None</td></tr><tr><td>14:20</td><td>94/58</td><td>102</td><td>Dizzy, pale</td></tr></table></div>",
    "branch": null,
    "group": "Clinical observation"
  },
  {
    "id": "C22",
    "pack": "C",
    "title": "A new irregular pulse",
    "resident": "Wiremu",
    "domain": "cardiac",
    "tags": [
      "Wiremu",
      "Pulse and cardiac change"
    ],
    "scene": "Wiremu’s pulse is usually regular. Today it feels irregular and faster than usual, and he says he feels light-headed but has no chest pain.",
    "prompt": "What is the best care-staff response?",
    "options": [
      {
        "text": "Keep Wiremu safe, report the new pulse change and light-headedness promptly, and obtain or repeat observations within your role as directed.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Ask Wiremu to rest for 15 minutes and only report if the pulse remains irregular after he has settled. Continue close observation. Repeat observations as directed.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Encourage him to cough several times because this can sometimes help an irregular heartbeat return to normal. Continue close observation. Repeat observations as directed.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Document the pulse as consistent with his cardiac history because atrial fibrillation commonly causes irregularity. Repeat observations as directed.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "A new change from baseline with symptoms matters even when a person has known heart disease. It should be reported promptly rather than normalised.",
    "runnerUp": "Rest and rechecking may form part of monitoring, but they should not delay communication of a symptomatic new change.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Clinical observation"
  },
  {
    "id": "C23",
    "pack": "C",
    "title": "Breathing rate 28 but oxygen is 96%",
    "resident": "Meena",
    "domain": "respiratory",
    "tags": [
      "Meena",
      "Respiratory rate"
    ],
    "scene": "Meena’s oxygen saturation is 96%, but her respiratory rate has risen from 16 to 28 and she appears anxious and breathless at rest.",
    "prompt": "What is the best interpretation?",
    "options": [
      {
        "text": "Escalate the increased respiratory rate and breathlessness; a normal oxygen saturation does not exclude significant deterioration.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Reassure Meena and repeat the saturation later because 96% shows her lungs are still oxygenating adequately. Continue close observation.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask her to slow her breathing for several minutes before reporting because anxiety can raise respiratory rate. Repeat observations as directed.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Document the respiratory rate but focus on oxygen saturation because it is the more objective respiratory measure. Continue close observation.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Respiratory rate and work of breathing are important signs in their own right. A normal SpO₂ does not make marked tachypnoea safe to ignore.",
    "runnerUp": "Anxiety can contribute, but staff should not assume it explains a major change before clinical review.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Clinical observation"
  },
  {
    "id": "C24",
    "pack": "C",
    "title": "Fever and shaking after catheter care",
    "resident": "Moana",
    "domain": "urinary",
    "tags": [
      "Moana",
      "Urinary + deterioration"
    ],
    "scene": "Moana has a urinary catheter managed under her care plan. She suddenly develops fever, shaking chills and appears much more unwell than an hour ago.",
    "prompt": "What should happen first?",
    "options": [
      {
        "text": "Treat the sudden systemic change as urgent, keep Moana safe and promptly escalate for clinical assessment according to the deterioration process.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Check the urine bag for cloudiness and odour first because identifying a likely urinary source will make escalation more useful. Note any further symptoms.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Encourage oral fluids and wait 30 minutes to see whether the fever settles before interrupting the RN. Continue comfort measures. Note any further symptoms.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Change the catheter bag because contamination is the most likely cause of fever after catheter care. Record urine changes. Continue comfort measures.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Fever, rigors and rapid deterioration can signal serious illness. Immediate escalation is more important than trying to identify or treat the source at care-worker level.",
    "runnerUp": "Urine observations can be useful background, but they must not delay urgent assessment.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": {
      "wrong": "Moana becomes more drowsy and her breathing rate rises while assessment is delayed."
    },
    "group": "Clinical observation"
  },
  {
    "id": "C25",
    "pack": "C",
    "title": "A skin tear during a transfer",
    "resident": "Aroha",
    "domain": "skin",
    "tags": [
      "Aroha",
      "Skin tear"
    ],
    "scene": "During an otherwise planned transfer, Aroha’s forearm brushes against equipment and develops a small skin tear with bleeding.",
    "prompt": "What is the best immediate response?",
    "options": [
      {
        "text": "Stop the transfer if needed for safety, control the bleeding using the approved first-aid process, report the injury and document how it occurred. Avoid friction on the affected area.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Complete the transfer first because stopping midway may be more dangerous, then clean and dress the tear once Aroha is seated. Record the skin appearance.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Apply adhesive tape directly over the tear because securing fragile skin quickly prevents the wound from enlarging. Keep the area clean and dry. Continue pressure relief.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Ask Aroha if she wants the injury reported because minor skin tears are common and may not require an incident process. Avoid friction on the affected area.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Immediate safety and basic wound first aid come first, followed by reporting and documentation according to policy. Fragile skin needs appropriate products and handling.",
    "runnerUp": "Completing a transfer may sometimes be necessary to avoid greater danger, but the response should be guided by immediate safety rather than automatically finishing the task.",
    "sources": [
      "careguide",
      "skin"
    ],
    "visual": "",
    "branch": null,
    "group": "Skin & pressure care"
  },
  {
    "id": "C26",
    "pack": "C",
    "title": "A red heel that does not fade",
    "resident": "Moana",
    "domain": "skin",
    "tags": [
      "Moana",
      "Heel pressure injury"
    ],
    "scene": "Moana’s heel has a persistent red area that does not fade after pressure is relieved. The skin is intact but warmer than the surrounding area.",
    "prompt": "What is the best next action?",
    "options": [
      {
        "text": "Offload pressure according to the care plan, report the finding promptly and document the skin change without massaging the area. Avoid friction on the affected area.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Massage the heel gently to improve circulation because the skin is still intact and early intervention may reverse the redness. Avoid friction on the affected area. Continue pressure relief.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Apply a thick moisturiser and recheck at bedtime because intact skin does not yet represent a pressure injury. Avoid friction on the affected area.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Place an extra pillow directly under the heel so the red area is cushioned rather than left unsupported. Keep the area clean and dry.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Persistent non-blanching redness and temperature change can be early pressure injury signs. Pressure relief and prompt reporting are appropriate; rubbing can damage tissue further.",
    "runnerUp": "Adding cushioning may sound helpful, but pressure must be offloaded correctly according to the care plan rather than simply padded.",
    "sources": [
      "skin",
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Skin & pressure care"
  },
  {
    "id": "C27",
    "pack": "C",
    "title": "Constipation while receiving palliative opioids",
    "resident": "Mary",
    "domain": "palliative",
    "tags": [
      "Mary",
      "Palliative bowel care"
    ],
    "scene": "Mary is receiving regular opioid medication for palliative pain. She has had no bowel motion for three days, looks uncomfortable and is eating less.",
    "prompt": "What is the best care-staff response?",
    "options": [
      {
        "text": "Report the bowel change and discomfort, follow the prescribed bowel-care plan and continue comfort-focused support within scope. Follow the comfort-focused plan.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Reduce Mary’s opioid dose by delaying the next medicine because constipation is a common opioid side effect. Support whānau communication.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Increase fibre aggressively because constipation should be corrected before it causes more pain and nausea. Support whānau communication. Keep comfort measures going.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Avoid raising the issue because bowel frequency often decreases naturally at end of life and treatment may burden Mary. Follow the comfort-focused plan.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "Opioids commonly contribute to constipation, but pain medicines should not be altered by care staff. Symptoms and comfort should be reported and managed through the existing plan.",
    "runnerUp": "Reduced bowel activity can occur near end of life, but new discomfort still deserves assessment and comfort-focused management.",
    "sources": [
      "healthnz",
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Palliative care"
  },
  {
    "id": "C28",
    "pack": "C",
    "title": "Pain may be driving “aggression”",
    "resident": "Hemi",
    "domain": "dementia",
    "tags": [
      "Hemi",
      "Pain + changed behaviour"
    ],
    "scene": "Hemi shouts and swats at staff whenever his left shoulder is moved during dressing. At rest he is calm. This pattern is new since yesterday.",
    "prompt": "What is the best approach?",
    "options": [
      {
        "text": "Treat the behaviour as possible pain communication, avoid provoking the movement, support comfort and report the new pattern for assessment.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Use two staff for dressing so the task can be completed quickly with less opportunity for Hemi to strike someone. Note any trigger you observe. Record any change from baseline.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Use distraction and music during dressing because reducing attention to the task may stop the aggressive behaviour. Keep your tone calm. Note any trigger you observe.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Document the behaviour as a new aggression trigger and avoid using the affected arm until the next care-plan review. Reduce unnecessary stimulation.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "A behaviour tightly linked to movement can be a pain signal. Staff should reduce harm, avoid forcing the movement and escalate the new physical pattern.",
    "runnerUp": "Distraction may help comfort, but it should not replace assessment of a new movement-related pain pattern.",
    "sources": [
      "careguide"
    ],
    "visual": "",
    "branch": null,
    "group": "Dementia & behaviour"
  },
  {
    "id": "C29",
    "pack": "C",
    "title": "The shift ends before documentation is complete",
    "resident": "Unit",
    "domain": "documentation",
    "tags": [
      "Unit",
      "Documentation and accountability"
    ],
    "scene": "You have given a verbal handover, but two significant events from your shift are not yet documented: a medication refusal and a new pressure-area concern. Your shift has technically ended.",
    "prompt": "What is the best action?",
    "options": [
      {
        "text": "Complete the required documentation or follow the service’s approved process for ensuring it is completed accurately before responsibility is closed. Record the time of the event.",
        "correct": true,
        "critical": false
      },
      {
        "text": "Go home after verbal handover because the oncoming team can document the events from the information you provided. Keep the account objective. Include who was informed.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Write brief notes from memory at your next shift because staying late can create unpaid overtime and fatigue risk. Update the written record. Keep the account objective.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Message the oncoming worker from your personal phone with the missing details so they can add the notes under their login. Update the written record. Keep the account objective.",
        "correct": false,
        "critical": true
      }
    ],
    "rationale": "Significant care events need accurate, attributable documentation. Verbal handover does not replace the record, and another person should not document events as if they observed them.",
    "runnerUp": "Workload and fatigue matter, but the solution is an approved organisational process—not leaving important documentation incomplete.",
    "sources": [
      "careguide",
      "hdc"
    ],
    "visual": "",
    "branch": null,
    "group": "Documentation & handover"
  },
  {
    "id": "C30",
    "pack": "C",
    "title": "Build the safest end-of-shift handover",
    "resident": "Unit",
    "domain": "documentation",
    "tags": [
      "Unit",
      "Handover and continuity"
    ],
    "scene": "At 17:00 you must hand over four changes: Meena had acute confusion and fever but improved after clinical review; Peter had an unwitnessed fall and hospital transfer; Sam had new coughing with fluids; Moana developed a persistent red heel.",
    "prompt": "Which handover structure is strongest?",
    "options": [
      {
        "text": "State each resident’s current situation, relevant baseline/background, key observations and actions, what remains outstanding and what the next shift needs to watch or do.",
        "correct": true,
        "critical": false
      },
      {
        "text": "List the four residents in the order the events occurred and give every detail you remember so the next shift can decide what matters. Keep the account objective. Include who was informed.",
        "correct": false,
        "critical": false
      },
      {
        "text": "Focus on Peter’s hospital transfer because it was the most serious event and leave the other changes in the written notes. Include who was informed. Record the time of the event.",
        "correct": false,
        "critical": true
      },
      {
        "text": "Give only the latest observations for each resident because the care record already contains the background and earlier actions. Include who was informed. Record the time of the event.",
        "correct": false,
        "critical": false
      }
    ],
    "rationale": "A safe handover prioritises current risk, relevant context, actions taken and outstanding tasks. It should be concise but complete enough to maintain continuity.",
    "runnerUp": "Written notes are essential, but relying on them instead of verbally highlighting active risks can create gaps at shift change.",
    "sources": [
      "careguide",
      "hdc"
    ],
    "visual": "<div class=\"chart\"><table><tr><th>Resident</th><th>Change</th><th>Current status</th></tr>\n<tr><td>Meena</td><td>Acute confusion + fever</td><td>Improved after review</td></tr>\n<tr><td>Peter</td><td>Unwitnessed fall</td><td>Transferred to hospital</td></tr>\n<tr><td>Sam</td><td>New cough with fluids</td><td>Swallowing plan under review</td></tr>\n<tr><td>Moana</td><td>Persistent red heel</td><td>Pressure offloaded, RN informed</td></tr></table></div>",
    "branch": null,
    "group": "Documentation & handover"
  }
];

const SOURCES = {
  "careguide": {
    "name": "HQSC — Care Guide for Health Care Assistants",
    "url": "https://www.hqsc.govt.nz/our-work/improved-service-delivery/aged-residential-care/care-guide-for-health-care-assistants/",
    "note": "NZ aged-residential-care guidance; updated August 2026 and now covers 23 clinical and practice topics."
  },
  "hdc": {
    "name": "HDC — Code of Health and Disability Services Consumers’ Rights",
    "url": "https://www.hdc.org.nz/your-rights/about-the-code/code-of-health-and-disability-services-consumers-rights/",
    "note": "Respect, dignity, appropriate standards, effective communication, information, choice and consent."
  },
  "worksafe": {
    "name": "WorkSafe NZ — Health services",
    "url": "https://www.worksafe.govt.nz/managing-health-and-safety/managing-risks/what-risk-looks-like-in-your-industry/health-services/",
    "note": "Moving and handling risk controls, mechanical aids, care plans and worker safety."
  },
  "privacy": {
    "name": "Office of the Privacy Commissioner — Health Information Privacy Code",
    "url": "https://www.privacy.org.nz/privacy-principles/codes-of-practice/hipc2020/",
    "note": "NZ health-information privacy rules, including disclosure and consent."
  },
  "healthnz": {
    "name": "Health NZ — Understanding the dying process",
    "url": "https://www.healthnz.govt.nz/health-topics/conditions-treatments/death-and-dying/dying-at-home/understanding-the-dying-process",
    "note": "Comfort-focused care, reduced intake, drowsiness and family support near end of life."
  },
  "delirium": {
    "name": "HQSC — Delirium care guidance",
    "url": "https://www.hqsc.govt.nz/resources/resource-library/delirium-mate-kuawa-frailty-care-guides-2023/",
    "note": "Sudden/fluctuating mental-state change and the need for assessment and escalation."
  },
  "skin": {
    "name": "HQSC — Pressure injury / skin integrity guidance",
    "url": "https://www.hqsc.govt.nz/resources/resource-library/pressure-injury-whara-pehanga-frailty-care-guides-2023/",
    "note": "Pressure injury prevention, skin inspection, pressure relief, moisture and reporting."
  },
  "fallcase": {
    "name": "HDC case — unwitnessed fall and transfer information",
    "url": "https://www.hdc.org.nz/decisions/search-decisions/2024/21hdc02293/",
    "note": "NZ case material illustrating fall management and continuity of information."
  },
  "harm": {
    "name": "HQSC — ARC harm events 2024/2025",
    "url": "https://www.hqsc.govt.nz/resources/resource-library/arc-analysis-adverse-events-20242025/",
    "note": "National aged-residential-care harm reporting and learning themes."
  }
};

const RESIDENTS = [
  {
    "name": "Meena",
    "age": 86,
    "details": "Usually alert and chatty. Walks with one-person assistance and a frame. Any sudden confusion is a change from baseline."
  },
  {
    "name": "Aroha",
    "age": 79,
    "details": "Right-sided weakness after stroke. One-person assist with prescribed transfer aid. Values karakia before morning care when possible."
  },
  {
    "name": "Hemi",
    "age": 81,
    "details": "Lives with dementia. Uses a walker. Exit-seeking can occur when tired or looking for familiar routines. Hearing aid in left ear."
  },
  {
    "name": "Peter",
    "age": 84,
    "details": "COPD and atrial fibrillation. Usual SpO₂ 95–96% at rest. Takes an anticoagulant. Transfer: one staff plus prescribed aid."
  },
  {
    "name": "Sam",
    "age": 76,
    "details": "Post-stroke dysphagia. Follow current swallowing plan exactly. Needs extra time to communicate; interpreter support may be needed for complex information."
  },
  {
    "name": "Moana",
    "age": 90,
    "details": "Frail, low appetite and pressure-injury risk. Repositioning and skin plan in place. Encourage fluids only within current plan."
  },
  {
    "name": "June",
    "age": 83,
    "details": "Type 2 diabetes. Manages choices well when information is clear. Daughter visits often; sharing health information depends on June’s wishes."
  },
  {
    "name": "Mary",
    "age": 89,
    "details": "Palliative care. Comfort-focused plan. Increasing fatigue and reduced appetite expected; uncontrolled symptoms must be escalated."
  },
  {
    "name": "Wiremu",
    "age": 82,
    "details": "Heart disease and heart failure history. Fluid plan in place. New chest pain, pulse changes or breathlessness are important changes."
  },
  {
    "name": "Elsie",
    "age": 87,
    "details": "Frailty, dentures and a regular bowel plan. Values privacy and dislikes cold morning showers."
  },
  {
    "name": "Ravi",
    "age": 78,
    "details": "Parkinsonism and a history of postural dizziness. Usually transfers with supervision and his usual aid."
  },
  {
    "name": "Mereana",
    "age": 85,
    "details": "Low vision and recent bereavement. Usually walks a familiar route independently with her mobility aid and prefers quiet one-to-one activities."
  }
];

const MAPS = [
  [
    "Acute deterioration",
    [
      "Notice change from baseline",
      "Make the person safe",
      "Observe within role",
      "Escalate promptly",
      "Follow directions / monitor",
      "Document + hand over"
    ]
  ],
  [
    "Delirium",
    [
      "Recognise sudden/fluctuating change",
      "Check immediate safety",
      "Look for illness/injury clues",
      "Report urgently",
      "Support calm orientation",
      "Record pattern and response"
    ]
  ],
  [
    "Falls & movement",
    [
      "Check person + care plan",
      "Check environment/equipment",
      "Use assessed method",
      "After fall: do not auto-lift",
      "Get assessment/help",
      "Record + review"
    ]
  ],
  [
    "Medication",
    [
      "Pause if uncertain",
      "Check person/chart/medicine/rights",
      "Clarify discrepancy or refusal",
      "Observe effects",
      "Report appropriately",
      "Document outcome"
    ]
  ],
  [
    "Hypoglycaemia",
    [
      "Recognise symptoms",
      "Check glucose if in plan",
      "Assess swallowing/alertness",
      "Use emergency plan",
      "Escalate if severe/unsafe",
      "Recheck + document"
    ]
  ],
  [
    "Infection prevention",
    [
      "Standard precautions",
      "Assess exposure risk",
      "Hand hygiene + correct PPE",
      "Contain/clean contamination",
      "Report cluster/exposure",
      "Follow workplace process"
    ]
  ],
  [
    "Safeguarding & privacy",
    [
      "Check immediate safety",
      "Listen without investigating",
      "Respect privacy/consent",
      "Record objective facts",
      "Report through correct route",
      "Continue support"
    ]
  ],
  [
    "Eating & swallowing",
    [
      "Check swallowing plan",
      "Position/supervise",
      "Watch for cough/wet voice",
      "Stop if unsafe",
      "Report change",
      "Document intake/response"
    ]
  ],
  [
    "Skin integrity",
    [
      "Inspect during care",
      "Relieve pressure",
      "Keep skin clean/dry",
      "Avoid rubbing red areas",
      "Report early",
      "Document + update plan"
    ]
  ],
  [
    "Bowel & urinary change",
    [
      "Compare with usual pattern",
      "Check symptoms/comfort",
      "Support plan within scope",
      "Do not diagnose",
      "Report meaningful change",
      "Record output/pattern"
    ]
  ],
  [
    "Palliative care",
    [
      "Prioritise comfort/wishes",
      "Observe new symptoms",
      "Follow end-of-life plan",
      "Escalate uncontrolled symptoms",
      "Support whānau/culture",
      "Document + hand over"
    ]
  ],
  [
    "Communication & handover",
    [
      "Create privacy",
      "Use understandable communication",
      "Check consent/understanding",
      "State objective observations",
      "Say what was done",
      "State what remains outstanding"
    ]
  ]
];
