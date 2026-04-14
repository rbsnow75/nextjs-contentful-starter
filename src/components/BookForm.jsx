"use client";

import { useState } from "react";

const STATUS_OPTIONS = [
  { value: "unread", label: "Unread" },
  { value: "reading", label: "Currently Reading" },
  { value: "read", label: "Read" },
  { value: "wishlist", label: "Wishlist" },
];

export default function BookForm({ initialData = {}, onSubmit, onCancel, isLoading }) {
  const [form, setForm] = useState({
    isbn: initialData.isbn ?? "",
    title: initialData.title ?? "",
    author: initialData.author ?? "",
    publisher: initialData.publisher ?? "",
    publishedAt: initialData.publishedAt ?? "",
    description: initialData.description ?? "",
    coverUrl: initialData.coverUrl ?? "",
    pages: initialData.pages ?? "",
    genre: initialData.genre ?? "",
    language: initialData.language ?? "",
    status: initialData.status ?? "unread",
    rating: initialData.rating ?? "",
    notes: initialData.notes ?? "",
  });

  const [isbnLoading, setIsbnLoading] = useState(false);
  const [isbnError, setIsbnError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const lookupIsbn = async () => {
    if (!form.isbn) return;
    setIsbnLoading(true);
    setIsbnError("");

    try {
      const res = await fetch(`/api/isbn/${form.isbn.replace(/[-\s]/g, "")}`);
      if (!res.ok) {
        const data = await res.json();
        setIsbnError(data.error ?? "Book not found");
        return;
      }
      const data = await res.json();
      setForm((prev) => ({
        ...prev,
        title: data.title ?? prev.title,
        author: data.author ?? prev.author,
        publisher: data.publisher ?? prev.publisher,
        publishedAt: data.publishedAt ?? prev.publishedAt,
        description: data.description ?? prev.description,
        coverUrl: data.coverUrl ?? prev.coverUrl,
        pages: data.pages ?? prev.pages,
        genre: data.genre ?? prev.genre,
        language: data.language ?? prev.language,
      }));
    } catch {
      setIsbnError("Failed to lookup ISBN");
    } finally {
      setIsbnLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* ISBN with lookup */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">ISBN</label>
        <div className="flex gap-2">
          <input
            type="text"
            name="isbn"
            value={form.isbn}
            onChange={handleChange}
            placeholder="e.g. 9780743273565"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
          <button
            type="button"
            onClick={lookupIsbn}
            disabled={!form.isbn || isbnLoading}
            className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
          >
            {isbnLoading ? "Looking up..." : "Auto-fill"}
          </button>
        </div>
        {isbnError && <p className="text-red-500 text-xs mt-1">{isbnError}</p>}
      </div>

      {/* Cover preview */}
      {form.coverUrl && (
        <div className="flex gap-4 items-start p-3 bg-gray-50 rounded-lg">
          <img
            src={form.coverUrl}
            alt="Book cover"
            className="w-16 h-24 object-cover rounded shadow-sm"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-800 truncate">{form.title}</p>
            <p className="text-xs text-gray-500 truncate">{form.author}</p>
          </div>
        </div>
      )}

      {/* Title (required) */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
          placeholder="Book title"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
      </div>

      {/* Author */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Author</label>
        <input
          type="text"
          name="author"
          value={form.author}
          onChange={handleChange}
          placeholder="Author name(s)"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
      </div>

      {/* Publisher + Published */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Publisher</label>
          <input
            type="text"
            name="publisher"
            value={form.publisher}
            onChange={handleChange}
            placeholder="Publisher"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Published</label>
          <input
            type="text"
            name="publishedAt"
            value={form.publishedAt}
            onChange={handleChange}
            placeholder="e.g. 2004"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Genre + Pages + Language */}
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Genre</label>
          <input
            type="text"
            name="genre"
            value={form.genre}
            onChange={handleChange}
            placeholder="Fiction"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Pages</label>
          <input
            type="number"
            name="pages"
            value={form.pages}
            onChange={handleChange}
            placeholder="320"
            min="1"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
          <input
            type="text"
            name="language"
            value={form.language}
            onChange={handleChange}
            placeholder="English"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Status + Rating */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Rating (1–5)</label>
          <input
            type="number"
            name="rating"
            value={form.rating}
            onChange={handleChange}
            placeholder="—"
            min="1"
            max="5"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Book description or synopsis..."
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
        />
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">My Notes</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          placeholder="Your personal notes about this book..."
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
        />
      </div>

      {/* Cover URL */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Cover Image URL</label>
        <input
          type="url"
          name="coverUrl"
          value={form.coverUrl}
          onChange={handleChange}
          placeholder="https://..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 py-2.5 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Saving..." : "Save Book"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2.5 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
