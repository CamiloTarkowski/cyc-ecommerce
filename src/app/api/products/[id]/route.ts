import { NextResponse } from "next/server";
import pool from "@/lib/db";

// 1. Actualizamos el tipo para que params sea una Promesa
type Params = {
  params: Promise<{
    id: string;
  }>;
};

/* =========================
    GET /api/products/:id
   ========================= */
export async function GET(_: Request, { params }: Params) {
  try {
    // 2. Esperamos a que la promesa de params se resuelva
    const { id: rawId } = await params;
    const id = Number(rawId);

    if (isNaN(id)) {
      return NextResponse.json(
        { error: "ID inválido" },
        { status: 400 }
      );
    }

    const { rows } = await pool.query(
      `
      SELECT 
        p.id, 
        p.name, 
        p.description, 
        p.price, 
        p.stock, 
        p.category_id, 
        c.name AS category
      FROM products p
      LEFT JOIN categories c ON c.id = p.category_id
      WHERE p.id = $1
      `,
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "Producto no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("GET product by id error:", error);
    return NextResponse.json(
      { error: "Error al obtener producto" },
      { status: 500 }
    );
  }
}

/* =========================
    PUT /api/products/:id
   ========================= */
export async function PUT(req: Request, { params }: Params) {
  try {
    // Esperamos la promesa
    const { id: rawId } = await params;
    const id = Number(rawId);

    if (isNaN(id)) {
      return NextResponse.json(
        { error: "ID inválido" },
        { status: 400 }
      );
    }

    const body = await req.json();
    const { name, description, price, stock, category_id } = body;

    const { rowCount, rows } = await pool.query(
      `
      UPDATE products 
      SET 
        name = $1, 
        description = $2, 
        price = $3, 
        stock = $4, 
        category_id = $5
      WHERE id = $6
      RETURNING *
      `,
      [name, description, price, stock, category_id, id]
    );

    if (rowCount === 0) {
      return NextResponse.json(
        { error: "Producto no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("PUT product error:", error);
    return NextResponse.json(
      { error: "Error al actualizar producto" },
      { status: 500 }
    );
  }
}

/* =========================
    DELETE /api/products/:id
   ========================= */
export async function DELETE(_: Request, { params }: Params) {
  try {
    // Esperamos la promesa
    const { id: rawId } = await params;
    const id = Number(rawId);

    if (isNaN(id)) {
      return NextResponse.json(
        { error: "ID inválido" },
        { status: 400 }
      );
    }

    const { rowCount } = await pool.query(
      "DELETE FROM products WHERE id = $1",
      [id]
    );

    if (rowCount === 0) {
      return NextResponse.json(
        { error: "Producto no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Producto eliminado correctamente" });
  } catch (error) {
    console.error("DELETE product error:", error);
    return NextResponse.json(
      { error: "Error al eliminar producto" },
      { status: 500 }
    );
  }
}