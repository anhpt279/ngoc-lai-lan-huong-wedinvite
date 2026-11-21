import { NextResponse } from "next/server";
import { apiError } from "@/lib/api";
import { database } from "@/lib/db";
import { wedding } from "@/lib/wedding";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function xml(value: string) {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function cell(value: string | number) {
  const type = typeof value === "number" ? "Number" : "String";
  return `<Cell><Data ss:Type="${type}">${xml(String(value))}</Data></Cell>`;
}

function worksheet(side: "nha-trai" | "nha-gai", rows: string) {
  const title = xml(wedding.sides[side].label);
  return `<Worksheet ss:Name="${title}"><Table><Row>${[
    "Tên khách mời",
    "Tham dự",
    "Số người",
    "Di chuyển cùng đoàn",
    "Điểm đón",
    "Ngày xác nhận",
  ]
    .map(cell)
    .join("")}</Row>${rows}</Table></Worksheet>`;
}

export async function GET() {
  try {
    const { rsvps } = await database();
    const records = await rsvps.find({}).sort({ createdAt: 1, _id: 1 }).toArray();
    const rows = (side: "nha-trai" | "nha-gai") =>
      records
        .filter((record) => record.side === side)
        .map(
          (record) =>
            `<Row>${[
              record.name,
              record.attending ? "Có" : "Không",
              record.guestCount,
              record.travelWithParty ? "Có" : "Không",
              record.pickupLocation || "",
              record.createdAt.toLocaleString("vi-VN", {
                timeZone: "Asia/Ho_Chi_Minh",
              }),
            ]
              .map(cell)
              .join("")}</Row>`,
        )
        .join("");

    const workbook = `<?xml version="1.0" encoding="UTF-8"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">${worksheet("nha-trai", rows("nha-trai"))}${worksheet("nha-gai", rows("nha-gai"))}</Workbook>`;
    return new NextResponse(workbook, {
      headers: {
        "Content-Type": "application/vnd.ms-excel; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="danh-sach-tham-du.xls"; filename*=UTF-8\'\'danh-sach-tham-du.xls',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    return apiError(error);
  }
}
