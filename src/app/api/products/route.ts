import { NextResponse } from "next/server";
import pool from "@/lib/db";

/* =========================
   GET /api/products
   ========================= */
export async function GET() {
  try {
    const { rows } = await pool.query(`
      SELECT
        p.id,
        p.name,
        p.description,
        p.price,
        p.stock,
        c.name AS category
      FROM products p
      LEFT JOIN categories c ON c.id = p.category_id
      ORDER BY p.created_at DESC
    `);

    return NextResponse.json(rows);
  } catch (error) {
    console.error("GET products error:", error);
    return NextResponse.json(
      { error: "Error al obtener productos" },
      { status: 500 }
    );
  }
}

/* =========================
   POST /api/products
   ========================= */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, description, price, stock, category_id } = body;

    if (!name || !price) {
      return NextResponse.json(
        { error: "Nombre y precio son obligatorios" },
        { status: 400 }
      );
    }

    const { rows } = await pool.query(
      `
      INSERT INTO products (name, description, price, stock, category_id)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
      `,
      [name, description, price, stock ?? 0, category_id]
    );

    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    console.error("POST products error:", error);
    return NextResponse.json(
      { error: "Error al crear producto" },
      { status: 500 }
    );
  }
}
