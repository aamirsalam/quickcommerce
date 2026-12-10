import { cookies } from 'next/headers';
import { parseRole, ROLE_COOKIE, type DemoRole } from './role';

/** The current demo role, read from a cookie. Stands in for real sign-in in phase 1. */
export async function getRole(): Promise<DemoRole> {
  return parseRole((await cookies()).get(ROLE_COOKIE)?.value);
}
