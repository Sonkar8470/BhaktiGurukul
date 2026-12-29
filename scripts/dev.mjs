import { spawn } from "node:child_process";
import readline from "node:readline";

const isWindows = process.platform === "win32";

const services = [
  {
    name: "backend",
    cwd: "backend",
    args: ["run", "start:dev"],
    color: "\x1b[36m", // cyan
  },
  {
    name: "frontend",
    cwd: "frontend",
    args: ["run", "dev"],
    color: "\x1b[35m", // magenta
  },
];

const reset = "\x1b[0m";
const children = [];
let shuttingDown = false;

function prefixStream(stream, label, color, output) {
  if (!stream) return;
  const rl = readline.createInterface({ input: stream });
  rl.on("line", (line) => {
    output.write(`${color}[${label}]${reset} ${line}\n`);
  });
}

function stopChild(child) {
  if (!child || child.exitCode !== null || child.killed) return;
  if (isWindows) {
    spawn("taskkill", ["/pid", String(child.pid), "/t", "/f"], {
      stdio: "ignore",
    });
  } else {
    child.kill("SIGTERM");
  }
}

function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    stopChild(child);
  }
  setTimeout(() => process.exit(exitCode), 500);
}

for (const svc of services) {
  const child = spawn(
    isWindows ? "npm.cmd" : "npm",
    svc.args,
    {
      cwd: svc.cwd,
      shell: isWindows,
      env: { ...process.env, FORCE_COLOR: "1" },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );

  children.push(child);
  prefixStream(child.stdout, svc.name, svc.color, process.stdout);
  prefixStream(child.stderr, svc.name, svc.color, process.stderr);

  child.on("exit", (code, signal) => {
    if (shuttingDown) return;
    if (signal) {
      console.log(`${svc.color}[${svc.name}]${reset} stopped (${signal})`);
    } else {
      console.log(`${svc.color}[${svc.name}]${reset} exited with code ${code}`);
    }
    if (code && code !== 0) {
      shutdown(code);
    }
  });
}

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));
