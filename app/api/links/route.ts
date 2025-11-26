import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'
import { nanoid } from 'nanoid'

export async function GET() {
    const links = await prisma.link.findMany({
        orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(links)
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { url, code } = body

        if (!url) {
            return NextResponse.json({ error: 'URL is required' }, { status: 400 })
        }

        // Basic URL validation
        try {
            new URL(url)
        } catch {
            return NextResponse.json({ error: 'Invalid URL' }, { status: 400 })
        }

        let shortCode = code
        if (!shortCode) {
            shortCode = nanoid(6)
        } else {
            // Validate custom code format [A-Za-z0-9]{6,8}
            if (!/^[A-Za-z0-9]{6,8}$/.test(shortCode)) {
                return NextResponse.json(
                    { error: 'Code must be 6-8 alphanumeric characters' },
                    { status: 400 }
                )
            }
        }

        // Check for duplicate code
        const existing = await prisma.link.findUnique({
            where: { shortCode },
        })

        if (existing) {
            return NextResponse.json(
                { error: 'Code already exists' },
                { status: 409 }
            )
        }

        const link = await prisma.link.create({
            data: {
                originalUrl: url,
                shortCode,
            },
        })

        return NextResponse.json(link, { status: 201 })
    } catch (error) {
        console.error('Error creating link:', error)
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        )
    }
}
