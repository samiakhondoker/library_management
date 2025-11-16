import clientPromise from './mongodb'
import { ObjectId } from 'mongodb'

const dbName = 'library_management'

export async function getUserByEmail(email) {
  const client = await clientPromise
  const db = client.db(dbName)
  const user = await db.collection('users').findOne({ email })
  return user
}

export async function createUser(email, hashedPassword) {
  const client = await clientPromise
  const db = client.db(dbName)
  const result = await db.collection('users').insertOne({
    email,
    password: hashedPassword,
    createdAt: new Date(),
  })
  return result.insertedId
}

export async function getAllBooks() {
  const client = await clientPromise
  const db = client.db(dbName)
  const books = await db.collection('books').find({}).toArray()
  return books
}

export async function getBookById(id) {
  const client = await clientPromise
  const db = client.db(dbName)
  const book = await db.collection('books').findOne({ _id: new ObjectId(id) })
  return book
}

export async function createBook(bookData) {
  const client = await clientPromise
  const db = client.db(dbName)
  const result = await db.collection('books').insertOne({
    ...bookData,
    createdAt: new Date(),
  })
  return result.insertedId
}

export async function updateBook(id, bookData) {
  const client = await clientPromise
  const db = client.db(dbName)
  const result = await db.collection('books').updateOne(
    { _id: new ObjectId(id) },
    { $set: { ...bookData, updatedAt: new Date() } }
  )
  return result
}

export async function deleteBook(id) {
  const client = await clientPromise
  const db = client.db(dbName)
  const result = await db.collection('books').deleteOne({ _id: new ObjectId(id) })
  return result
}

export async function getAllIssues() {
  const client = await clientPromise
  const db = client.db(dbName)
  const issues = await db.collection('issues').find({}).toArray()
  return issues
}

export async function getIssueById(id) {
  const client = await clientPromise
  const db = client.db(dbName)
  const issue = await db.collection('issues').findOne({ _id: new ObjectId(id) })
  return issue
}

export async function createIssue(issueData) {
  const client = await clientPromise
  const db = client.db(dbName)
  const result = await db.collection('issues').insertOne({
    ...issueData,
    createdAt: new Date(),
  })
  return result.insertedId
}

export async function updateIssue(id, issueData) {
  const client = await clientPromise
  const db = client.db(dbName)
  const result = await db.collection('issues').updateOne(
    { _id: new ObjectId(id) },
    { $set: { ...issueData, updatedAt: new Date() } }
  )
  return result
}

export async function getDashboardStats() {
  const client = await clientPromise
  const db = client.db(dbName)
  
  const totalBooks = await db.collection('books').countDocuments()
  
  const books = await db.collection('books').find({}).toArray()
  const totalCopies = books.reduce((sum, book) => sum + (book.copies || 0), 0)
  
  const issuedBooks = await db.collection('issues').countDocuments({ status: 'issued' })
  
  const availableBooks = totalCopies - issuedBooks
  
  return {
    totalBooks,
    totalCopies,
    issuedBooks,
    availableBooks,
  }
}

