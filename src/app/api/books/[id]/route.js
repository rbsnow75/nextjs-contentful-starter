import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/books/:id
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const book = await prisma.book.findUnique({
      where: { id: parseInt(id) },
    });

    if (!book) {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

    return NextResponse.json(book);
  } catch (error) {
    console.error("GET /api/books/:id error:", error);
    return NextResponse.json({ error: "Failed to fetch book" }, { status: 500 });
  }
}

// PUT /api/books/:id
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const {
      isbn,
      title,
      author,
      publisher,
      publishedAt,
      description,
      coverUrl,
      pages,
      genre,
      language,
      status,
      rating,
      notes,
    } = body;

    if (!title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const book = await prisma.book.update({
      where: { id: parseInt(id) },
      data: {
        isbn: isbn || null,
        title,
        author: author || null,
        publisher: publisher || null,
        publishedAt: publishedAt || null,
        description: description || null,
        coverUrl: coverUrl || null,
        pages: pages ? parseInt(pages) : null,
        genre: genre || null,
        language: language || null,
        status: status || "unread",
        rating: rating ? parseInt(rating) : null,
        notes: notes || null,
      },
    });

    return NextResponse.json(book);
  } catch (error) {
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "A book with this ISBN already exists" },
        { status: 409 }
      );
    }
    console.error("PUT /api/books/:id error:", error);
    return NextResponse.json({ error: "Failed to update book" }, { status: 500 });
  }
}

// DELETE /api/books/:id
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await prisma.book.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({ message: "Book deleted" });
  } catch (error) {
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }
    console.error("DELETE /api/books/:id error:", error);
    return NextResponse.json({ error: "Failed to delete book" }, { status: 500 });
  }
}
