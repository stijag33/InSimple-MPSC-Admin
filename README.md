# InSimple MPSC — Admin CMS

This folder contains only the files required for the separate Admin CMS frontend and its initial Firebase rules/configuration.

## Upload
Extract this ZIP, then upload the contents of this folder to your Admin CMS GitHub repository. Do not upload the ZIP file itself.

## Run locally
1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env.local`. Add Firebase Web App settings later, during the Firebase setup phase.
3. Run `npm install`
4. Run `npm run dev`

## Critical security warning
This is a visual Admin CMS preview only. Admin sign-in, role provisioning, content management operations and audit logs are not implemented. Do not connect real student data or perform real administrative operations until authentication, server-side admin role provisioning, and Firestore/Storage rules have been fully implemented and tested.

The included Firestore and Storage rules are starter rules, not a production security review. Do not deploy them without reviewing and testing them. Never allow a browser user to grant themselves an admin role. Never upload Firebase service-account keys or private server credentials.
