AI Development Experience: Code0

I used the Code0 VS Code extension as an AI pair-programming assistant while building DevTrack, a MERN-stack issue tracker. I used it mainly for reviewing, hardening and testing the existing application, not for generating the whole app. I wrote the prompts so that Code0 explained problems and made targeted changes instead of rewriting working code. I then checked each result myself before keeping it.

How I worked with Code0

Scoped prompts. Each prompt named the files or workflows to look at and said what not to do (for example, "do not rewrite the files" or "do not create a new project").

Review first, change second. I asked Code0 to explain issues before it edited anything.

Independent verification. I ran the app, called the APIs and checked the database myself. I did not accept AI output on trust.

Branch-based changes. Fixes were made on a separate branch (devtrack-high-severity-fixes) so I could review the diffs before merging.

Activity 1: Reviewing the Mongoose schema design

Goal: Check that the data layer of DevTrack was sound before building more features on it.

Prompt given to Code0:

Review my DevTrack MERN project structure, especially models/User.js, models/Bug.js, and config/db.js.

Check:

Whether the Mongoose schemas are structured correctly.

Whether required fields and validation are appropriate.

Whether there are any security or data-integrity issues.

Whether the models are suitable for a software issue tracking system.

Do not rewrite the files or generate the entire application. Explain any issues and suggest improvements.

How Code0 helped: It reviewed the User and Bug models and the database connection config. It pointed out schema, validation and security concerns and suggested improvements, without rewriting the files.

What I independently verified:

Read each suggestion and confirmed it applied to my code (e.g. field types, required, enums, ref relationships).

Confirmed passwords are hashed and not returned in API responses.

Tested invalid input (missing fields, wrong enum values) and confirmed the API returns proper validation errors.

Checked documents in MongoDB (Compass / shell) to confirm the saved data matches the schema.

Outcome: [Describe the specific changes you made, e.g. "Added enum validation for bug status/priority, added timestamps, excluded password from queries."]

Activity 2: Fixing high-severity issues and verifying authorization

Goal: Fix high-severity security issues, mainly role-based access control, and prove the fixes work.

Task given to Code0 (run as a work item on branch devtrack-high-severity-fixes), with these checks listed explicitly:

npm start (run the server)

Verify Admin and reporter mutations are allowed

Verify a non-admin, non-reporter mutation is rejected with 403

Verify registration, login and protected reads still work

How Code0 helped: It worked through the outstanding fixes one at a time on the dedicated branch. After the changes, it ran the app and the listed checks. I limited it to a fixed list of commands so I always knew what it was executing.

What I independently verified:

Reviewed the git diff of the branch line by line before accepting it.

Tested with three users (Admin, bug reporter, unrelated user) in Postman/Thunder Client. Admin and reporter can update or delete a bug, and the unrelated user gets 403 Forbidden.

Confirmed registration, login and protected GET routes still work, and that requests without a valid JWT get 401.

Confirmed the failed request did not modify the database.

Outcome: [Describe the final result, e.g. "Update/delete bug routes now enforce ownership/admin checks; unauthorized users are rejected with 403; no regression in auth flow."]

Activity 3: Final review and end-to-end testing

Goal: Do a full review and test pass of the whole application before submission, without breaking working features.

Prompt given to Code0 (the opening of the prompt is below; paste the rest of your test list from the screenshot or chat history):

Perform a complete final review and testing of my existing DevTrack MERN application.

IMPORTANT:

Do not create a new project.

Do not redesign or rewrite working files unnecessarily.

Inspect the entire existing frontend and backend.

Preserve all existing functionality.

TEST THE FOLLOWING:

Registration, login and logout.

JWT authentication and protected routes.

Create, view, update and delete bugs.

Search, ... [continue with items 4 onward]

How Code0 helped: It inspected the frontend and backend and tested the main workflows. It reported bugs and gaps, which let me fix them without redesigning the app.

What I independently verified:

Manually walked through every workflow in the browser (register → login → create → edit → delete → logout).

Checked API responses (status codes and bodies) and the database state after each operation.

Re-tested every bug Code0 reported before and after fixing it.