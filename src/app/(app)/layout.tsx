import { DashboardShell } from '@/components/layout/navigation'

/* App (authenticated dashboard) layout wraps feature pages with the dashboard shell */
export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <DashboardShell>{children}</DashboardShell>
}
