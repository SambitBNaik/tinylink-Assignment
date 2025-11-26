'use client'

import Link from 'next/link'
import { Copy, Trash2, BarChart2 } from 'lucide-react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface LinkItem {
    id: string
    shortCode: string
    originalUrl: string
    clicks: number
    lastClickedAt: Date | string | null
    createdAt: Date | string
}

export function LinkTable({ links }: { links: LinkItem[] }) {
    const router = useRouter()
    const [deleting, setDeleting] = useState<string | null>(null)

    const copyToClipboard = (code: string) => {
        const url = `${window.location.origin}/${code}`
        navigator.clipboard.writeText(url)
    }

    const handleDelete = async (code: string) => {
        if (!confirm('Are you sure you want to delete this link?')) return
        setDeleting(code)
        try {
            await fetch(`/api/links/${code}`, { method: 'DELETE' })
            router.refresh()
        } catch (error) {
            console.error('Failed to delete', error)
        } finally {
            setDeleting(null)
        }
    }

    return (
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="px-6 py-3 font-medium text-gray-500">Short Code</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Original URL</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Clicks</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Last Clicked</th>
                            <th className="px-6 py-3 font-medium text-gray-500 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {links.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                                    No links created yet.
                                </td>
                            </tr>
                        ) : (
                            links.map((link) => (
                                <tr key={link.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-indigo-600">
                                        <div className="flex items-center space-x-2">
                                            <Link href={`/${link.shortCode}`} target="_blank" className="hover:underline">
                                                {link.shortCode}
                                            </Link>
                                            <button onClick={() => copyToClipboard(link.shortCode)} className="text-gray-400 hover:text-gray-600">
                                                <Copy className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 max-w-xs truncate" title={link.originalUrl}>
                                        {link.originalUrl}
                                    </td>
                                    <td className="px-6 py-4">{link.clicks}</td>
                                    <td className="px-6 py-4 text-gray-500">
                                        {link.lastClickedAt ? new Date(link.lastClickedAt).toLocaleDateString() : '-'}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end space-x-2">
                                            <Link href={`/code/${link.shortCode}`} className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-md">
                                                <BarChart2 className="w-4 h-4" />
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(link.shortCode)}
                                                disabled={deleting === link.shortCode}
                                                className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-md disabled:opacity-50"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
