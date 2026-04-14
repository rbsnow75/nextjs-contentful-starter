import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/books?search=...&status=...
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") ?? "";
  const status = searchParams.get("status") ?? "";

  const where = {};

  if (search) {
    where.OR = [
      { title: { contains: search } },
      { author: { contains: search } },
      { isbn: { contains: search } },
      { genre: { contains: search } },
      { publisher: { contains: search } },
    ];
  }

  if (status) {
    where.status = status;
  }

  try {
    const books = await prisma.book.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(books);
  } catch (error) {
    console.error("GET /api/books error:", error);
    return NextResponse.json({ error: "Failed to fetch books" }, { status: 500 });
  }
}

// POST /api/books
export async function POST(request) {
  try {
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

    const book = await prisma.book.create({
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

    return NextResponse.json(book, { status: 201 });
  } catch (error) {
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "A book with this ISBN already exists" },
        { status: 409 }
      );
    }
    console.error("POST /api/books error:", error);
    return NextResponse.json({ error: "Failed to create book" }, { status: 500 });
  }
}
