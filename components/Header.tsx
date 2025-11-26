import Link from 'next/link'
import { Link as LinkIcon } from 'lucide-react'

export function Header() {
    return (
        <header className="border-b bg-white">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-2 text-xl font-bold text-indigo-600">
                    <LinkIcon className="w-6 h-6" />
                    <span>TinyLink</span>
                </Link>
                <nav>
                    <Link href="/" className="text-gray-600 hover:text-indigo-600 font-medium">
                        Dashboard
                    </Link>
                </nav>
            </div>
        </header>
    )
}
