"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import BookForm from "@/components/BookForm";

const BarcodeScanner = dynamic(() => import("@/components/BarcodeScanner"), {
  ssr: false,
});

export default function AddBookPage() {
  const router = useRouter();
  const [showScanner, setShowScanner] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [initialData, setInitialData] = useState({});
  const [isbnLookingUp, setIsbnLookingUp] = useState(false);

  const handleBarcodeDetected = async (isbn) => {
    setShowScanner(false);
    setIsbnLookingUp(true);
    setError("");

    try {
      const res = await fetch(`/api/isbn/${isbn}`);
      if (res.ok) {
        const data = await res.json();
        setInitialData(data);
      } else {
        // ISBN not found in Open Library, pre-fill just the ISBN
        setInitialData({ isbn });
      }
    } catch {
      setInitialData({ isbn });
    } finally {
      setIsbnLookingUp(false);
    }
  };

  const handleSubmit = async (formData) => {
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "Failed to add book");
        return;
      }

      const book = await res.json();
      router.push(`/library/${book.id}`);
    } catch {
      setError("Failed to add book. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => router.push("/library")}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors -ml-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-xl font-bold text-gray-900">Add Book</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Scan button */}
        <button
          onClick={() => setShowScanner(true)}
          className="w-full flex items-center justify-center gap-3 py-4 mb-6 bg-white border-2 border-dashed border-purple-300 rounded-2xl text-purple-600 hover:bg-purple-50 hover:border-purple-400 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9V6a3 3 0 013-3h2M3 15v3a3 3 0 003 3h2m10-18h2a3 3 0 013 3v3m0 6v3a3 3 0 01-3 3h-2M7 7h.01M7 12h.01M7 17h.01M12 7h.01M12 12h.01M12 17h.01M17 7h.01M17 12h.01M17 17h.01" />
          </svg>
          <div className="text-left">
            <p className="font-semibold text-sm">Scan ISBN Barcode</p>
            <p className="text-xs text-purple-400">Use camera to scan a book&apos;s barcode</p>
          </div>
        </button>

        {isbnLookingUp && (
          <div className="flex items-center justify-center gap-2 py-4 mb-4 bg-purple-50 rounded-xl">
            <div className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-purple-700">Looking up book details...</p>
          </div>
        )}

        {error && (
          <div className="px-4 py-3 mb-4 bg-red-50 border border-red-100 rounded-xl text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Form */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
            Book Details
          </h2>
          <BookForm
            key={JSON.stringify(initialData)}
            initialData={initialData}
            onSubmit={handleSubmit}
            onCancel={() => router.push("/library")}
            isLoading={isLoading}
          />
        </div>
      </div>

      {showScanner && (
        <BarcodeScanner
          onDetected={handleBarcodeDetected}
          onClose={() => setShowScanner(false)}
        />
      )}
    </div>
  );
}
