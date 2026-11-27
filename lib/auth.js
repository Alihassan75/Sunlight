import { cookies } from 'next/headers';
export async function isAdmin() {
  const store = await cookies();
  const token = store.get('sunlight_admin')?.value;
  return !!token && !!process.env.ADMIN_TOKEN && token === process.env.ADMIN_TOKEN;
}
