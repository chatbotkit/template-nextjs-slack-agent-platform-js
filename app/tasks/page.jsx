import { Suspense } from 'react'

import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'

import authOptions from '@/lib/auth-options'
import { getBillingStatusForUser } from '@/lib/billing'

import TasksPage from './tasks-page'

export default async function Page() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/auth/signin')
  }

  const billing = await getBillingStatusForUser(session.user)

  if (!billing.hasAccess) {
    redirect('/billing')
  }

  return (
    <Suspense fallback={null}>
      <TasksPage
        userName={session?.user?.name}
        userImage={session?.user?.image}
      />
    </Suspense>
  )
}
