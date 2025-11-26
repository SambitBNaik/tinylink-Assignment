import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET(
    request: Request,
    { params }: { params: Promise<{ code: string }> }
) {
    const code = (await params).code
    const link = await prisma.link.findUnique({
        where: { shortCode: code },
    })

    if (!link) {
        return NextResponse.json({ error: 'Link not found' }, { status: 404 })
    }

    return NextResponse.json(link)
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ code: string }> }
) {
    const code = (await params).code
    try {
        await prisma.link.delete({
            where: { shortCode: code },
        })
        return new NextResponse(null, { status: 204 })
    } catch (error) {
        // Prisma throws if record not found
        return NextResponse.json({ error: 'Link not found' }, { status: 404 })
    }
}
