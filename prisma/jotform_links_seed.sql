-- ============================================================================
-- B&E Home Care Employee Resource Center
-- Jotform Operations App Links Seed (from https://hipaa.jotform.com/app/252187853540158)
-- Safe & idempotent: uses ON CONFLICT / NOT EXISTS so it can be re-run safely.
-- ============================================================================

-- 1. New Application Directory Categories: Billing & Authorizations, SOP, RN Files
INSERT INTO public."Category" (
  "id", "key", "name", "description", "iconName", "sortOrder", "isDefaultExpanded", "isEnabled", "createdAt", "updatedAt"
)
VALUES
  (
    'cat-billing-authorizations',
    'billing-authorizations',
    'Billing & Authorizations',
    'Weekly billing, client roster, LTC & AGI billing, CMS/VA authorizations, reconciliation, and Jira task tracking.',
    'Money',
    7,
    false,
    true,
    NOW(),
    NOW()
  ),
  (
    'cat-sop',
    'sop',
    'SOP',
    'Standard operating procedures, virtual assistant guide, and training videos.',
    'Library',
    8,
    false,
    true,
    NOW(),
    NOW()
  ),
  (
    'cat-rn-files',
    'rn-files',
    'RN Files',
    'RN visit schedules, nurse reassessment forms, VA package, and authorization folders.',
    'Health',
    9,
    false,
    true,
    NOW(),
    NOW()
  )
ON CONFLICT ("key") DO UPDATE SET
  "name" = EXCLUDED."name",
  "description" = EXCLUDED."description",
  "sortOrder" = EXCLUDED."sortOrder",
  "isEnabled" = true,
  "updatedAt" = NOW();

-- 2. Grant visibility to appropriate roles in RoleGroup
UPDATE public."RoleGroup"
SET "allowedCategoryKeys" = (
  SELECT ARRAY(
    SELECT DISTINCT unnest(
      "allowedCategoryKeys" || ARRAY['billing-authorizations', 'sop', 'rn-files']
    )
  )
),
"updatedAt" = NOW()
WHERE "name" IN ('Management', 'IT', 'Office Staff', 'Billing', 'Intake', 'Scheduling', 'Virtual Staff', 'Virtual Assistants');

UPDATE public."RoleGroup"
SET "allowedCategoryKeys" = (
  SELECT ARRAY(
    SELECT DISTINCT unnest("allowedCategoryKeys" || ARRAY['sop'])
  )
),
"updatedAt" = NOW()
WHERE "name" IN ('HR', 'Marketing', 'ACMA Staff');

-- 3. Application Links for Billing & Authorizations, SOP, and RN Files
INSERT INTO public."Application" (
  "id", "key", "name", "categoryKey", "url", "isPendingUrl", "pendingNote", "description", "iconName", "logoUrl", "sortOrder", "isEnabled", "isExternal", "createdAt", "updatedAt"
)
VALUES
  -- Billing & Authorizations
  ('app-jf-weekly-billing', 'jf-weekly-billing', 'Weekly Billing', 'billing-authorizations', 'https://www.dropbox.com/scl/fo/fd6bkyfawbyxdlqvxdprh/AG7xMCKTsZ8uv6upxbtEUeI?rlkey=pao9yhon29zh148nqn4frwhzq&st=qtlpe2p9&dl=0', false, '', 'Dropbox folder for weekly billing files', 'Money', '', 1, true, true, NOW(), NOW()),
  ('app-jf-client-roster', 'jf-client-roster', 'Client Roster', 'billing-authorizations', 'https://netorgft7018072-my.sharepoint.com/:x:/g/personal/care_besolutionshomecare_com/IQB3ayhUMTF2RrrgCBBQafIOAc-mkTP2J9kMJxjDAm5IweE?e=yIgE9u', false, '', 'SharePoint master client roster spreadsheet', 'ContactList', '', 2, true, true, NOW(), NOW()),
  ('app-jf-ltc-billing', 'jf-ltc-billing', 'LTC Billing', 'billing-authorizations', 'https://www.dropbox.com/scl/fi/l42v5i1sq00pjygslu6eg/BILLING-MASTERFILE.xlsx?rlkey=m8sjd9b464k9omtqi3v4e8dn1&st=g20ofwn2&dl=0', false, '', 'LTC Billing Masterfile (Dropbox)', 'Calculator', '', 3, true, true, NOW(), NOW()),
  ('app-jf-cms-auth', 'jf-cms-auth', 'CMS Request for Authorization', 'billing-authorizations', 'https://hipaa.jotform.com/sign/251974869562071/invite/01k0ckpanr0a051a9265ea0131', false, '', 'Jotform Sign request for CMS authorization', 'Shield', '', 4, true, true, NOW(), NOW()),
  ('app-jf-va-auth', 'jf-va-auth', 'VA Request for Authorization', 'billing-authorizations', 'https://www.digisigner.com/online/showTemplate?linkId=5f8ab610-3131-4648-a03d-390b4793a718', false, '', 'DigiSigner template for VA authorization requests', 'Medical', '', 5, true, true, NOW(), NOW()),
  ('app-jf-back-billing', 'jf-back-billing', 'Back Billing', 'billing-authorizations', 'https://docs.google.com/spreadsheets/d/1J4SXwzXiZcMobvBmzrcCrPa7WEpDBF3sbN9ArslCbUk/edit?usp=sharing', false, '', 'Google Sheets back billing tracker', 'PaymentCard', '', 6, true, true, NOW(), NOW()),
  ('app-jf-payment-recon', 'jf-payment-recon', 'Payment Reconciliation', 'billing-authorizations', 'https://www.dropbox.com/scl/fo/4wdw85ffx2bb0a1hcr8a8/AH3OuadW86M1DeVu1Zv7Zdw?rlkey=7efqw5xl4vftm87emyym4bsfo&st=w22kwpff&dl=0', false, '', 'Dropbox folder for payment reconciliation', 'CircleDollar', '', 7, true, true, NOW(), NOW()),
  ('app-jf-agi-billing', 'jf-agi-billing', 'AGI Billing', 'billing-authorizations', 'https://www.dropbox.com/scl/fo/l48e7fmnxbb78o1bsnpcm/ABmvaoHL5S0EY5sjG1mgilk?rlkey=qn3k0k1w7yxojsr5w5262oek2&st=lohtfldg&dl=0', false, '', 'Dropbox folder for AGI billing', 'Money', '', 8, true, true, NOW(), NOW()),
  ('app-jf-jira-tasks', 'jf-jira-tasks', 'Jira Task Management', 'billing-authorizations', 'https://behomecare.atlassian.net/jira/software/projects/KAN/list?jql=project%20%3D%20KAN%20AND%20assignee%20in%20%28712020%3A6e3efcde-2eaf-4478-80da-e3b5f4ab3b76%2C%20638981249e48f2b9a6158f67%29%20ORDER%20BY%20status%20ASC%2C%20created%20DESC', false, '', 'B&E Home Care Jira task board (KAN)', 'TaskManager', '', 9, true, true, NOW(), NOW()),

  -- SOP
  ('app-jf-operation-manual', 'jf-operation-manual', 'Operation Manual', 'sop', 'https://www.dropbox.com/scl/fi/wkgmk1cvqcnzwatimtzq8/05.-Virtual-Assistant-Guide-07-16-25.docx?rlkey=ihf62ibfv29n3jny6bkf84xbq&st=kjs5w6lh&dl=0', false, '', 'Virtual Assistant & Operations Guide (Dropbox)', 'Library', '', 1, true, true, NOW(), NOW()),
  ('app-jf-sop-video', 'jf-sop-video', 'SOP Video', 'sop', 'https://www.dropbox.com/home/SOP%20VIDEO', false, '', 'Dropbox folder containing SOP training videos', 'Video', '', 2, true, true, NOW(), NOW()),

  -- RN Files
  ('app-jf-rn-visits', 'jf-rn-visits', 'B&E RN Visits', 'rn-files', 'https://docs.google.com/spreadsheets/d/1y5TZaTdLMvMvm_mqrZwN5MiMQGdyX0t1n9D0uVkSpr8/edit?gid=506532422#gid=506532422', false, '', 'Google Sheets tracker for B&E RN visits', 'Health', '', 1, true, true, NOW(), NOW()),
  ('app-jf-nurse-reassessment', 'jf-nurse-reassessment', 'Nurse Reassessment', 'rn-files', 'https://hipaa.jotform.com/sign/261894424461058/invite/01kx3qfw3p77a037c4ae67f5d0', false, '', 'HIPAA Jotform Sign nurse reassessment form', 'ClipboardList', '', 2, true, true, NOW(), NOW()),
  ('app-jf-va-package-dropbox', 'jf-va-package-dropbox', 'VA Package Dropbox', 'rn-files', 'https://www.dropbox.com/scl/fo/eht8pvsvf33t8pfq610d8/APKnL4LrS1VtZCIsarDwBlc?rlkey=futg3zz01bezpbcpvprx0n94p&st=ptngqtrz&dl=0', false, '', 'Dropbox folder for VA packages', 'CloudDownload', '', 3, true, true, NOW(), NOW()),
  ('app-jf-ins-auth-received', 'jf-ins-auth-received', 'Insurances Received Authorizations', 'rn-files', 'https://netorgft7018072-my.sharepoint.com/:f:/g/personal/care_besolutionshomecare_com/IgC9Ns0zwz19SrMPjrpIeATwAT0AfQJkhNCf7SDopmRU8bM?e=os3szy', false, '', 'SharePoint folder for received insurance authorizations', 'FolderOpen', '', 4, true, true, NOW(), NOW()),
  ('app-jf-cms-request-folder', 'jf-cms-request-folder', 'CMS Request', 'rn-files', 'https://netorgft7018072-my.sharepoint.com/:f:/g/personal/care_besolutionshomecare_com/IgCd_Je-EDgbT5OtWy_gWXJ0AcKBqKA4gmoOBSXzgb0PZbk?e=NRdc0v', false, '', 'SharePoint folder for CMS requests', 'FolderOpen', '', 5, true, true, NOW(), NOW())
ON CONFLICT ("key") DO UPDATE SET
  "name" = EXCLUDED."name",
  "categoryKey" = EXCLUDED."categoryKey",
  "url" = EXCLUDED."url",
  "description" = EXCLUDED."description",
  "sortOrder" = EXCLUDED."sortOrder",
  "isEnabled" = true,
  "updatedAt" = NOW();

-- 4. Client Agreement Forms -> Client Onboarding Center
INSERT INTO public."DocumentTemplate" (
  "id", "center", "category", "title", "requiredStatus", "version", "owner", "approvalDate", "sortOrder", "isRetired", "fileUrl", "onlineFormUrl", "secureSendUrl", "eSignUrl", "notes", "createdAt", "updatedAt"
)
VALUES
  ('doc-ca-duval', 'ClientOnboarding', 'Client Agreement Forms', 'Duval - New Client Agreement Form', 'Required', '1.0', 'Intake Team', '2026-12-19', 1, false, '', 'https://hipaa.jotform.com/sign/262385278648068/invite/01m127ftynd0f71658138baf72', '', 'https://hipaa.jotform.com/sign/262385278648068/invite/01m127ftynd0f71658138baf72', 'HIPAA Jotform Sign agreement for Duval County clients', NOW(), NOW()),
  ('doc-ca-nassau', 'ClientOnboarding', 'Client Agreement Forms', 'Nassau - New Client Agreement Form', 'Required', '1.0', 'Intake Team', '2026-12-19', 2, false, '', 'https://hipaa.jotform.com/sign/262385265504055/invite/01m127drsw9d51ef309c18eaa9', '', 'https://hipaa.jotform.com/sign/262385265504055/invite/01m127drsw9d51ef309c18eaa9', 'HIPAA Jotform Sign agreement for Nassau County clients', NOW(), NOW()),
  ('doc-ca-flagler', 'ClientOnboarding', 'Client Agreement Forms', 'Flagler - New Client Agreement Form', 'Required', '1.0', 'Intake Team', '2026-12-19', 3, false, '', 'https://hipaa.jotform.com/sign/262385658670065/invite/01m1272hm2c239dcaa8b7cdf65', '', 'https://hipaa.jotform.com/sign/262385658670065/invite/01m1272hm2c239dcaa8b7cdf65', 'HIPAA Jotform Sign agreement for Flagler County clients', NOW(), NOW()),
  ('doc-ca-st-john', 'ClientOnboarding', 'Client Agreement Forms', 'St. Johns - New Client Agreement Form', 'Required', '1.0', 'Intake Team', '2026-12-19', 4, false, '', 'https://hipaa.jotform.com/sign/262385613240049/invite/01m1275f1105a0faa3ed52bdf3', '', 'https://hipaa.jotform.com/sign/262385613240049/invite/01m1275f1105a0faa3ed52bdf3', 'HIPAA Jotform Sign agreement for St. Johns County clients', NOW(), NOW()),
  ('doc-ca-volusia', 'ClientOnboarding', 'Client Agreement Forms', 'Volusia - New Client Agreement Form', 'Required', '1.0', 'Intake Team', '2026-12-19', 5, false, '', 'https://hipaa.jotform.com/sign/262386114370050/invite/01m12769ep4964752bdc01490b', '', 'https://hipaa.jotform.com/sign/262386114370050/invite/01m12769ep4964752bdc01490b', 'HIPAA Jotform Sign agreement for Volusia County clients', NOW(), NOW()),
  ('doc-ca-baker', 'ClientOnboarding', 'Client Agreement Forms', 'Baker - New Client Agreement Form', 'Required', '1.0', 'Intake Team', '2026-12-19', 6, false, '', 'https://hipaa.jotform.com/sign/262385990721061/invite/01m127bfbr336073015018d877', '', 'https://hipaa.jotform.com/sign/262385990721061/invite/01m127bfbr336073015018d877', 'HIPAA Jotform Sign agreement for Baker County clients', NOW(), NOW())
ON CONFLICT ("id") DO UPDATE SET
  "title" = EXCLUDED."title",
  "category" = EXCLUDED."category",
  "onlineFormUrl" = EXCLUDED."onlineFormUrl",
  "eSignUrl" = EXCLUDED."eSignUrl",
  "notes" = EXCLUDED."notes",
  "isRetired" = false,
  "updatedAt" = NOW();

-- 5. Job Application Links -> Caregiver Recruitment & Onboarding Center
INSERT INTO public."DocumentTemplate" (
  "id", "center", "category", "title", "requiredStatus", "version", "owner", "approvalDate", "sortOrder", "isRetired", "fileUrl", "onlineFormUrl", "secureSendUrl", "eSignUrl", "notes", "createdAt", "updatedAt"
)
VALUES
  ('doc-ja-enrollment', 'CaregiverOnboarding', 'Job Application', 'Enrollment Form', 'Required', '1.0', 'HR', '2026-12-19', 1, false, '', 'https://hipaa.jotform.com/sign/260145375073050/invite/01kf1d24f71b514b194d36681f', '', 'https://hipaa.jotform.com/sign/260145375073050/invite/01kf1d24f71b514b194d36681f', 'HIPAA Jotform Sign enrollment form', NOW(), NOW()),
  ('doc-ja-employee-app', 'CaregiverOnboarding', 'Job Application', 'Employee Application', 'Required', '1.0', 'HR', '2026-12-19', 2, false, '', 'https://hipaa.jotform.com/sign/253485309641057/invite/01ke7s9xt145bf4d308f22a319', '', 'https://hipaa.jotform.com/sign/253485309641057/invite/01ke7s9xt145bf4d308f22a319', 'HIPAA Jotform Sign employee application', NOW(), NOW()),
  ('doc-ja-jotform-applicants', 'CaregiverOnboarding', 'Job Application', 'JotForm Applicants', 'Required', '1.0', 'HR', '2026-12-19', 3, false, 'https://hipaa.jotform.com/tables/250215644977059', '', '', '', 'Jotform table of submitted caregiver applicants', NOW(), NOW()),
  ('doc-ja-digisigner-applicants', 'CaregiverOnboarding', 'Job Application', 'DigiSigner Applicants', 'Required', '1.0', 'HR', '2026-12-19', 4, false, 'https://www.digisigner.com/online/documentList.xhtml', '', '', '', 'DigiSigner signed applicant documents', NOW(), NOW()),
  ('doc-ja-call-office', 'CaregiverOnboarding', 'Job Application', 'Call Office for Concerns', 'Optional', '1.0', 'HR / Office', '2026-12-19', 5, false, 'tel:9042220644', '', '', '', 'Phone: (904) 222-0644', NOW(), NOW()),
  ('doc-ja-email-office', 'CaregiverOnboarding', 'Job Application', 'Email to Office', 'Optional', '1.0', 'HR / Office', '2026-12-19', 6, false, 'mailto:care@besolutionshomecare.com', '', '', '', 'Email: care@besolutionshomecare.com', NOW(), NOW()),
  ('doc-ja-cred-roster', 'CaregiverOnboarding', 'Job Application', 'Credentialed Applicants Roster', 'Required', '1.0', 'HR / Compliance', '2026-12-19', 7, false, 'https://www.dropbox.com/scl/fo/0f2gh0kiqfakb31e16fze/AFr3KkYKhVMwmSFm2lzxsx0?rlkey=e1ma6xtcxd5a5ofl81u4qlm08&st=gpyr69re&dl=0', '', '', '', 'Dropbox folder for credentialed applicants roster', NOW(), NOW())
ON CONFLICT ("id") DO UPDATE SET
  "title" = EXCLUDED."title",
  "category" = EXCLUDED."category",
  "fileUrl" = EXCLUDED."fileUrl",
  "onlineFormUrl" = EXCLUDED."onlineFormUrl",
  "eSignUrl" = EXCLUDED."eSignUrl",
  "notes" = EXCLUDED."notes",
  "isRetired" = false,
  "updatedAt" = NOW();
