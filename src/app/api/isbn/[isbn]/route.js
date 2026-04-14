import { NextResponse } from "next/server";

// GET /api/isbn/:isbn — fetches book info from Open Library
export async function GET(request, { params }) {
  const { isbn } = await params;

  try {
    const res = await fetch(
      `https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`,
      { next: { revalidate: 86400 } }
    );

    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch book data" }, { status: 502 });
    }

    const data = await res.json();
    const key = `ISBN:${isbn}`;
    const book = data[key];

    if (!book) {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

    const coverUrl =
      book.cover?.large ?? book.cover?.medium ?? book.cover?.small ?? null;

    const author =
      book.authors?.map((a) => a.name).join(", ") ?? null;

    const publisher =
      book.publishers?.map((p) => p.name).join(", ") ?? null;

    const publishedAt = book.publish_date ?? null;

    const pages = book.number_of_pages ?? null;

    const genre =
      book.subjects?.slice(0, 3).map((s) => s.name ?? s).join(", ") ?? null;

    return NextResponse.json({
      isbn,
      title: book.title,
      author,
      publisher,
      publishedAt,
      description: book.notes ?? null,
      coverUrl,
      pages,
      genre,
      language: null,
    });
  } catch (error) {
    console.error("GET /api/isbn/:isbn error:", error);
    return NextResponse.json({ error: "Failed to lookup ISBN" }, { status: 500 });
  }
}
