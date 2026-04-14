"use client";

import Link from "next/link";

const STATUS_COLORS = {
  unread: "bg-gray-100 text-gray-600",
  reading: "bg-blue-100 text-blue-700",
  read: "bg-green-100 text-green-700",
  wishlist: "bg-yellow-100 text-yellow-700",
};

const STATUS_LABELS = {
  unread: "Unread",
  reading: "Reading",
  read: "Read",
  wishlist: "Wishlist",
};

function StarRating({ rating }) {
  if (!rating) return null;
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${star <= rating ? "text-yellow-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function BookCard({ book }) {
  return (
    <Link href={`/library/${book.id}`} className="group block">
      <div className="flex gap-3 p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-purple-200 transition-all">
        {/* Cover */}
        <div className="flex-shrink-0 w-14 h-20 rounded-lg overflow-hidden bg-gray-100 shadow-sm">
          {book.coverUrl ? (
            <img
              src={book.coverUrl}
              alt={`${book.title} cover`}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-100 to-purple-200">
              <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-gray-900 leading-tight line-clamp-2 group-hover:text-purple-700 transition-colors">
              {book.title}
            </h3>
            <span
              className={`flex-shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[book.status] ?? STATUS_COLORS.unread}`}
            >
              {STATUS_LABELS[book.status] ?? book.status}
            </span>
          </div>

          {book.author && (
            <p className="text-xs text-gray-500 mt-0.5 truncate">{book.author}</p>
          )}

          <div className="flex items-center gap-3 mt-2">
            <StarRating rating={book.rating} />
            {book.genre && (
              <span className="text-xs text-gray-400 truncate">{book.genre}</span>
            )}
            {book.pages && (
              <span className="text-xs text-gray-400 ml-auto">{book.pages}p</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
