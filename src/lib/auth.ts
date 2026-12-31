import { createHmac, timingSafeEqual } from "node:crypto";

const secret = () => {
  const s = process.env.AUTH_SECRET;
  if (!s) throw new Error("AUTH_SECRET is not set");
  return s;
};
const mac = (v: string) =>
  createHmac("sha256", secret()).update(v).digest("hex");

export function signSession(role: string, now = Date.now()) {
  const body = `${role}.${now + 8 * 3600_000}`;
  return `${body}.${mac(body)}`;
}

export function readRole(token: string | undefined, now = Date.now()) {
  const [role, expires, sig] = (token ?? "").split(".");
  const exp = Number(expires);
  if (!role || !sig || !Number.isFinite(exp) || exp < now) return null;
  const good = Buffer.from(mac(`${role}.${expires}`));
  const given = Buffer.from(sig);
  return good.length === given.length && timingSafeEqual(good, given)
    ? role
    : null;
}
