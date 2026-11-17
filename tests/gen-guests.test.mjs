import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

test("sinh link đúng bên, giữ tên có dấu và không sửa danh sách đầu vào", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "wedding-guests-"));
  try {
    await mkdir(path.join(root, "scripts"));
    const script = path.join(root, "scripts", "gen-guests.mjs");
    await copyFile(new URL("../scripts/gen-guests.mjs", import.meta.url), script);
    const lists = {
      "nha-trai": "\uFEFF  Nguyễn Văn An  \r\n\r\nGia đình anh Tuấn & chị Hà\r\n",
      "nha-gai": "Chị Hồng + Anh Đức / Bạn #1?\nKhách <script>alert('x')</script>\n",
    };
    for (const [side, content] of Object.entries(lists)) {
      await writeFile(path.join(root, `khach-moi-${side}.txt`), content, "utf8");
    }
    execFileSync(process.execPath, [script, "guest"], { cwd: os.tmpdir() });

    for (const [side, content] of Object.entries(lists)) {
      const filename = `khach-moi-${side}.txt`;
      assert.equal(await readFile(path.join(root, filename), "utf8"), content);
      const lines = (await readFile(path.join(root, "generated", filename), "utf8"))
        .trimEnd().split("\n");
      const names = content.split(/\r?\n/).map((name) => name.trim()).filter(Boolean);
      assert.equal(lines.length, names.length);
      for (const [index, line] of lines.entries()) {
        assert.ok(line.startsWith(`${names[index]}: `));
        const url = new URL(line.slice(names[index].length + 2));
        assert.equal(url.origin, "https://tien-anh-thanh-hoa-wedinvite.vercel.app");
        assert.equal(url.pathname, `/${side}`);
        assert.equal(url.searchParams.get("guest"), names[index]);
        assert.equal(url.hash, "");
        assert.equal([...url.searchParams].length, 1);
      }
    }

    // Chạy lại với danh sách trống phải xóa link cũ trong cả hai file kết quả.
    for (const side of Object.keys(lists)) {
      await writeFile(path.join(root, `khach-moi-${side}.txt`), "\n  \r\n", "utf8");
    }
    execFileSync(process.execPath, [script, "guest"]);
    for (const side of Object.keys(lists)) {
      assert.equal(await readFile(path.join(root, "generated", `khach-moi-${side}.txt`), "utf8"), "");
    }
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
