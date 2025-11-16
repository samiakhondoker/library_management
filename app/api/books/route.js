import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { getAllBooks, createBook } from '@/lib/models'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const books = await getAllBooks()
    return NextResponse.json(books)
  } catch (error) {
    console.error('Error fetching books:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { title, author, copies } = body

    // Validation
    if (!title || !author || !copies) {
      return NextResponse.json(
        { error: 'Title, author, and copies are required' },
        { status: 400 }
      )
    }

    if (typeof copies !== 'number' || copies < 1) {
      return NextResponse.json(
        { error: 'Copies must be a positive number' },
        { status: 400 }
      )
    }

    const bookId = await createBook({ title, author, copies })
    return NextResponse.json({ id: bookId, message: 'Book created successfully' }, { status: 201 })
  } catch (error) {
    console.error('Error creating book:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

