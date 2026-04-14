"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const STATUS_COLORS = {
  unread: "bg-gray-100 text-gray-600",
  reading: "bg-blue-100 text-blue-700",
  read: "bg-green-100 text-green-700",
  wishlist: "bg-yellow-100 text-yellow-700",
};

const STATUS_LABELS = {
  unread: "Unread",
  reading: "Currently Reading",
  read: "Read",
  wishlist: "Wishlist",
};

function StarRating({ rating }) {
  if (!rating) return <span className="text-gray-400 text-sm">No rating</span>;
  return (
    <div className="flex gap-1 items-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-5 h-5 ${star <= rating ? "text-yellow-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-sm text-gray-500 ml-1">{rating}/5</span>
    </div>
  );
}

export default function BookDetailPage({ params }) {
  const router = useRouter();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    async function load() {
      const { id } = await params;
      try {
        const res = await fetch(`/api/books/${id}`);
        if (!res.ok) { router.push("/library"); return; }
        const data = await res.json();
        setBook(data);
      } catch {
        router.push("/library");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [params, router]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await fetch(`/api/books/${book.id}`, { method: "DELETE" });
      router.push("/library");
    } catch {
      setDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!book) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => router.push("/library")}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors -ml-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-xl font-bold text-gray-900 truncate">Book Details</h1>
          </div>
          <div className="flex gap-2">
            <Link
              href={`/library/${book.id}/edit`}
              className="px-3 py-1.5 text-sm font-medium text-purple-600 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
            >
              Edit
            </Link>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="px-3 py-1.5 text-sm font-medium text-red-500 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        {/* Hero section */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <div className="flex gap-5">
            {/* Cover */}
            <div className="flex-shrink-0 w-24 h-36 rounded-xl overflow-hidden shadow-md bg-gray-100">
              {book.coverUrl ? (
                <img
                  src={book.coverUrl}
                  alt={`${book.title} cover`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-100 to-purple-200">
                  <svg className="w-10 h-10 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              )}
            </div>

            {/* Core info */}
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-bold text-gray-900 leading-tight">{book.title}</h2>
              {book.author && (
                <p className="text-gray-600 mt-1">{book.author}</p>
              )}
              {book.publisher && (
                <p className="text-sm text-gray-400 mt-0.5">
                  {book.publisher}{book.publishedAt ? ` · ${book.publishedAt}` : ""}
                </p>
              )}

              <div className="flex flex-wrap gap-2 mt-3">
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_COLORS[book.status] ?? STATUS_COLORS.unread}`}>
                  {STATUS_LABELS[book.status] ?? book.status}
                </span>
                {book.genre && (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-purple-50 text-purple-600 font-medium">
                    {book.genre}
                  </span>
                )}
                {book.language && (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 font-medium">
                    {book.language}
                  </span>
                )}
              </div>

              <div className="mt-3">
                <StarRating rating={book.rating} />
              </div>
            </div>
          </div>
        </div>

        {/* Metadata */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">Details</h3>
          <dl className="space-y-3">
            {book.isbn && (
              <div className="flex justify-between">
                <dt className="text-sm text-gray-500">ISBN</dt>
                <dd className="text-sm font-medium text-gray-800 font-mono">{book.isbn}</dd>
              </div>
            )}
            {book.pages && (
              <div className="flex justify-between">
                <dt className="text-sm text-gray-500">Pages</dt>
                <dd className="text-sm font-medium text-gray-800">{book.pages}</dd>
              </div>
            )}
            {book.publishedAt && (
              <div className="flex justify-between">
                <dt className="text-sm text-gray-500">Published</dt>
                <dd className="text-sm font-medium text-gray-800">{book.publishedAt}</dd>
              </div>
            )}
            {book.publisher && (
              <div className="flex justify-between">
                <dt className="text-sm text-gray-500">Publisher</dt>
                <dd className="text-sm font-medium text-gray-800">{book.publisher}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-sm text-gray-500">Added</dt>
              <dd className="text-sm font-medium text-gray-800">
                {new Date(book.createdAt).toLocaleDateString()}
              </dd>
            </div>
          </dl>
        </div>

        {/* Description */}
        {book.description && (
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Description</h3>
            <p className="text-sm text-gray-700 leading-relaxed">{book.description}</p>
          </div>
        )}

        {/* Notes */}
        {book.notes && (
          <div className="bg-amber-50 rounded-2xl border border-amber-100 p-5">
            <h3 className="text-xs font-semibold text-amber-500 uppercase tracking-wide mb-3">My Notes</h3>
            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{book.notes}</p>
          </div>
        )}
      </div>

      {/* Delete confirmation modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Delete Book?</h3>
            <p className="text-sm text-gray-500 mb-6">
              &ldquo;{book.title}&rdquo; will be permanently removed from your library.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 py-2.5 bg-red-500 text-white rounded-xl text-sm font-medium hover:bg-red-600 transition-colors disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 py-2.5 border border-gray-200 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
