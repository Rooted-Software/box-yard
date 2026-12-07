#!/usr/bin/env node
// `npx github:AgentSystemLabs/box-yard`: install Box Yard on first run, then start it (launcher/main.mjs, docs/npx.md).
// This file only checks Node's version, in syntax any Node still parses, so an old Node gets a clear message rather
// than a syntax error from the launcher.
var major = Number(process.versions.node.split(".")[0])
if (major !== 26) {
  console.error(
    "\n✗ Box Yard needs Node.js 26.x; this is " +
      process.version +
      ".\n  → Install it from https://nodejs.org (with nvm: nvm install 26 && nvm use 26), then run the command again.\n",
  )
  process.exit(1)
}
import("../launcher/main.mjs").then(
  function (m) {
    return m.main(process.argv.slice(2)).then(function (code) {
      process.exitCode = code
    })
  },
  function (err) {
    console.error(err)
    process.exit(1)
  },
)
