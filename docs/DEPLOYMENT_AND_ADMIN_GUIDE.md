# B&E Home Care Employee Resource Center — Deployment, Provisioning & Admin Guide

## 1. Solution Overview
- **Solution Name:** `be-homecare-intranet-client-side-solution`
- **SPFx Version:** 1.24.1 (Heft build rig, React 18.3.1, TypeScript 5.8.3, Fluent UI React v8)
- **Web Part Title:** `B&E Home Care Employee Resource Center`
- **Package Output:** `sharepoint/solution/be-homecare-intranet.sppkg`

---

## 2. Build & Production Packaging Instructions
Run the following commands from the repository root (`D:\Working Projects\BE-HomeCare-Intranet`):

```powershell
# 1. Install dependencies (if fresh clone)
npm install

# 2. Run unit tests & lint check
npx heft test

# 3. Build production bundle
npx heft build --production

# 4. Package production .sppkg
npx heft package-solution --production
```

The production package is generated at:
`sharepoint/solution/be-homecare-intranet.sppkg`

---

## 3. SharePoint App Catalog & Site Deployment
> **Role Required:** SharePoint Administrator or Tenant App Catalog Administrator.

1. Open the **SharePoint Admin Center** -> **More features** -> **Apps** -> **App Catalog**.
2. Go to **Apps for SharePoint** and upload `sharepoint/solution/be-homecare-intranet.sppkg`.
3. In the trust dialog:
   - Check **"Make this solution available to all sites in the organization"** (optional; `skipFeatureDeployment: true` is enabled) OR deploy specifically to the **B&E Home Care Communication Site**.
   - Click **Deploy**.
4. If not tenant-wide deployed, navigate to the B&E Home Care Communication Site -> **Site contents** -> **New** -> **App** -> add **be-homecare-intranet-client-side-solution**.

### Adding the Web Part to the Communication Site Homepage
> **Role Required:** Site Owner / Site Editor.

1. Navigate to the B&E Home Care Communication Site homepage and click **Edit**.
2. Add a **Full-width section** or **One-column section**.
3. Click **+** and search for **B&E Home Care Employee Resource Center**.
4. Select the web part and click **Republish**.

---

## 4. SharePoint Lists & Document Libraries Provisioning
> **Role Required:** Site Owner or SharePoint Administrator.

The web part includes graceful defaults during initial setup, and the **Admin Center -> Provisioning Status** tab shows live provisioning status for every list and library below.

### Required SharePoint Lists

#### 1. `ERCCategories`
- **Read:** All Employees (`Site Visitors` / `Everyone except external users`)
- **Write:** `Management`, `IT`
- **Columns:**
  - `Title` (Single line of text) — Category display name
  - `CategoryKey` (Single line of text) — e.g. `daily-operations`
  - `Description` (Multiple lines of text)
  - `IconName` (Single line of text) — Fluent UI icon name
  - `SortOrder` (Number)
  - `IsDefaultExpanded` (Yes/No)
  - `IsEnabled` (Yes/No)

#### 2. `ERCApplications`
- **Read:** All Employees
- **Write:** `Management`, `IT`
- **Columns:**
  - `Title` (Single line of text) — Application name (note: Asana is blocked)
  - `AppKey` (Single line of text)
  - `CategoryKey` (Single line of text) — Matches `ERCCategories.CategoryKey`
  - `AppUrl` (Single line of text)
  - `IsPendingUrl` (Yes/No)
  - `PendingNote` (Single line of text)
  - `Description` (Multiple lines of text)
  - `IconName` (Single line of text)
  - `LogoUrl` (Single line of text)
  - `SortOrder` (Number)
  - `IsEnabled` (Yes/No)
  - `IsExternal` (Yes/No)

#### 3. `ERCFavorites`
- **Read / Write:** All authenticated employees (enable **Item-level Permissions** in List Advanced Settings: *"Read items that were created by the user"* and *"Create items and edit items that were created by the user"*).
- **Columns:**
  - `Title` (Single line of text)
  - `UserLogin` (Single line of text, indexed)
  - `FavoriteAppIds` (Multiple lines of text — comma-separated `AppKey` values)

#### 4. `ERCAnnouncements`
- **Read:** All Employees
- **Write:** `Management`, `IT`, `HR`
- **Columns:**
  - `Title` (Single line of text)
  - `ShortDescription` (Multiple lines of text)
  - `FullBody` (Multiple lines of text)
  - `PublishedDate` (Date and Time)
  - `AuthorName` (Single line of text)
  - `ThumbnailUrl` (Single line of text)
  - `LinkUrl` (Single line of text)
  - `IsPinned` (Yes/No)

#### 5. `ERCRoleMappings`
- **Read:** All Employees
- **Write:** `Management`, `IT`
- **Columns:**
  - `Title` (Single line of text) — Must match one of the 10 role groups (`Office Staff`, `Virtual Assistants`, `Intake`, `Scheduling`, `HR`, `Billing`, `Marketing`, `Management`, `IT`, `ACMA Staff`)
  - `AllowedCategoryIds` (Multiple lines of text — comma-separated)
  - `AllowedResourceKeys` (Multiple lines of text — comma-separated)
  - `CanAccessClientOnboarding` (Yes/No)
  - `CanAccessCaregiverOnboarding` (Yes/No)
  - `IsAdminRole` (Yes/No)

