# Deploy the Mutqin collector (one-time, free)

The leads spreadsheet is already in Hazem’s Google Drive:

https://docs.google.com/spreadsheets/d/1fERQUGxbfQqHATtUaJEgchWNSVc3QrFz2BGKgwR-vdU/edit

The Drive MCP cannot deploy Google Apps Script, so this last step has to be done in the browser.

## The only required step

1. Open the spreadsheet above.
2. **Extensions → Apps Script**.
3. Delete any placeholder code. Paste the full contents of `Code.gs` (this folder) and click **Save**.
4. Click **Deploy → New deployment**.
5. Click the gear / type selector and choose **Web app**.
6. Set:
   - **Description:** `Mutqin leads and usage`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
7. Click **Deploy**, approve the Google permissions prompt, and **copy the Web app URL** (it ends in `/exec`).
8. Paste that URL as `endpoint` in `config.js` at the site root:

```js
window.MUTQIN_CONFIG = {
  endpoint: "https://script.google.com/macros/s/PASTE_ID_HERE/exec"
};
```

9. Commit / upload the updated `config.js` (do not put the sheet itself in the public repo; the `/exec` URL only allows the app to append rows).

Until step 8 is done, the live site still shows the form and unlocks the report, and it queues events in the browser. It cannot write to the Sheet.

To check that the deployment works, open the `/exec` URL in a browser — it should return `{"ok":true,"service":"mutqin"}`.
