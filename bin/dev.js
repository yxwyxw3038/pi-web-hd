#!/usr/bin/env node
"use strict";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { spawn } = require("child_process");
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require("path");
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { parseArgs } = require("util");

const pkgDir = path.join(__dirname, "..");

const { values: cliArgs } = parseArgs({
  options: {
    port:     { type: "string", short: "p" },
    dir:      { type: "string", short: "d" },
  },
  strict: false,
});

const port = cliArgs.port ?? process.env.PORT ?? "30141";
const dir = cliArgs.dir ?? process.env.DIR ?? null;

const env = { ...process.env };
if (dir) {
  env.DIR = dir;
}

const nextBin = require.resolve("next/dist/bin/next", { paths: [pkgDir] });
const child = spawn(process.execPath, [nextBin, "dev", "-p", port], {
  cwd: pkgDir,
  stdio: "inherit",
  env,
});

child.on("exit", (code) => process.exit(code ?? 0));

