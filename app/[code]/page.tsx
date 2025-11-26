import { prisma } from '@/lib/prisma'
import { redirect, notFound } from 'next/navigation'

export default async function RedirectPage({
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

    // Update stats
    await prisma.link.update({
        where: { id: link.id },
        data: {
            clicks: { increment: 1 },
            lastClickedAt: new Date(),
        },
    })

    redirect(link.originalUrl)
}
