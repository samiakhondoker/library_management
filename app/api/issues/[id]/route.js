import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { getIssueById, updateIssue } from '@/lib/models'

export async function GET(request, { params }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const issue = await getIssueById(params.id)
    if (!issue) {
      return NextResponse.json({ error: 'Issue not found' }, { status: 404 })
    }

    return NextResponse.json(issue)
  } catch (error) {
    console.error('Error fetching issue:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(request, { params }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { studentName, bookId, issueDate, returnDate, status } = body

    // Validation
    if (!studentName || !bookId || !issueDate || !status) {
      return NextResponse.json(
        { error: 'Student name, book ID, issue date, and status are required' },
        { status: 400 }
      )
    }

    const updateData = {
      studentName,
      bookId,
      issueDate: new Date(issueDate),
      status,
    }

    if (returnDate) {
      updateData.returnDate = new Date(returnDate)
    }

    const result = await updateIssue(params.id, updateData)
    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Issue not found' }, { status: 404 })
    }

    return NextResponse.json({ message: 'Issue updated successfully' })
  } catch (error) {
    console.error('Error updating issue:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PATCH(request, { params }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { returnDate } = body

    const issue = await getIssueById(params.id)
    if (!issue) {
      return NextResponse.json({ error: 'Issue not found' }, { status: 404 })
    }

    const result = await updateIssue(params.id, {
      returnDate: returnDate ? new Date(returnDate) : new Date(),
      status: 'returned',
    })

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Issue not found' }, { status: 404 })
    }

    return NextResponse.json({ message: 'Book returned successfully' })
  } catch (error) {
    console.error('Error returning book:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

