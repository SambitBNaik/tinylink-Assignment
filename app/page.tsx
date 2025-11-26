import { Header } from '@/components/Header'
import { CreateLinkForm } from '@/components/CreateLinkForm'
import { LinkTable } from '@/components/LinkTable'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const links = await prisma.link.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Manage your short links and view their performance.</p>
        </div>

        <CreateLinkForm />

        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Your Links</h2>
          <LinkTable links={links} />
        </div>
      </main>
    </div>
  )
}
