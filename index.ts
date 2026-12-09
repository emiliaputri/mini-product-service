import { db } from "./db.ts";

type Product = {
  id: number;
  name: string;
  price: number;
};

Bun.serve({
  hostname: "0.0.0.0",
  port: 3000,
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/products") {
      try {
        const products = await db`
          SELECT id, name, price
          FROM products
          ORDER BY id
        `;

        return Response.json(products);
      } catch (error) {
        console.error("Query error:", error);
        return Response.json(
          { message: "Gagal mengambil data produk" },
          { status: 500 }
        );
      }
    }

    return new Response("Mini Product Service");
  },
});