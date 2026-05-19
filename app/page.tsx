import HeroSection from '@/components/HeroSection'
import BookCard from '@/components/BookCard'
import { Button } from '@/components/ui/button'
import React from 'react'
import { sampleBooks } from '@/lib/constant'
const page = () => {
  return (
    <main className='mt-10 wrapper container'>
    <HeroSection/>
    <div className='library-books-grid'>
      {
        sampleBooks.map((book) => (
          <BookCard key={book._id} title={book.title} author={book.author} coverURL={book.coverURL} slug={book.slug} covercolor={book.coverColor}/>
        ))
      }
    </div>
    </main>
  )
}

export default page