import { Header } from '@/components/Header'
import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar, Clock, MousePointer } from 'lucide-react'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function StatsPage({
    params,
}: {
    params: Promise<{ code: string }>
}) {
    const code = (await params).code
    const link = await prisma.link.findUnique({
        where: { shortCode: code },
    })

    if (!link) {
        notFound()
    }

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
            <Header />
            <main className="container mx-auto px-4 py-8 max-w-3xl">
                <Link href="/" className="inline-flex items-center text-gray-500 hover:text-indigo-600 mb-6">
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Back to Dashboard
                </Link>

                <div className="bg-white rounded-lg shadow-sm border p-8">
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-gray-900 mb-1">Link Statistics</h1>
                        <p className="text-gray-500">
                            Stats for <span className="font-mono font-medium text-indigo-600">{link.shortCode}</span>
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-indigo-50 p-6 rounded-lg border border-indigo-100">
                            <div className="flex items-center text-indigo-600 mb-2">
                                <MousePointer className="w-5 h-5 mr-2" />
                                <span className="font-medium">Total Clicks</span>
                            </div>
                            <p className="text-3xl font-bold text-gray-900">{link.clicks}</p>
                        </div>

                        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                            <div className="flex items-center text-gray-600 mb-2">
                                <Clock className="w-5 h-5 mr-2" />
                                <span className="font-medium">Last Clicked</span>
                            </div>
                            <p className="text-lg font-semibold text-gray-900">
                                {link.lastClickedAt ? new Date(link.lastClickedAt).toLocaleDateString() : 'Never'}
                            </p>
                            {link.lastClickedAt && (
                                <p className="text-sm text-gray-500">{new Date(link.lastClickedAt).toLocaleTimeString()}</p>
                            )}
                        </div>

                        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                            <div className="flex items-center text-gray-600 mb-2">
                                <Calendar className="w-5 h-5 mr-2" />
                                <span className="font-medium">Created At</span>
                            </div>
                            <p className="text-lg font-semibold text-gray-900">
                                {new Date(link.createdAt).toLocaleDateString()}
                            </p>
                        </div>
                    </div>

                    <div className="border-t pt-6">
                        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-3">Original URL</h3>
                        <div className="bg-gray-50 p-4 rounded-md border break-all text-gray-700">
                            {link.originalUrl}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
