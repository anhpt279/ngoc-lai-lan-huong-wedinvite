import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const domain = "https://tien-anh-thanh-hoa-wedinvite.vercel.app/";

async function main() {
  const args = process.argv.slice(2);
  if (args.length > 1 || (args.length === 1 && args[0] !== "guest")) {
    throw new Error("Cách chạy: npm run gen guest");
  }

  // Đọc cả hai danh sách trước khi ghi để tránh xuất kết quả thiếu một bên.
  const lists = await Promise.all(
    ["nha-trai", "nha-gai"].map(async (side) => {
      const filename = `khach-moi-${side}.txt`;
      const content = await readFile(path.join(root, filename), "utf8");
      const names = content
        .split(/\r\n|\n|\r/)
        .map((name) => name.trim())
        .filter(Boolean);
      const lines = names.map((name) => {
        const url = new URL(side, domain);
        url.searchParams.set("guest", name);
        return `${name}: ${url.href}`;
      });
      return { filename, lines };
    }),
  );

  const outputDir = path.join(root, "generated");
  await mkdir(outputDir, { recursive: true });
  for (const { filename, lines } of lists) {
    await writeFile(
      path.join(outputDir, filename),
      lines.length ? `${lines.join("\n")}\n` : "",
      "utf8",
    );
    console.log(`Đã tạo generated/${filename}: ${lines.length} khách mời.`);
  }
}

main().catch((error) => {
  console.error("Không thể tạo link khách mời:", error.message);
  process.exitCode = 1;
});
