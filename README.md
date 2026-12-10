# \# Job Application Tracker

# 

# A Google Sheet that stores your job applications, plus a small web dashboard (Google Apps Script) for adding and updating them from any device. Your data stays in your own Sheet.

# 

# \## Features

# 

# \- Add applications and update their status from a simple dashboard

# \- Status counts, search and a filter by status

# \- Source, CV version and follow-up date for each application

# \- Overdue follow-ups turn red

# \- Works on desktop and phone

# 

# \## Files

# 

# | File | Purpose |

# | --- | --- |

# | `Code.gs` | Backend: reads and writes the Sheet |

# | `Index.html` | Dashboard page served by Apps Script |

# | Template Sheet | The Applications and Summary tabs the code expects |

# 

# \## Setup

# 

# 1\. Open the tracker Sheet and go to \*\*Extensions → Apps Script\*\*.

# 2\. Paste the contents of `Code.gs` into the `Code` file.

# 3\. Add an HTML file named exactly `Index` and paste in `Index.html`. Save.

# 4\. Click \*\*Deploy → New deployment → Web app\*\*. Set \*\*Execute as\*\* to \*Me\* and \*\*Who has access\*\* to \*Only myself\*, then click Deploy.

# 5\. Authorize the app. Google shows an "unverified app" warning because it is your own script. Choose \*\*Advanced\*\*, then \*\*Go to project\*\*, then \*\*Allow\*\*.

# 6\. Open the Web app URL (it ends in `/exec`) and bookmark it.

# 

# After you change the code, redeploy with \*\*Deploy → Manage deployments → Edit → New version\*\*.

# 

# \## Sheet layout

# 

# The `Applications` tab must keep these columns in this order, starting in row 1:

# 

# | A | B | C | D | E | F | G | H | I | J |

# | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

# | Company | Role | Date applied | Status | Job link | Next step | Notes | Source | CV version | Follow-up date |

# 

# Statuses: Wishlist, Applied, Screening, Interview, Offer, Rejected.

# 

# If you rename the tab, change `SHEET` at the top of `Code.gs`. Do not reorder columns A to J.

# 

# \## Notes

# 

# \- Open the dashboard through the Web app URL. Opening `Index.html` as a file will not work, because the `google` object only exists when Apps Script serves the page.

# \- Edits made directly in the Sheet appear in the dashboard after you click \*\*Refresh\*\*.

# \- If the Sheet changes while the dashboard is open, a change from the dashboard is refused with "The sheet changed. Refresh and try again", so it never lands on the wrong row.

