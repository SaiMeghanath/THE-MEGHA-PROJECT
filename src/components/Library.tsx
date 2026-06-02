"use client";
 
import { useState } from "react";
import { motion } from "framer-motion";
import booksData from "../data/books.json";
 
interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  note: string;
  coverUrl?: string;
}
 
const books = booksData as Book[];
 
function BookCard({ book }: { book: Book }) {
  const [imgSrc, setImgSrc] = useState(book.coverUrl || "");
  const [imgFailed, setImgFailed] = useState(!book.coverUrl);
 
  const handleImgError = () => {
    if (imgSrc === book.coverUrl && book.isbn) {
      // Fallback to title-based Open Library cover
      setImgSrc(`https://covers.openlibrary.org/b/title/${encodeURIComponent(book.title.toLowerCase())}-L.jpg`);
    } else {
      setImgFailed(true);
    }
  };
 
  return (
    <motion.div
      whileHover={{ y: -4, borderColor: "#7C8BFF" }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex flex-col h-full bg-[#1A1A21] border rounded-[6px] overflow-hidden transition-colors duration-300"
      style={{ borderColor: "rgba(234, 234, 234, 0.07)" }}
    >
      {/* Cover Image (if available) or Matte Hardcover Fallbacks */}
      <div className="relative w-full h-[200px] bg-[#141419] flex justify-center items-center overflow-hidden border-b border-text/5 select-none">
        {!imgFailed && imgSrc ? (
          <>
            <img
              src={imgSrc}
              alt={book.title}
              referrerPolicy="no-referrer"
              onError={handleImgError}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              loading="lazy"
            />
            <div 
              className="absolute inset-0 pointer-events-none z-10" 
              style={{ backgroundImage: "linear-gradient(to bottom, transparent 60%, #1A1A21 100%)" }}
            />
          </>
        ) : (
          <div className="relative w-full h-full flex flex-col justify-center items-center p-6 text-center select-none bg-[#16161A]">
            {/* Premium Matte Book Jacket Fallback */}
            <span className="font-serif italic text-text/90 text-[1.3rem] font-medium leading-snug max-w-full line-clamp-3 px-3 z-10">
              {book.title}
            </span>
            <span className="font-sans text-muted/70 text-[0.72rem] font-light mt-2.5 tracking-wider uppercase z-10">
              {book.author}
            </span>
          </div>
        )}
      </div>
 
      {/* Book Metadata & Sincere Note */}
      <div className="flex flex-col p-5 flex-grow select-none">
        <span className="font-mono text-[9px] tracking-wider uppercase text-[#9A9AA4] font-medium mb-1">
          {book.author}
        </span>
        <h4 className="font-mono text-[10px] uppercase text-text/95 font-semibold tracking-wide mb-3 leading-snug line-clamp-2">
          {book.title}
        </h4>
        <p 
          className="font-serif italic text-[0.85rem] text-muted/90 leading-relaxed font-light pt-3 border-t border-text/5 select-text"
          style={{ marginTop: "0.75rem" }}
        >
          &ldquo;{book.note}&rdquo;
        </p>
      </div>
    </motion.div>
  );
}
 
export default function Library() {
  return (
    <div className="w-full mt-6 select-none">
      
      {/* Minimalist Subheading */}
      <div className="flex flex-col gap-1 border-b border-text/5 pb-4 mb-8">
        <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-accent font-semibold">
          The Library
        </span>
        <h3 className="font-serif italic text-2xl text-text font-normal leading-tight mt-1 select-text">
          &ldquo;Not a catalog. An intellectual fingerprint.&rdquo;
        </h3>
      </div>
 
      {/* Responsive Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
      
    </div>
  );
}
