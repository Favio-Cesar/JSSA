import { createCookieSessionStorage } from "@remix-run/node";
import crypto from "crypto";

const sessionSecret = crypto.randomBytes(32).toString("hex");

const { getSession, commitSession } = createCookieSessionStorage({
  cookie: {
    name: "your-session-name",
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secrets: [sessionSecret],
    secure: process.env.NODE_ENV === "production",
  },
});

export { commitSession, getSession };
