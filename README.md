# Job Application Tracker

A Google Sheet-based job application tracker with a responsive web dashboard built using Google Apps Script. Your application data stays in your own Google Sheet.

## Features

- Add applications and update their status
- View status counts and active applications
- Search by company or role
- Filter applications by status
- Track source, CV version, next step, and follow-up date
- Highlight overdue follow-ups
- Use the dashboard on desktop or mobile

## Project Files

| File | Purpose |
| --- | --- |
| `Code.gs` | Apps Script backend that reads and updates the Sheet |
| `Index.html` | Web dashboard served by Apps Script |
| `Job Application Tracker - Template.xlsx` | Excel template for the expected Sheet structure |
| `README.md` | Setup and usage instructions |

## Setup

1. Open or create the Google Sheet you want to use as the tracker.
2. Add an `Applications` tab and use the column layout shown below.
3. Open **Extensions → Apps Script**.
4. Replace the contents of `Code.gs` with the contents of this project's `Code.gs`.
5. Choose **New → HTML** and name the file `Index`. Replace its contents with this project's `Index.html`.
6. Select **Deploy → New deployment**, choose **Web app**, and configure:
   - **Execute as:** Me
   - **Who has access:** Only myself
7. Click **Deploy** and authorize the app.

Google may show an **unverified app** warning for your personal Apps Script project:

1. Select **Advanced**.
2. Select **Go to project**.
3. Select **Allow**.

Open the Web app URL, which ends in `/exec`, and bookmark it.

After changing the Apps Script code, redeploy it with:

**Deploy → Manage deployments → Edit → New version**

## Sheet Layout

The `Applications` tab must keep these columns in this exact order:

| Column | Header |
| --- | --- |
| A | Company |
| B | Role |
| C | Date applied |
| D | Status |
| E | Job link |
| F | Next step |
| G | Notes |
| H | Source |
| I | CV version |
| J | Follow-up date |

Supported statuses:

- Wishlist
- Applied
- Screening
- Interview
- Offer
- Rejected

If you rename the `Applications` tab, update the `SHEET` value at the top of `Code.gs`. Do not reorder columns A through J.

## Usage Notes

- Open the dashboard through the Web app `/exec` URL. Opening `Index.html` directly will not work because the `google` object is provided only by Apps Script.
- Direct edits made in the Sheet are displayed after selecting **Refresh** in the dashboard.
- A dashboard update is rejected if the Sheet has changed since the row was loaded. Refresh and try again to prevent updates from landing on the wrong row.