#### 6. `ERCCultureContent`
- **Read:** All Employees
- **Write:** `Management`, `IT`
- **Columns:**
  - `Title` (Single line of text)
  - `MissionTitle` (Single line of text)
  - `MissionText` (Multiple lines of text)
  - `VisionTitle` (Single line of text)
  - `VisionText` (Multiple lines of text)
  - `CoreValuesTitle` (Single line of text)
  - `CoreValuesJson` (Multiple lines of text — JSON array of `{ id, title, description }`)
  - `IsPlaceholder` (Yes/No)

#### 7. `ERCResources`
- **Read:** All Employees
- **Write:** `Management`, `IT`
- **Columns:**
  - `Title` (Single line of text)
  - `ResourceKey` (Single line of text)
  - `Description` (Multiple lines of text)
  - `ResourceUrl` (Single line of text)
  - `IsPlaceholderUrl` (Yes/No)
  - `IconName` (Single line of text)
  - `SortOrder` (Number)
  - `IsExternal` (Yes/No)

### Required Document Libraries (Versioning Enabled)

#### 1. `ClientOnboardingTemplates`
- **Permissions:** Break inheritance. Grant Read to `Office Staff`, `Virtual Assistants`, `Intake`, `Scheduling`, `Billing`, `Management`, `IT`. Grant Contribute/Edit to `Management`, `IT`, `Intake`, `Billing`. Deny/remove `Marketing` and `ACMA Staff` if restricted.
- **Columns:**
  - `Title` (Single line of text)
  - `Category` (Choice: `Intake & Referral`, `Admission`, `Private Pay`, `Start of Care`, `Payer-Specific`)
  - `RequiredStatus` (Choice: `Required`, `Optional`, `As Applicable`)
  - `DocVersion` (Single line of text)
  - `DocOwner` (Single line of text)
  - `ApprovalDate` (Date and Time)
  - `SortOrder` (Number)
  - `IsRetired` (Yes/No)
  - `OnlineFormUrl` (Single line of text)
  - `SecureSendUrl` (Single line of text)
  - `ESignUrl` (Single line of text)
  - `Notes` (Multiple lines of text)

#### 2. `CaregiverOnboardingTemplates`
- **Permissions:** Break inheritance. Grant Read to `Office Staff`, `Scheduling`, `HR`, `Management`, `IT`. Grant Contribute/Edit to `HR`, `Management`, `IT`. Remove access for unauthorized groups so restricted users cannot retrieve documents directly via REST.
- **Columns:** Same metadata columns as `ClientOnboardingTemplates`, with `Category` choices: `Application`, `Credentials`, `Agreements`, `Orientation`, `Activation`.

#### 3. `EmployeePolicies`
- **Permissions:** Read for all employees; Contribute/Edit for `Management`, `HR`, `IT`.

---

## 5. Security & Authentication Notes
- **Authentication:** Uses native Microsoft 365 / Microsoft Entra ID via SharePoint Online. No separate login or stored credentials.
- **MFA & Conditional Access:** Enforced at the Microsoft Entra ID tenant level.
- **Permission Enforcement:** UI role filtering is a UX convenience only. Actual security is enforced by SharePoint List/Library permissions (broken inheritance per SharePoint Group). If a user lacks SharePoint permission to a library, SharePoint returns HTTP 401/403 and the web part displays an Access Denied message.
- **PCI / HIPAA:** Never store payment card numbers, ACH account numbers, patient PHI, or employee SSNs in SharePoint lists or ordinary forms.

---

## 6. Testing Checklist
- [ ] Homepage renders inside SharePoint Communication Site without console errors.
- [ ] Official B&E Home Care logo renders with preserved aspect ratio and brand palette (`#1975AA`, `#F39A32`, `#B9935B`, `#64858D`, `#F4F5F6`, `#FFFFFF`).
- [ ] Mission, Vision, and all Core Values are permanently visible on the homepage.
- [ ] All 6 application categories appear in exact order; Daily Operations is expanded by default; Expand All / Collapse All and search work.
- [ ] Asana is absent; Jira is present; Coastal Care is marked URL Pending.
- [ ] Favorites persist per user in `ERCFavorites`.
- [ ] Announcements and Employee Resources render and link properly.
- [ ] Client Onboarding Center & Caregiver Recruitment & Onboarding Center render categories, metadata, and SharePoint file actions.
- [ ] Test with separate SharePoint accounts in restricted groups (e.g., `ACMA Staff` vs `HR` vs `Management`) to verify unauthorized users cannot retrieve restricted library files directly via `/_api/web/lists/getbytitle('CaregiverOnboardingTemplates')/items`.
- [ ] Verify desktop, tablet, and mobile responsive layouts and keyboard Tab/Enter/Space navigation.
