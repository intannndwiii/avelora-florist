import { redirect } from 'next/navigation';
import { getSessionUser } from '@/lib/auth';
import KasirShell from '@/components/kasir/KasirShell';

export default async function KasirLayout({ children }) {
  const user = await getSessionUser();
  if (!user) {
    redirect('/login');
  }

  const plainUser = JSON.parse(JSON.stringify(user));

  return <KasirShell user={plainUser}>{children}</KasirShell>;
}