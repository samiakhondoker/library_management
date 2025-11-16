import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { getAllIssues, createIssue, getBookById } from '@/lib/models'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const issues = await getAllIssues()
    
    // Populate book details
    const issuesWithBooks = await Promise.all(
      issues.map(async (issue) => {
        const book = await getBookById(issue.bookId)
        return {
          ...issue,
          book: book ? { title: book.title, author: book.author } : null,
        }
      })
    )

    return NextResponse.json(issuesWithBooks)
  } catch (error) {
    console.error('Error fetching issues:', error)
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
    const { studentName, bookId, issueDate } = body

    // Validation
    if (!studentName || !bookId || !issueDate) {
      return NextResponse.json(
        { error: 'Student name, book ID, and issue date are required' },
        { status: 400 }
      )
    }

    // Check if book exists
    const book = await getBookById(bookId)
    if (!book) {
      return NextResponse.json(
        { error: 'Book not found' },
        { status: 404 }
      )
    }

    // Check available copies
    const { getAllIssues } = await import('@/lib/models')
    const allIssues = await getAllIssues()
    const issuedCount = allIssues.filter(
      (issue) => issue.bookId === bookId && issue.status === 'issued'
    ).length

    if (issuedCount >= book.copies) {
      return NextResponse.json(
        { error: 'No copies available for this book' },
        { status: 400 }
      )
    }

    const issueId = await createIssue({
      studentName,
      bookId,
      issueDate: new Date(issueDate),
      returnDate: null,
      status: 'issued',
    })

    return NextResponse.json({ id: issueId, message: 'Book issued successfully' }, { status: 201 })
  } catch (error) {
    console.error('Error creating issue:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

