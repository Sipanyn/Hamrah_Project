
import chromium from "@sparticuz/chromium";
import { existsSync } from "node:fs";
import path from "node:path";

function getLocalChromePath(): string {
  const candidates = [
    process.env.CHROME_EXECUTABLE_PATH,
    path.join(
      process.env.PROGRAMFILES || "C:\\Program Files",
      "Google/Chrome/Application/chrome.exe"
    ),
    path.join(
      process.env["PROGRAMFILES(X86)"] || "C:\\Program Files (x86)",
      "Google/Chrome/Application/chrome.exe"
    ),
    path.join(
      process.env.LOCALAPPDATA || "",
      "Google/Chrome/Application/chrome.exe"
    ),
    path.join(
      process.env["PROGRAMFILES(X86)"] || "C:\\Program Files (x86)",
      "Microsoft/Edge/Application/msedge.exe"
    ),
  ];

  const chromePath = candidates.find(
    (candidate) => candidate && existsSync(candidate)
  );

  if (!chromePath) {
    throw new Error(
      "Chrome or Edge not found. Set CHROME_EXECUTABLE_PATH."
    );
  }

  return chromePath;
}

export async function getBrowserConfig() {
  const isWindows = process.platform === "win32";

  return {
    args: isWindows
      ? ["--no-sandbox", "--disable-setuid-sandbox"]
      : chromium.args,
    executablePath: isWindows
      ? getLocalChromePath()
      : await chromium.executablePath(),
    headless: true as const,
  };
}
