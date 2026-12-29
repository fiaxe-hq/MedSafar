import type { Post } from "@/content/types";

/**
 * Blog posts taken off the website on 28 December 2026. Nothing uses this
 * file, so none of it shows on the site. To bring a post back, move its whole
 * { ... } block into the `posts` list in data/posts.ts.
 */
export const archivedPosts: Post[] = [
  {
    slug: "india-medical-visa-guide",
    title: "Medical visa for India: how to apply, what it costs and how long you can stay",
    date: "2026-12-11",
    category: "travel",
    author: "Med Safar",
    summary:
      "Most patients coming to India for treatment can apply online for an e-Medical visa in a few days. Here is who can get one, the papers you need, how long it lasts and what to do if treatment takes longer.",
    body: [
      "Before you can be treated in India, you need a visa. For most people it is simple: India has an e-Medical visa that you apply for online, and a family member can travel with you on an e-Medical Attendant visa.",
      "What is the e-Medical visa? It is an electronic visa for people travelling to India for medical treatment. Citizens of most countries can apply. There is no visit to an embassy: you fill in the form on the Indian government's official e-Visa website, upload your papers, pay the fee and receive the approval by email.",
      "How long does it last? The e-Medical visa allows up to three entries and a stay of up to 60 days from the day you first arrive. Three entries matter for patients: you can come for tests, go home, and come back for the operation, or return for a check-up.",
      "Can my family come with me? Yes. Up to two people can travel with you on e-Medical Attendant visas, linked to your visa. They are usually close family. Apply for theirs at the same time as yours.",
      "What papers do you need? A passport valid for at least six months from the day you arrive, with at least two blank pages. A recent photo with a plain white background. A scan of the passport page with your photo. And a letter from the hospital in India on its letterhead, saying what treatment you need. Med Safar asks the hospital for this letter as soon as you have chosen your plan.",
      "When should you apply? At least four days before you fly, and earlier if you can. Approval usually comes within a few working days, but it is better not to book a flight you cannot change until the approval email has arrived. Print it and carry it with you: the airline and the immigration officer in India will ask to see it.",
      "How much does it cost? The fee depends on your nationality and is shown on the official website when you apply. Pay only on the official government website. Other websites that look official charge extra and are not needed.",
      "What if treatment takes longer than 60 days? Some treatments, such as a bone marrow transplant, a liver transplant or long cancer treatment, can take more than two months. In that case there are two options. You can apply for a regular Medical visa at the Indian embassy or consulate in your country, which can be given for the length of treatment. Or, once you are in India, the hospital can support a request to extend your stay through the government's e-FRRO website. Tell us early if your treatment may run long, so we plan the right visa from the start.",
      "Rules change from time to time, and some nationalities have different rules. Always check the official website before you apply, and ask us if anything is unclear. Med Safar arranges the hospital's invitation letter and checks your papers before you apply.",
    ],
    sources: [
      { label: "Government of India: e-Visa (official application website)", href: "https://indianvisaonline.gov.in/evisa/" },
      { label: "Bureau of Immigration, India: e-FRRO (visa extension)", href: "https://indianfrro.gov.in/eservices/" },
    ],
    faq: [
      {
        question: "How long does an Indian e-Medical visa take?",
        answer:
          "Approval usually comes by email within a few working days. Apply at least four days before you travel, and do not book a fixed flight until the approval has arrived.",
      },
      {
        question: "How long can I stay in India on an e-Medical visa?",
        answer:
          "Up to 60 days from your first arrival, with up to three entries. If treatment takes longer, you can apply for a regular Medical visa at an Indian embassy or extend your stay in India through the e-FRRO website.",
      },
      {
        question: "Can a family member come with me?",
        answer: "Yes. Up to two people can travel with you on e-Medical Attendant visas linked to your own visa.",
      },
      {
        question: "Do I need a letter from the hospital?",
        answer:
          "Yes. The application asks for a letter from the hospital in India saying what treatment you need. Med Safar arranges this letter for you at no charge.",
      },
    ],
    treatments: [],
    hospitals: [],
  },
  {
    slug: "cost-of-treatment-in-india",
    title: "How much does treatment in India cost? Real package prices from a Mumbai hospital",
    date: "2026-12-08",
    category: "guides",
    author: "Med Safar",
    summary:
      "Heart surgery, joint replacement, transplants and spine surgery: the package prices one of our partner hospitals in Mumbai gives international patients, in US dollars, and what a package does and does not cover.",
    body: [
      "Patients writing to us from Nigeria, Kenya, Iraq, Uzbekistan and other countries almost always ask the same thing first: how much will it cost? It is the right question. So rather than give vague ranges, here are the package prices that Nanavati Max Super Speciality Hospital in Mumbai, one of the hospitals we work with, gives to international patients. All prices are in US dollars.",
      "What is a package price? It is a fixed price for an operation and a set number of days in hospital. The hospital writes the stay as intensive care days plus ward days, so \"1+4\" means one day in intensive care and four on the ward. If you stay within the package, you pay the package price.",
      "Heart: angiography US$400. Angioplasty with one stent US$4,355, with two stents US$5,460. Heart bypass surgery (CABG) US$5,500 for a low-risk patient and US$7,000 for a high-risk patient. Heart valve replacement from US$8,000 with a mechanical valve, and US$9,500 with a tissue valve.",
      "Joints: total knee replacement US$5,500 for one knee and US$8,000 for both. Total hip replacement US$6,200 for one hip and US$9,500 for both.",
      "Spine and brain: microdiscectomy or laminectomy US$4,500. Anterior cervical discectomy and fusion (ACDF) US$5,000. Spinal fusion of up to two levels US$8,200. Craniotomy US$5,000.",
      "Transplants: kidney transplant US$13,000, or US$16,000 done robotically. Liver transplant US$26,500 for an adult (US$22,500 for patients from CIS countries) and US$20,500 for a child under 15. Bone marrow transplant from US$17,600 using the patient's own cells, and from US$29,400 using a matched donor's cells.",
      "What is usually not in the package? Tests and consultations before admission, any days beyond the package, treatment of complications, medicines to take home, and the donor's tests and surgery in a transplant, unless the estimate says otherwise. Your flights, visa, hotel or apartment after discharge, food and local travel are also separate. Your written estimate lists exactly what is included for your case.",
      "Why do prices differ from patient to patient? Because your reports decide the plan. A second health problem, a more complex operation or a longer stay changes the cost. That is why we send your reports to the hospital first and ask for a written estimate for you, rather than quoting a number blind.",
      "How does this compare with treatment at home? Ask for a written price from a hospital in your own country, then compare it with our estimate plus flights, visa and your stay in India. The medical opinion and the written estimate from Med Safar are free, so you can compare before you decide anything.",
    ],
    sources: [
      {
        label: "Nanavati Max Super Speciality Hospital: international patient package prices (on Med Safar)",
        href: "https://medsafar.com/hospitals/nanavati-max",
      },
    ],
    faq: [
      {
        question: "How much does a knee replacement cost in India?",
        answer:
          "At Nanavati Max Super Speciality Hospital in Mumbai, the package price for international patients is US$5,500 for one knee and US$8,000 for both knees, including the hospital stay set in the package.",
      },
      {
        question: "How much does heart bypass surgery cost in India?",
        answer:
          "At Nanavati Max in Mumbai, the CABG package is US$5,500 for a low-risk patient and US$7,000 for a high-risk patient, including the intensive care and ward days set in the package.",
      },
      {
        question: "How much does a kidney transplant cost in India?",
        answer:
          "The package at Nanavati Max in Mumbai is US$13,000, or US$16,000 for a robotic transplant. Plan for about 4 to 6 weeks in India in total.",
      },
      {
        question: "Is the package price the final cost?",
        answer:
          "It is the price for the operation and the hospital stay set in the package. Tests before admission, extra days, complications and medicines to take home can cost more. Your written estimate lists what is included.",
      },
    ],
    treatments: ["knee-replacement", "hip-replacement", "heart-bypass-surgery", "angioplasty", "kidney-transplant", "liver-transplant"],
    hospitals: ["nanavati-max"],
  },
  {
    slug: "how-to-choose-a-hospital-in-india",
    title: "How to choose a hospital in India: JCI, NABH and the questions to ask",
    date: "2026-12-04",
    category: "guides",
    author: "Med Safar",
    summary:
      "India has world-class hospitals and ordinary ones. Here is what JCI and NABH accreditation mean, and seven questions to ask before you choose where to be treated.",
    body: [
      "India has some of the busiest and best-equipped hospitals in the world. It also has small clinics that are not set up for complex surgery or for patients from abroad. Choosing well is the most important decision you will make, so here is how to tell them apart.",
      "What does JCI accreditation mean? JCI is Joint Commission International, a US-based body that inspects hospitals around the world against the same standards for patient safety, infection control and quality of care. A JCI-accredited hospital has passed a detailed outside inspection and is checked again every few years.",
      "What does NABH accreditation mean? NABH is the National Accreditation Board for Hospitals and Healthcare Providers, India's own national standard, set up under the Quality Council of India. It covers the same ground: safety, infection control, staff training and patients' rights. Many of India's leading hospitals hold both JCI and NABH. You may also see NABL, which accredits a hospital's laboratories, so you can trust the test results.",
      "Accreditation is the starting line, not the finish. It tells you the hospital meets a standard. It does not tell you whether it is the right hospital for your operation. For that, ask these seven questions.",
      "One: how often does the surgeon do this operation? Experience matters most in complex surgery such as transplants, heart surgery and spine surgery. Two: is there a full intensive care unit on site, with doctors present day and night? Three: does the hospital have an international patient desk, and can it provide an interpreter in your language?",
      "Four: will you receive a written estimate that lists what is included and what is not? Five: what happens, and who pays, if there is a complication or you need to stay longer? Six: who will look after you after you go home, and can your doctor in India review your progress by video call? Seven: can the hospital send the letter you need for your medical visa?",
      "How Med Safar chooses hospitals. We work only with multi-speciality hospitals in India with experienced doctors, several of them accredited. Wockhardt Hospitals in Mumbai Central and Mira Road are accredited by both JCI and NABH. Kenia Eye Hospital in Mumbai is NABH accredited. Wockhardt in Nagpur and Rajkot are NABH accredited. Nanavati Max Super Speciality Hospital in Mumbai has NABL-accredited laboratories and has carried out rare operations such as a double hand transplant.",
      "Send us your reports and we will suggest the hospitals that suit your case, explain why, and get a written estimate from each, so you can compare like with like. The opinion and the estimates are free.",
    ],
    sources: [
      { label: "Joint Commission International (JCI)", href: "https://www.jointcommissioninternational.org/" },
      { label: "National Accreditation Board for Hospitals and Healthcare Providers (NABH)", href: "https://nabh.co/" },
      { label: "National Accreditation Board for Testing and Calibration Laboratories (NABL)", href: "https://nabl-india.org/" },
    ],
    faq: [
      {
        question: "What is the difference between JCI and NABH?",
        answer:
          "JCI is an international accreditation from the US-based Joint Commission International. NABH is India's national accreditation for hospitals. Both inspect safety, infection control and quality of care, and many leading Indian hospitals hold both.",
      },
      {
        question: "Which hospitals in India are JCI accredited?",
        answer:
          "Many large hospitals in Indian cities are. Among Med Safar's partners, Wockhardt Hospitals in Mumbai Central and Mira Road are accredited by both JCI and NABH.",
      },
      {
        question: "Is it safe to have surgery in India?",
        answer:
          "At an accredited multi-speciality hospital with an experienced surgeon, standards are comparable to good hospitals elsewhere. Choose the hospital carefully, ask for a written estimate, and plan your follow-up care before you travel.",
      },
    ],
    treatments: [],
    hospitals: ["wockhardt-mumbai-central", "wockhardt-mira-road", "kenia-eye"],
  },
  {
    slug: "kidney-transplant-in-india-for-foreign-patients",
    title: "Kidney transplant in India for patients from abroad: donor rules, cost and time in India",
    date: "2026-12-01",
    category: "treatments",
    author: "Med Safar",
    summary:
      "Who can be your donor, the papers the hospital needs, what the operation costs and how long you and your donor will need to stay in India.",
    body: [
      "Dialysis keeps a person with kidney failure alive, but a transplant can give back a near-normal life. Here is what a patient from abroad needs to know about having a kidney transplant in India.",
      "Who can be the donor? For patients from abroad, the donor is normally a living close relative: a husband or wife, a parent, a child, a brother or sister, or a grandparent or grandchild. Indian law does not allow an Indian donor to give a kidney to a patient from abroad unless they are close relatives. Any other donor needs special approval from the authorisation committee, so ask us before you make plans.",
      "Who checks this? Every transplant from a living donor is reviewed by an authorisation committee at the hospital or in the state before it can go ahead. For patients from abroad, the committee asks for proof of the relationship, usually certified by your country's embassy in India or by your government, and it meets the patient and the donor in person. In some cases a DNA test is used to confirm the relationship. Med Safar tells you the exact list of papers for your country before you travel, because missing papers are the most common reason for delay.",
      "What if our blood groups do not match? A transplant across blood groups is sometimes possible with extra treatment before the operation. Some hospitals also offer a swap (paired) transplant with another family, but this may not be open to patients from abroad, so ask first. The transplant team decides after testing you both.",
      "How much does it cost? At Nanavati Max Super Speciality Hospital in Mumbai, one of the hospitals we work with, the package price for a kidney transplant is US$13,000, or US$16,000 for a robotic transplant. The package covers about 8 days in hospital: 3 in intensive care and 5 on the ward. Tests before the operation, the donor's work-up, extra days and medicines to take home can add to this, and your written estimate lists them.",
      "How long will you be in India? Plan for about 4 to 6 weeks after the operation. In the first weeks the team checks your blood often and adjusts the medicines that stop your body rejecting the new kidney. Add a week or two before the operation for tests and the committee's review. The donor usually leaves hospital within a few days and returns to light activity within a few weeks.",
      "What happens after you go home? You will take anti-rejection medicines every day, for as long as the kidney works, and have regular blood tests. Your doctor in India can review the results with your doctor at home. Med Safar stays in touch after you return, to help arrange those reviews.",
      "If you or a family member is on dialysis or has been told a transplant is needed, send us the latest reports. A transplant team will tell you whether a transplant is possible and what it will cost. The opinion is free.",
    ],
    sources: [
      { label: "National Organ and Tissue Transplant Organisation (NOTTO), Government of India", href: "https://notto.mohfw.gov.in/" },
      {
        label: "Nanavati Max Super Speciality Hospital: kidney transplant package price (on Med Safar)",
        href: "https://medsafar.com/hospitals/nanavati-max",
      },
    ],
    faq: [
      {
        question: "Can a foreigner get a kidney transplant in India?",
        answer:
          "Yes, with a living donor who is a close relative. The hospital's authorisation committee checks the relationship and the papers, usually certified by your embassy, before the transplant.",
      },
      {
        question: "How much does a kidney transplant cost in India?",
        answer:
          "At Nanavati Max Super Speciality Hospital in Mumbai the package price is US$13,000, or US$16,000 for a robotic transplant, for about 8 days in hospital.",
      },
      {
        question: "How long do I need to stay in India for a kidney transplant?",
        answer:
          "Usually about 4 to 6 weeks after the operation, plus a week or two before it for tests and the committee's review.",
      },
      {
        question: "Can a friend donate a kidney to me in India?",
        answer:
          "Not if your friend is Indian: the law does not allow it for a patient from abroad. If your friend is from another country, the authorisation committee has to give special approval first, so plan on a close relative as the donor.",
      },
    ],
    treatments: ["kidney-transplant", "dialysis"],
    hospitals: ["nanavati-max"],
  },
  {
    slug: "bilateral-hand-transplant-nanavati-max",
    title: "Double hand transplant in India: how an 18-year-old got both hands back",
    date: "2026-10-05",
    category: "cases",
    author: "Med Safar",
    summary:
      "A double hand transplant is a rare and complex operation. This is how a team in Mumbai did one for a young farmer, and what a patient from abroad should know before asking about it.",
    body: [
      "At Med Safar, people who have lost a hand or an arm ask us two things: is a hand transplant really done in India, and what does it involve? A case from January 2026 at Nanavati Max Super Speciality Hospital in Mumbai, one of the hospitals we work with, answers both.",
      "The patient was 18, the son of a farmer in Gujarat. In January 2024, farm machinery crushed both of his hands. The injury was too severe to repair, and both hands were amputated.",
      "Who can have a hand transplant? Not everyone who has lost a hand. Doctors first check the patient's body, immune system and state of mind, because new hands mean medicine every day and months of therapy. He was found suitable. Then came the wait: donor hands are rare and have to match closely. His wait lasted 13 months.",
      "The match came in January 2026. The family of a 50-year-old woman who had died in Surat agreed to donate her organs. Her lungs, liver and corneas went to patients in Mumbai and Surat, and her hands went to him. Teams in Gujarat and Maharashtra worked together to bring the hands to Mumbai in the short time in which they can be used.",
      "The surgery ran through the night of 9 to 10 January 2026 and took 13 hours. Dr Nilesh Satbhai, Director of Plastic, Reconstructive Microsurgery and Hand Transplantation, led it. Step by step, the team fixed the bones, joined the arteries and veins, repaired the tendons, connected the nerves and closed the skin. Blood flowed into both hands as soon as the vessels were joined. It was the first double (bilateral) hand transplant at Nanavati Max.",
      "Why is a hand transplant harder than an organ transplant? A hand is not one kind of tissue. Skin, muscle, tendon, bone, blood vessels and nerves are all moved together, and skin is the tissue the body is most likely to reject. So the care after the operation counts as much as the operation: medicine to stop rejection, a close watch on the blood supply, protection from infection, and rehabilitation that starts early.",
      "What can a transplanted hand do that a prosthetic hand cannot? When it works, it can bring back feeling and coordinated movement. Simple movements usually start within weeks. Feeling and finer control come back slowly, over one to two years, as the nerves grow.",
      "If you are thinking of travelling to India for this, plan for a long stay: usually about 3 to 4 weeks in hospital, then about 3 to 6 months in India for daily hand therapy. A suitable donor has to be found, so there is usually a waiting period, and the anti-rejection medicine is for life.",
      "If you or someone in your family has lost a hand or an arm, send us the medical reports. We will put them in front of a hand surgeon, who will tell you whether a transplant or a reconstruction could help. The opinion is free.",
    ],
    picture: {
      src: "/photos/blog/hand-transplant-team.jpg",
      alt: "The patient with the doctors, nurses and staff of Nanavati Max Super Speciality Hospital who cared for him",
      pending: false,
    },
    sources: [
      {
        label: "Max Healthcare: Bilateral hand transplantation from female donor to male recipient",
        href: "https://www.maxhealthcare.in/rare-case/bilateral-hand-transplantation-from-female-donor-to-male-recipient",
      },
    ],
    treatments: ["hand-transplant"],
    hospitals: ["nanavati-max"],
  },
  {
    slug: "thumb-reconstruction-toddler-nanavati-max",
    title: "Born without a thumb: how toe-to-thumb surgery in India gave a toddler her grip",
    date: "2026-10-05",
    category: "cases",
    author: "Med Safar",
    summary:
      "A girl born without a working thumb on either hand can now grip and hold, after two operations in Mumbai. Here is what the surgeons did, and why parents should ask about surgery early.",
    body: [
      "Parents write to Med Safar about children born with a missing or very small thumb, and the first question is always the same: can it be put right? This case from Nanavati Max Super Speciality Hospital in Mumbai, one of the hospitals we work with, shows what can be done.",
      "A little girl was born with no thumb on her left hand, and a right thumb too underdeveloped to use. Without a working thumb, a child struggles to learn to grasp, pinch and hold things.",
      "Dr Nilesh G Satbhai, Director of Plastic, Reconstructive Microsurgery and Hand Transplantation, and his team planned two operations, one for each hand. Two things made the work delicate. A baby's blood vessels and nerves are tiny. And because both hands were affected, both operations had to succeed.",
      "The right hand came first, in December 2025. The surgeons steadied the weak thumb and moved a muscle from her palm, so the thumb could turn and touch the other fingers. Within weeks she began to use it.",
      "The left hand followed in February 2026. There was no thumb to repair, so the team built one, in an operation known as a toe-to-thumb transfer. They moved the second toe of her left foot to her hand and joined its blood vessels, nerves and tendons under the microscope. They also rebuilt the foot, so it keeps working normally.",
      "At 13 months old, she can hold her parents' fingers.",
      "Timing matters. Surgery like this works best early, while a child is still learning to use their hands. If your child was born with a hand difference, it is worth asking a specialist sooner rather than later.",
      "Send us photos of your child's hands and any reports you have. We will show them to a hand surgeon, who will advise what can be done and when. The opinion is free.",
    ],
    sources: [
      {
        label: "mid-day: report by Ritika Gondhalekar",
        href: "https://www.instagram.com/p/DXJfKjAjLAs/",
      },
      {
        label: "Nanavati Max Super Speciality Hospital on Instagram",
        href: "https://www.instagram.com/reel/DXx4Q4ylXSA/",
      },
    ],
    treatments: [],
    hospitals: ["nanavati-max"],
  },
];
