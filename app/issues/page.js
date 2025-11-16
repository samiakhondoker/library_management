'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useToast } from '@/hooks/use-toast'
import { Plus, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { format } from 'date-fns'

export default function IssuesPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [issues, setIssues] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isReturnDialogOpen, setIsReturnDialogOpen] = useState(false)
  const [issueToReturn, setIssueToReturn] = useState(null)

  useEffect(() => {
    fetchIssues()
  }, [])

  const fetchIssues = async () => {
    try {
      const response = await fetch('/api/issues')
      if (response.ok) {
        const data = await response.json()
        setIssues(data)
      } else {
        if (response.status === 401) {
          router.push('/login')
        } else {
          toast({
            title: 'Error',
            description: 'Failed to fetch issues',
            variant: 'destructive',
          })
        }
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch issues',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleReturn = async () => {
    if (!issueToReturn) return

    try {
      const response = await fetch(`/api/issues/${issueToReturn._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          returnDate: new Date().toISOString(),
        }),
      })

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Book returned successfully',
        })
        fetchIssues()
      } else {
        const data = await response.json()
        toast({
          title: 'Error',
          description: data.error || 'Failed to return book',
          variant: 'destructive',
        })
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to return book',
        variant: 'destructive',
      })
    } finally {
      setIsReturnDialogOpen(false)
      setIssueToReturn(null)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Issues</h1>
            <p className="text-gray-600">Track all book issues and returns</p>
          </div>
          <Link href="/issues/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Issue Book
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Issues</CardTitle>
            <CardDescription>A list of all book issues in your library</CardDescription>
          </CardHeader>
          <CardContent>
            {issues.length === 0 ? (
              <p className="text-center py-8 text-gray-500">No issues found. Issue your first book!</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student Name</TableHead>
                    <TableHead>Book</TableHead>
                    <TableHead>Issue Date</TableHead>
                    <TableHead>Return Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {issues.map((issue) => (
                    <TableRow key={issue._id.toString()}>
                      <TableCell className="font-medium">{issue.studentName}</TableCell>
                      <TableCell>
                        {issue.book ? (
                          <div>
                            <div className="font-medium">{issue.book.title}</div>
                            <div className="text-sm text-muted-foreground">{issue.book.author}</div>
                          </div>
                        ) : (
                          'Book not found'
                        )}
                      </TableCell>
                      <TableCell>
                        {issue.issueDate
                          ? format(new Date(issue.issueDate), 'MMM dd, yyyy')
                          : 'N/A'}
                      </TableCell>
                      <TableCell>
                        {issue.returnDate
                          ? format(new Date(issue.returnDate), 'MMM dd, yyyy')
                          : 'Not returned'}
                      </TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            issue.status === 'issued'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-green-100 text-green-800'
                          }`}
                        >
                          {issue.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        {issue.status === 'issued' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setIssueToReturn(issue)
                              setIsReturnDialogOpen(true)
                            }}
                          >
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Return
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <Dialog open={isReturnDialogOpen} onOpenChange={setIsReturnDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Return Book</DialogTitle>
              <DialogDescription>
                Are you sure you want to mark this book as returned? This will update the status to "returned".
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsReturnDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleReturn}>
                Return Book
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

