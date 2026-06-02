import { NextResponse } from "next/server";

export async function POST() {
  try {
    const { mkdirSync } = await import("fs");
    const { homedir } = await import("os");
    const { join } = await import("path");
    
    const dirEnv = process.env["DIR"];
    if (dirEnv && dirEnv.trim()) {
      const dir = join(homedir(), dirEnv.trim());
      mkdirSync(dir, { recursive: true });
      return NextResponse.json({ cwd: dir });
    } else {
      const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      const dir = join(homedir(), `pi-cwd-${date}`);
      mkdirSync(dir, { recursive: true });
      return NextResponse.json({ cwd: dir });
    }
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}