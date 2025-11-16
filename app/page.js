import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BookOpen, Users, Library, ArrowRight } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">Library Management</h1>
          <div className="space-x-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Modern Library Management System
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Efficiently manage your library books, track issues, and monitor inventory
            with our comprehensive management system.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <BookOpen className="h-12 w-12 text-indigo-600 mb-4" />
              <CardTitle>Book Management</CardTitle>
              <CardDescription>
                Add, edit, and manage your library collection with ease
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Users className="h-12 w-12 text-indigo-600 mb-4" />
              <CardTitle>Issue Tracking</CardTitle>
              <CardDescription>
                Track book issues and returns with detailed student information
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Library className="h-12 w-12 text-indigo-600 mb-4" />
              <CardTitle>Dashboard Analytics</CardTitle>
              <CardDescription>
                Monitor your library statistics and inventory at a glance
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <div className="text-center">
          <Link href="/register">
            <Button size="lg" className="text-lg px-8">
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}

