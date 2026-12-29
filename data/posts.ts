import type { Post, PostCategory } from "@/content/types";

/**
 * Blog posts. The starting point: changes made in /admin are laid over
 * these (lib/content.ts), so an edit there wins over this file.
 * Read them through lib/catalog.ts, never directly.
 *
 * Every post is written in Med Safar's own words, from the sources it lists:
 * the facts come from the source, the telling is ours. Patients are not named.
 */

export const postCategories: PostCategory[] = [
  { slug: "cases", name: "Patient Cases" },
  { slug: "guides", name: "Guides" },
  { slug: "treatments", name: "Treatments" },
  { slug: "travel", name: "Travel" },
];

export const posts: Post[] = [
  {
    slug: "liver-cancer-treatment-in-india",
    title: "Liver Cancer Treatment in India: Cost and Options for Patients From Abroad",
    date: "2026-12-29",
    category: "treatments",
    author: "Med Safar",
    summary:
      "Liver cancer treatment in India explained for patients from abroad: your options by stage, the cost, the visa and what to ask a hospital before you travel.",
    body: [
      "Liver cancer treatment in India can mean surgery, ablation, TACE, medicines or a liver transplant. The right one depends mainly on two things: how far the cancer has spread, and how well your liver still works.",
      "= Can it be cured? | Sometimes, if it is found early\n= Liver transplant cost | Approximately US$26,500 at Nanavati Max in Mumbai, or approximately US$22,500 for patients from CIS countries (as of 29 December 2026) [1]\n= Other treatments | Priced for you after the hospital sees your scans\n= Time in hospital | From 1 night for ablation to about 21 days for a transplant [2][1]\n= For a transplant | Plan to bring a family member who can donate",
      "## Can liver cancer be cured?",
      "Sometimes, if it is found early. Surgery, a liver transplant and ablation all offer a chance of cure in early liver cancer. But only 10% to 23% of patients may be able to have surgery aimed at a cure [3].",
      "In studies of people whose cancer was found early, this many were alive five years later [3]:",
      "| Treatment | Alive after 5 years\n| Liver transplant | 44% to 78%\n| Surgery to remove part of the liver | 27% to 70%",
      "The ranges are wide because the stage of the cancer and the health of the liver matter so much. They cannot tell you what will happen in your case.",
      "This guide is about cancer that starts in the liver. The most common type is hepatocellular carcinoma, or HCC. Cancer that has spread to the liver from another organ needs its own plan.",
      "## What are the symptoms of liver cancer?",
      "Early liver cancer may cause no symptoms at all. Later signs can include [4]:",
      "- Yellow skin or eyes, dark urine or itchy skin\n- Losing weight or appetite without trying\n- Pain at the top right of the belly or in the right shoulder\n- A lump on the right side of the belly, or a very swollen belly\n- Feeling very tired or unwell",
      "> Other illnesses can cause these symptoms too. See a doctor near you quickly. Do not wait for a trip abroad.",
      "Long-term hepatitis B is the leading cause of liver cancer in Asia and Africa. The risk is also higher with hepatitis C, cirrhosis (scarring of the liver), heavy drinking, smoking and severe fatty liver disease. Aflatoxin raises it too. This is a poison from a mould that can grow on maize and nuts stored in hot, humid places [5].",
      "## What are the options for hepatocellular carcinoma treatment?",
      "Doctors look at the tumours, at how well your liver works and at how well you feel. Many use a system called BCLC. In simple terms [6]:",
      "| Stage | What it means | Usual treatment\n| Early | One tumour, or up to three of 3 cm or less | Surgery, ablation or a transplant\n| Intermediate | More tumours, but only in the liver | Often TACE. Sometimes a transplant or medicines\n| Advanced | Cancer in the blood vessels or outside the liver | Medicines that treat the whole body\n| Very poor liver function | The liver is failing and a transplant is not possible | Care for comfort and symptoms",
      "### Surgery",
      "[Liver resection, or hepatectomy](/treatments/hepatectomy), removes the part of the liver with the tumour. The rest takes over the work and may grow back [7]. It suits people whose cancer is in one area and whose liver still works well.",
      "### Liver transplant",
      "A [liver transplant](/treatments/liver-transplant) replaces the whole liver, so the cancer and the damaged liver go together. It is usually considered for one tumour under 5 cm, or two or three under 3 cm each [3]. The cancer must not have spread outside the liver [7].",
      "### Ablation",
      "[Tumour ablation](/treatments/tumour-ablation) destroys the tumour through a needle, usually with heat. It works best on tumours under 3 cm [3]. For tumours of 2 cm or less, survival is similar to surgery [6].",
      "### TACE (transarterial chemoembolization) and TARE",
      "Both [treat the tumour through its own blood supply](/treatments/liver-tumour-embolisation), using a thin tube passed into an artery. TACE delivers chemotherapy and blocks the artery. TARE delivers tiny radioactive beads. They are mostly used when surgery or ablation is not possible [7][8].",
      "### Medicines and radiation",
      "For advanced cancer, [immunotherapy and targeted medicines](/treatments/targeted-therapy-immunotherapy) are the main options. In a trial of 501 people, half of those given atezolizumab with bevacizumab lived longer than 19.2 months. With sorafenib, an older medicine, it was 13.4 months [3]. Focused radiation can treat some small tumours [3][8].",
      "## How much does liver cancer treatment cost in India?",
      "It depends on the treatment. We publish a price only when a hospital has given it to us. Today that is the liver transplant cost at Nanavati Max Super Speciality Hospital in Mumbai [1].",
      "| Treatment | Approximate price (as of 29 December 2026)\n| Liver transplant, adult | Approx. US$26,500\n| Liver transplant, adult from a CIS country | Approx. US$22,500\n| Surgery, ablation, TACE, TARE or medicines | Written estimate after the hospital sees your scans",
      "> These prices are approximate (as of 29 December 2026) and can change. Your final price is the one in the hospital's written estimate.",
      "The transplant package covers a 21-day hospital stay. Before you compare it with another quote, ask if these are included:",
      "- [ ] The donor's tests, surgery and hospital stay\n- [ ] Your tests before you are admitted\n- [ ] Extra days, and treatment of any complications\n- [ ] Medicines to take home",
      "Flights, visa and your hotel are separate.",
      "## Which is the cheapest country for a liver transplant?",
      "We found no reliable, up-to-date ranking, so be careful with websites that name one. Published studies give these average costs [9][10]:",
      "| Where | Average cost | Study\n| United States | US$163,438 | Review of 30 studies, 2009\n| Other OECD countries, mostly high-income | US$103,548 | The same review\n| Mongolia | US$39,589 | 143 transplants, 2011 to 2021",
      "> Do not compare these directly with the package of approximately US$26,500 in Mumbai (as of 29 December 2026). The studies use older prices and count costs in different ways.",
      "Think about the years after the operation too. You will take anti-rejection medicines for the rest of your life [11], so find out what they cost at home and whether you can get them there.",
      "## Can a patient from abroad have a liver transplant in India?",
      "Yes, but most patients should plan to bring a close family member who is willing and healthy enough to donate.",
      "The law is strict. An Indian donor cannot give an organ to a foreign patient unless they are near relatives. When the patient or the donor is a foreign national, a committee must also approve the transplant first [12].",
      "## How long will you stay in India, and which visa do you need?",
      "| Treatment | Time in hospital\n| Ablation | Usually 1 night [2]\n| TACE | Usually 1 or 2 nights [13]\n| Liver surgery | 1 week to a couple of weeks [14]\n| Liver transplant | 21 days in the Nanavati Max package [1]",
      "The first three are UK figures, so your hospital in India may plan differently. Add time for tests before treatment and check-ups after it, which can take weeks after a transplant. Ask for the full length of stay in writing before you book flights.",
      "People from many countries can apply online for an e-Medical visa. It cannot be extended. The official website gives two different lengths for it, 60 days and one year, so check the dates on yours [15].",
      "> Passports from Nigeria, Ethiopia, Sudan, Iraq and Saudi Arabia were not on the e-visa list when we checked in December 2026 [15]. If you hold one, ask the Indian embassy about a regular medical visa.",
      "## How do you choose a liver cancer specialist in India?",
      "![A doctor talking with a patient at his desk](/photos/care/consult.jpg)",
      "Look for a hospital where surgeons, cancer doctors, liver doctors and radiologists treat liver cancer together. The right treatment could come from any of them.",
      "Among the hospitals we work with, [Nanavati Max](/hospitals/nanavati-max) in Mumbai offers every treatment in this guide. [Dr Ganesh Nagarajan](/doctors/ganesh-nagarajan), Vice Chairman of HPB and GI Surgery there, operates on cancers of the liver, bile duct and pancreas. Wockhardt Hospitals in [Mumbai Central](/hospitals/wockhardt-mumbai-central), [Mira Road](/hospitals/wockhardt-mira-road) and [Rajkot](/hospitals/wockhardt-rajkot) offer liver transplant.",
      "**Ask any hospital you are considering:**",
      "- [ ] Will several specialists review my case together?\n- [ ] How many patients with my type of liver cancer do you treat each year?\n- [ ] For a transplant, how many patients are alive after one year and after five?\n- [ ] What will you do if the first treatment does not work?\n- [ ] What do we pay if there is a complication or a longer stay?\n- [ ] Who will follow my scans after I go home?",
      "## What should you send for a medical opinion?",
      "- [ ] Your CT or MRI scan files, not only the written report\n- [ ] Recent liver blood tests\n- [ ] Your hepatitis B and C results\n- [ ] The biopsy report, if you have one",
      "Do not worry if you have not had a biopsy. In people with cirrhosis or another known risk, a CT or MRI scan with contrast dye can often confirm HCC without one [3].",
      "We share your reports with a specialist and send you their opinion and a written estimate, free of charge. If travelling is unlikely to help you, it is better to know before you pay for a flight.",
    ],
    picture: {
      src: "/photos/care/liver.jpg",
      alt: "A technician operating an ultrasound scanner to check the liver",
      pending: false,
    },
    sources: [
      {
        label: "Nanavati Max Super Speciality Hospital. Package prices for international patients, 2026 (listed on Med Safar).",
        href: "https://medsafar.com/hospitals/nanavati-max",
      },
      {
        label: "Cancer Research UK. Thermal ablation for liver cancer.",
        href: "https://www.cancerresearchuk.org/about-cancer/liver-cancer/treatment/thermal-ablation",
      },
      {
        label: "US National Cancer Institute. Primary Liver Cancer Treatment (PDQ), health professional version.",
        href: "https://www.cancer.gov/types/liver/hp/adult-liver-treatment-pdq",
      },
      {
        label: "NHS, UK. Symptoms of liver cancer. Reviewed November 2026.",
        href: "https://www.nhs.uk/conditions/liver-cancer/symptoms/",
      },
      {
        label: "US National Cancer Institute. Liver Cancer Causes, Risk Factors, and Prevention. Updated May 2024.",
        href: "https://www.cancer.gov/types/liver/what-is-liver-cancer/causes-risk-factors",
      },
      {
        label: "Reig M, et al. BCLC strategy for prognosis prediction and treatment recommendation: The 2022 update. Journal of Hepatology, 2022.",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8866082/",
      },
      {
        label: "US National Cancer Institute. Liver Cancer Treatment. Updated May 2025.",
        href: "https://www.cancer.gov/types/liver/what-is-liver-cancer/treatment",
      },
      {
        label: "NHS, UK. Treatment for liver cancer. Reviewed November 2026.",
        href: "https://www.nhs.uk/conditions/liver-cancer/treatment/",
      },
      {
        label: "van der Hilst CS, et al. Cost of liver transplantation: a systematic review and meta-analysis comparing the United States with other OECD countries. Medical Care Research and Review, 2009.",
        href: "https://pubmed.ncbi.nlm.nih.gov/18981263/",
      },
      {
        label: "Tsengel A, et al. A decade of liver transplantation in Mongolia: Economic insights and cost analysis. Health Economics Review, 2024.",
        href: "https://pubmed.ncbi.nlm.nih.gov/39028435/",
      },
      {
        label: "US National Institute of Diabetes and Digestive and Kidney Diseases. Living with a Liver Transplant.",
        href: "https://www.niddk.nih.gov/health-information/liver-disease/liver-transplant/living-with-transplant",
      },
      {
        label: "Transplantation of Human Organs and Tissues Act, India, section 9(1A). Copy published by the Government of Delhi.",
        href: "https://aangdaan.delhi.gov.in/storage/act_and_rules/1758181246_act_and_rules_2.pdf",
      },
      {
        label: "Cancer Research UK. Embolisation treatment for liver cancer.",
        href: "https://www.cancerresearchuk.org/about-cancer/liver-cancer/treatment/embolisation",
      },
      {
        label: "Cancer Research UK. After liver cancer surgery.",
        href: "https://www.cancerresearchuk.org/about-cancer/liver-cancer/treatment/surgery/resection/after",
      },
      {
        label: "Government of India. e-Visa: eligible countries, documents and questions. Read 29 December 2026.",
        href: "https://indianvisaonline.gov.in/evisa/tvoa.html",
      },
    ],
    faq: [
      {
        question: "How much does liver cancer treatment cost in India?",
        answer:
          "It depends on the treatment. An adult liver transplant at Nanavati Max in Mumbai is approximately US$26,500, or approximately US$22,500 for patients from CIS countries (as of 29 December 2026). Surgery, ablation, TACE and medicines are priced for each patient after the hospital has seen the scans.",
      },
      {
        question: "Can stage 4 liver cancer be cured?",
        answer:
          "Usually not. Treatment for cancer that has spread aims to slow it, ease symptoms and help you live longer. Immunotherapy and targeted medicines are the main options if the liver still works well enough.",
      },
      {
        question: "Can liver cancer be treated without surgery?",
        answer:
          "Yes. Ablation can destroy small tumours, usually with heat, and TACE or TARE treat tumours through their blood supply. Immunotherapy, targeted medicines and focused radiation are other options. The choice depends on the stage and on how well the liver works.",
      },
      {
        question: "Which is the best country for liver cancer treatment?",
        answer:
          "There is no single best country. Look for a hospital that offers every treatment your stage may need and sees many patients with liver cancer. If good treatment is available near your home, compare it first, because travelling can delay the start.",
      },
      {
        question: "Can a blood test detect liver cancer?",
        answer:
          "Not by itself. The AFP blood test can be raised for other reasons. Doctors use a CT or MRI scan with contrast dye, and sometimes a biopsy, to confirm liver cancer.",
      },
      {
        question: "What is the difference between TACE and TARE?",
        answer:
          "Both reach the tumour through its artery. TACE delivers chemotherapy and blocks the artery. TARE delivers tiny beads that give off radiation inside the tumour.",
      },
    ],
    treatments: ["hepatectomy", "liver-transplant", "tumour-ablation", "liver-tumour-embolisation"],
    hospitals: ["nanavati-max"],
  },
  {
    slug: "knee-replacement-in-india",
    title: "Knee Replacement Surgery Cost in India: Guide for Patients From Abroad",
    date: "2026-12-29",
    category: "treatments",
    author: "Med Safar",
    summary:
      "Knee replacement surgery cost in India: approx. US$5,500 for one knee, approx. US$8,000 for both in Mumbai (as of 29 December 2026). Visa and recovery too.",
    body: [
      "Knee replacement surgery in India costs approximately US$5,500 for one knee and approximately US$8,000 for both at Nanavati Max Super Speciality Hospital in Mumbai (as of 29 December 2026) [1]. That is the hospital's package price for patients from abroad. Here is how to compare it with other quotes, and what to plan before you travel.",
      "= One knee | Approximately US$5,500 (as of 29 December 2026), with 6 days in hospital [1]\n= Both knees | Approximately US$8,000 (as of 29 December 2026), with 8 days in hospital [1]\n= Walking again | Soon after the operation, with a frame or crutches [2]\n= Full recovery | Several months or longer [2]\n= Flying home | Agree the date with your surgeon before you book",
      "## What is the knee replacement surgery cost in India?",
      "These are the prices at Nanavati Max in Mumbai for a total knee replacement [1]:",
      "| Operation | Approximate price (as of 29 December 2026) | Hospital stay\n| One knee | Approx. US$5,500 | 6 days: 1 in intensive care, 5 on the ward\n| Both knees | Approx. US$8,000 | 8 days: 2 in intensive care, 6 on the ward",
      "> These prices are approximate (as of 29 December 2026) and can change. Your final price is the one in the hospital's written estimate.",
      "The knee replacement price in India is different at each hospital. For a partial or robotic operation, or for our other hospitals, ask us for a written estimate.",
      "**These can cost extra, so ask about each one:**",
      "- [ ] Tests before you are admitted\n- [ ] Extra days in hospital, or treatment of a complication\n- [ ] Medicines to take home\n- [ ] Physiotherapy after you leave hospital",
      "Flights, visa and your hotel are separate.",
      "### What about the knee implant cost in India?",
      "The Indian government limits the price of the implant itself. The current limits run until 15 January 2027 [3]. Ask if the implant is included in your package, and have its brand and type written on your estimate.",
      "### Is a knee transplant the same thing?",
      "Yes. Some people call it a knee transplant, but no donor is involved. If you are looking for knee transplant surgery cost in India, the prices above are the ones you need.",
      "## How do you find the cheapest knee replacement surgery in India?",
      "Compare full bills, not first quotes. A low quote may leave out the implant, tests, physiotherapy or extra days.",
      "A lower price does not always mean worse care. A study in Mumbai looked at 560 patients of the same surgeon, half in a government hospital and half in a private one. In 2019, the government hospital cost about 39% of the private price. Two years later, knee scores and complications were not significantly different [4]. Both groups had the same implant designs, so ask about the surgeon and the implant as well as the price.",
      "**Ask every hospital:**",
      "- [ ] Are the implant, tests, medicines and physiotherapy included?\n- [ ] How many days are covered, and what does an extra day cost?\n- [ ] What would I pay if there is a complication?\n- [ ] Which surgeon will operate, and how many knees do they replace each year?\n- [ ] Do I need a total or a partial replacement, and why?\n- [ ] Who do I contact if there is a problem after I go home?",
      "## Is India the cheapest country for knee replacement surgery abroad?",
      "We cannot promise that. We found no recent, reliable comparison of every country. An older report shows how much prices can differ. These were the average hospital and doctor costs in 2014 [5]:",
      "| Country | Average cost in 2014\n| United States | US$28,184\n| Switzerland | US$20,132\n| Spain, the lowest of the seven countries | US$6,687",
      "India was not in the report, and the figures came from health insurers, so do not compare them directly with a package price today.",
      "> For a fair comparison, add flights, visa, hotel, food and the cost of the person who travels with you. If the total is about the same, having the operation near home may be better, because follow-up is easier.",
      "## Medical treatment in India for foreigners: what papers do you need?",
      "You need a medical visa and a letter from the hospital. People from many countries can apply online for an e-Medical visa. What counts is your passport, not where you live [6].",
      "| Your passport | How to apply\n| Kenya, Tanzania, Uganda, Ghana, UAE, Oman, Kuwait, Qatar, Uzbekistan, Kazakhstan, Kyrgyzstan, Tajikistan and many others | Online, for an e-Medical visa\n| Nigeria, Ethiopia, Sudan, Iraq, Saudi Arabia | Not on the e-visa list in December 2026. Ask the Indian embassy about a regular medical visa",
      "**For the e-Medical visa, get these ready:**",
      "- [ ] The photo page of your passport\n- [ ] A recent photo on a white background\n- [ ] A letter from the hospital with the planned admission date",
      "Apply at least 4 days before you arrive, and no more than 120 days before. Up to two people can come with you on attendant visas. If you come from a country with yellow fever, carry your vaccination card, or you may be kept in quarantine for 6 days [6].",
      "> The official website gives two different lengths for this visa, 60 days and one year, and says it cannot be extended [6]. Check the dates on yours, and check the rules again before you pay for flights.",
      "## Which knee replacement is right for you?",
      "A surgeon may suggest a new knee if [7]:",
      "- Pain or stiffness makes it hard to walk, climb stairs or get out of a chair\n- Your knee hurts even when you rest\n- Your knee bows in or out, or stays swollen\n- Medicines, injections and physiotherapy no longer help",
      "Most patients are between 50 and 80, but there is no fixed age or weight limit [7]. There are three main choices:",
      "| Type | What it is | Good to know\n| [Total](/treatments/knee-replacement) | New metal surfaces for the whole joint, with a plastic spacer between them | Usually takes 1 to 2 hours [7]. The prices above are for this type\n| [Partial](/treatments/partial-knee-replacement) | Replaces only the worn side of the knee | Shorter recovery [2], but a second operation is more likely later [8]\n| [Robotic](/treatments/robotic-joint-replacement) | The surgeon operates with help from a robotic arm | More precise, but patients did no better after one year [9]",
      "The robotic result comes from a UK trial of 339 patients, published in The Lancet in 2026. The company that makes the robot helped to pay for the trial but did not analyse the results [9]. A robot can be a reasonable choice, but it is not a reason to pay much more or to pick a less experienced surgeon.",
      "### Should you have both knees replaced at once?",
      "One operation and one trip is tempting when you live far away. But it is harder on the body. A 2025 review of 42 studies compared it with two separate operations [10]:",
      "- **Higher risk** of blood transfusion, nerve and brain complications, and death in the first year\n- **Lower risk** of a joint infection in hospital and of needing another operation",
      "It suits people who are otherwise healthy. One specialist hospital in New York does not do it for anyone over 75, or for anyone with heart, lung or kidney disease [11]. Do not choose it only to save money.",
      "## What is recovery like, week by week?",
      "![A nurse helping a patient in support stockings move their legs](/photos/care/legs.jpg)",
      "Everyone heals at a different speed. This is a general guide, based on UK and US advice [7][2]:",
      "| When | What to expect\n| First days | You start walking with a frame or crutches. The knee is sore, and you get pain relief\n| Around day 10 | Stitches or clips usually come out\n| Weeks 3 to 6 | Most people can manage normal daily activities again\n| Around week 6 | You can try walking without a stick. You may be able to drive, if your doctor agrees\n| Weeks 6 to 12 | Many people go back to work, depending on the job",
      "You will need someone to help with cooking, shopping and washing for the first few weeks [7]. The exercises matter a lot, so arrange a physiotherapist at home before you travel, and ask the hospital for a written exercise plan.",
      "## When can you fly home after knee replacement?",
      "Settle this before you book. A knee replacement and a long flight each raise the risk of a blood clot, and doctors do not agree on how long to wait:",
      "- The Royal Orthopaedic Hospital in the UK advises waiting **3 months** before any journey longer than 4 hours [12]\n- UK surgeons in a survey said anything from **35 to 180 days** before a long flight, for patients with no extra risk of clots [13]\n- The same paper found only two studies of patients who travelled soon after a hip or knee replacement. Neither showed a higher risk [13]",
      "If you want to fly home sooner than 3 months, that has to be your surgeon's decision, based on your own risk. It also changes how long you will pay for a hotel.",
      "**Talk to your surgeon about:**",
      "- [ ] How long your flight is, and any past blood clots\n- [ ] Blood thinners and compression stockings\n- [ ] A fit-to-fly letter, if your airline wants one",
      "Choose a ticket you can change.",
      "## How long does a knee replacement last?",
      "A long time for most people. A review in The Lancet found that this many total knee replacements were still in place [8]:",
      "| After | Still in place\n| 15 years | About 93%\n| 20 years | About 90%\n| 25 years | About 82%",
      "For partial replacements, it was about 70% after 25 years. The 20-year and 25-year figures come from Finland only [8].",
      "Walking, swimming, cycling and golf are good for a new knee. Most surgeons advise against running and jumping, which can wear it out sooner [7].",
      "### What are the risks?",
      "It is major surgery, but serious problems are not common. Serious complications, such as an infection in the joint, affect fewer than 2% of patients. Other risks are blood clots, stiffness, a loose or worn implant, nerve or blood vessel injury, and pain that does not fully go away [7].",
      "> **Get medical help straight away** if you have sudden shortness of breath or chest pain, new pain or swelling in your calf, a fever that does not go away, or more redness, swelling or fluid from the wound [7].",
      "## Which hospitals offer knee replacement?",
      "Five of the hospitals we work with:",
      "- [Nanavati Max](/hospitals/nanavati-max), Mumbai\n- [Wockhardt Mumbai Central](/hospitals/wockhardt-mumbai-central), where [Dr Supreet Bajwa](/doctors/supreet-bajwa) and [Dr Gazanfar Patel](/doctors/gazanfar-patel) specialise in hip and knee replacement\n- [Wockhardt Mira Road](/hospitals/wockhardt-mira-road), Mumbai\n- [Wockhardt Rajkot](/hospitals/wockhardt-rajkot), Gujarat\n- [Wockhardt Nagpur](/hospitals/wockhardt-nagpur), Maharashtra",
      "All of them except Nagpur also offer robotic joint replacement.",
      "## What to do next",
      "**Send us:**",
      "- [ ] Your knee X-rays\n- [ ] A list of your medicines\n- [ ] Any other health problems",
      "We share them with a surgeon and send you their opinion and a written estimate, free of charge. When you are ready to travel, we help with the hospital letter you need for your medical visa.",
    ],
    picture: {
      src: "/photos/care/knee.jpg",
      alt: "A doctor examining a man's knee",
      pending: false,
      focus: "50% 45%",
    },
    sources: [
      {
        label: "Nanavati Max Super Speciality Hospital. Package prices for international patients, 2026 (listed on Med Safar).",
        href: "https://medsafar.com/hospitals/nanavati-max",
      },
      {
        label: "NHS, UK. Recovering from a knee replacement. Reviewed September 2026.",
        href: "https://www.nhs.uk/tests-and-treatments/knee-replacement/recovery/",
      },
      {
        label: "Medical Dialogues. NPPA Extends Knee Implant Price Caps Until January 2027. 16 November 2026.",
        href: "https://medicaldialogues.in/news/industry/pharma/nppa-extends-knee-implant-price-caps-until-january-2027-183347",
      },
      {
        label: "Vaidya SV, et al. Functional and Cost Audit of Primary Total Knee Arthroplasty in Public vs Private Hospitals. Indian Journal of Orthopaedics, 2021.",
        href: "https://pubmed.ncbi.nlm.nih.gov/34824730/",
      },
      {
        label: "The Hospitalist. United States an expensive place for knee, hip replacement (International Federation of Health Plans figures for 2014).",
        href: "https://blogs.the-hospitalist.org/content/united-states-expensive-place-knee-hip-replacement",
      },
      {
        label: "Government of India. e-Visa: eligible countries, documents and questions. Read 29 December 2026.",
        href: "https://indianvisaonline.gov.in/evisa/tvoa.html",
      },
      {
        label: "American Academy of Orthopaedic Surgeons. Total Knee Replacement.",
        href: "https://orthoinfo.aaos.org/en/treatment/total-knee-replacement/",
      },
      {
        label: "National Institute for Health and Care Research, UK. More than 80% of total knee replacements can last for 25 years (summary of Evans JT, et al. The Lancet, 2019).",
        href: "https://evidence.nihr.ac.uk/alert/more-than-80-of-total-knee-replacements-can-last-for-25-years/",
      },
      {
        label: "University of Warwick. Robotic assisted knee replacement gives the same patient outcomes as a surgeon only procedure (RACER-Knee trial, The Lancet). 21 August 2026.",
        href: "https://warwick.ac.uk/news/pressreleases/robotic-assisted-knee",
      },
      {
        label: "Boutros M, et al. Simultaneous bilateral total knee arthroplasty lowers reoperation and cost at the expense of higher complications and mortality. Knee Surgery & Related Research, 2025.",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12548196/",
      },
      {
        label: "Hospital for Special Surgery, New York. Expert advice on bilateral knee replacement.",
        href: "https://www.hss.edu/health-library/conditions-and-treatments/expert-advice-on-bilateral-knee-replacement",
      },
      {
        label: "Royal Orthopaedic Hospital, UK. Travel, surgery and DVT.",
        href: "https://roh.nhs.uk/services-information/other-info/before-surgery/travel-surgery-and-dvt",
      },
      {
        label: "Is There a Consensus on Air Travel Following Hip and Knee Arthroplasty? Cureus, 2023.",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10508977/",
      },
    ],
    faq: [
      {
        question: "What is the cost of knee replacement in India for both legs?",
        answer:
          "At Nanavati Max in Mumbai, the package for international patients is approximately US$8,000 for both knees, with 8 days in hospital. One knee is approximately US$5,500, with 6 days in hospital. Prices are as of 29 December 2026.",
      },
      {
        question: "Which is the cheapest country for knee replacement?",
        answer:
          "We found no recent, reliable ranking of every country. Compare written estimates for the same operation, and add flights, visa, hotel and follow-up. At Nanavati Max in Mumbai, the package for international patients is approximately US$5,500 for one knee (as of 29 December 2026).",
      },
      {
        question: "Is knee replacement a major surgery?",
        answer:
          "Yes. It usually takes 1 to 2 hours and needs an anaesthetic. Serious complications affect fewer than 2% of patients, but full recovery can take several months.",
      },
      {
        question: "How soon can I walk after knee replacement?",
        answer:
          "Most people start walking soon after the operation with a frame or crutches. Many try walking without a stick after about 6 weeks.",
      },
      {
        question: "Is robotic knee replacement better?",
        answer:
          "It places the implant more precisely, but a UK trial of 339 patients, published in 2026, found no meaningful difference in how patients were doing after one year. The surgeon's experience still matters.",
      },
      {
        question: "How long should I stay in India after knee replacement?",
        answer:
          "The hospital part is 6 days for one knee or 8 days for both at Nanavati Max in Mumbai. How long you stay after that depends on when your surgeon says you can fly. One UK hospital advises waiting 3 months before a journey longer than 4 hours, so agree the date before you book.",
      },
    ],
    treatments: ["knee-replacement", "partial-knee-replacement", "robotic-joint-replacement"],
    hospitals: ["nanavati-max", "wockhardt-mumbai-central"],
  },
];
