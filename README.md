# Thiệp cưới Tiến Anh và Thanh Hoa

Dự án Next.js App Router, TypeScript, React và MongoDB. Giao diện theo bố cục thiệp dọc 500px của mockup `index.html`, gồm màn mở thiệp màu đỏ, ảnh bìa toàn khung, đếm ngược, ảnh xếp nghiêng, thông tin hai gia đình, thiệp mời màu đỏ và album hai cột. Hai thiệp được dựng tĩnh để tải nhanh. API lời chúc chạy bằng Node.js, kết nối MongoDB khi có yêu cầu. Font được phục vụ từ dự án, ảnh dùng Next Image và giữ tỷ lệ cố định.

## Chạy tại máy

Yêu cầu Node.js 22 trở lên.

```sh
npm install
npm run dev
```

Mở http://localhost:3000/nha-trai hoặc http://localhost:3000/nha-gai. Trang gốc chuyển đến nhà trai. Truy cập http://localhost:3000/admin để quản lý lời chúc.

File `.env.local` đã được tạo để điền thông tin. Dùng `.env.example` khi cài đặt ở máy khác.

```env
MONGODB_URI=
MONGODB_DB=wedding
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

`MONGODB_URI` nhận URI MongoDB hoặc MongoDB Atlas có quyền đọc, ghi và tạo index. Ứng dụng tự tạo collection `wishes`, `wishRateLimits` và index khi kết nối lần đầu. Lời chúc từ hai trang được hiển thị chung, mỗi bản ghi lưu trang gửi để quản trị viên nhận biết. Danh sách tải 12 lời chúc mỗi lần. Form gửi được giới hạn 5 lần/phút cho mỗi IP bằng bộ đếm MongoDB để dùng chung trên Vercel.

Khi URI đang trống, hai thiệp vẫn hoạt động. Khu vực lời chúc thông báo chưa mở và cho phép thử lại. Dữ liệu lời chúc chỉ được báo gửi thành công sau khi MongoDB đã lưu.

Theo yêu cầu, `/admin` và API sửa/xóa truy cập trực tiếp, không có đăng nhập. Bất kỳ người nào truy cập trang này đều có thể sửa hoặc xóa lời chúc. Trang quản trị được đặt `noindex`.

## Cập nhật thông tin và ảnh

Chỉnh `src/lib/wedding.ts` để thay tên, gia đình, địa chỉ, ngày lễ, thời gian và lời nhắn trong phần `Our story`. Tiệc mừng dự kiến ngày 12/12/2026 (04/11/2026 âm lịch): nhà gái lúc 09:00, nhà trai lúc 14:00. Mỗi thiệp lấy ngày, giờ đón khách, thông tin tiệc mừng và mốc đếm ngược từ `sides[side].banquet` của bên tương ứng. Giờ làm lễ riêng chưa được cung cấp; giờ trên thiệp là giờ đón khách theo lịch tiệc mừng. Ngày dương lịch nhập theo định dạng `YYYY-MM-DD`. Ngày âm lịch và giờ là chuỗi hiển thị, ví dụ `04 / 11 / 2026`, `09:00`. Bộ đếm hiển thị đủ ngày, giờ, phút, giây theo giờ tiệc và múi giờ Việt Nam. Màn mở thiệp xuất hiện một lần trong mỗi phiên duyệt.

Ngày lễ thành hôn là 12/12/2026 tại nhà trai, nhằm 04/11/2026 âm lịch. Thông tin ngày lễ chung dùng `ceremony.date`; lịch hiển thị và bộ đếm của từng thiệp dùng `sides[side].banquet`.

Các thư mục ảnh đã tạo sẵn.

- `public/images/hero/` cho ảnh đầu trang.
- `public/images/couple/` cho chân dung cô dâu, chú rể.
- `public/images/album/` cho album.

Đặt file ảnh vào thư mục rồi điền đường dẫn trong `photos`, ví dụ `hero: "/images/hero/cover.jpg"`, `groom: "/images/couple/groom.jpg"`, `bride: "/images/couple/bride.jpg"`. Điền sáu đường dẫn trong mảng `album`, có thể thêm hoặc bớt số ảnh. Nên dùng ảnh WebP hoặc JPEG đã nén. Điều chỉnh `object-position` trong CSS nếu cần thay điểm lấy nét. Khung ảnh dùng `object-fit: cover`. Khung trống giữ kích thước khi chưa có ảnh hoặc khi file bị lỗi.

Hai ảnh xếp nghiêng nằm trong `photos.collage`, ảnh banner `Just married` trong `photos.banner`, ảnh cuối thiệp trong `photos.thankYou`. Các thư mục tương ứng đã có tại `public/images/collage`, `public/images/banner`, `public/images/thank-you`.

Chạy build và deploy lại sau khi cập nhật ảnh hoặc cấu hình nội dung.

## Link thiệp theo tên khách mời

Thêm tên khách mời có dấu vào tham số `guest`, ví dụ:

```text
https://tien-anh-thanh-hoa-wedinvite.vercel.app/nha-trai?guest=Nguyễn%20Văn%20An
```

Tên xuất hiện trên màn mở thiệp và trong phần lời mời. Khi chuyển giữa nhà trai và nhà gái, tên vẫn được giữ nguyên. Không có tên hoặc tên chỉ gồm khoảng trắng sẽ hiển thị “Quý khách”. Link trang gốc có `?guest=...` cũng giữ tên khi chuyển đến thiệp nhà trai.

Nhập danh sách vào `khach-moi-nha-trai.txt` và `khach-moi-nha-gai.txt` ở thư mục gốc, lưu UTF-8, mỗi dòng một tên. Ví dụ:

```text
Nguyễn Văn An
Gia đình anh Tuấn & chị Hà
```

Chạy lệnh:

```sh
npm run gen guest
```

Kết quả được ghi vào `generated/khach-moi-nha-trai.txt` và `generated/khach-moi-nha-gai.txt`, mỗi dòng theo dạng `Tên khách mời: link thiệp mời`, dùng đúng đường dẫn của từng bên và domain `https://tien-anh-thanh-hoa-wedinvite.vercel.app/`. Script giữ nguyên hai danh sách đầu vào, bỏ qua dòng trống và khoảng trắng ở đầu/cuối tên; mỗi lần chạy sẽ cập nhật lại hai file kết quả. Các file đầu vào hiện để trống để bạn điền danh sách thực tế.

## Deploy lên Vercel

1. Đưa dự án lên Git và import repository vào Vercel.
2. Chọn framework Next.js và Node.js 22 hoặc 24. Build command `npm run build`, install command `npm ci`. Output directory theo mặc định Next.js.
3. Thêm `MONGODB_URI`, `MONGODB_DB` và `NEXT_PUBLIC_SITE_URL` trong Environment Variables của Vercel. `NEXT_PUBLIC_SITE_URL` là tên miền đầy đủ của thiệp, ví dụ `https://ten-thiep.vercel.app`.
4. Cho phép kết nối từ môi trường Vercel trong MongoDB Atlas Network Access và cấp quyền database cho tài khoản dùng trong URI. Region `sin1` đã cấu hình trong `vercel.json`, nên chọn MongoDB gần Singapore.
5. Deploy và kiểm tra hai trang thiệp, gửi một lời chúc, sửa và xóa tại `/admin`.

Có thể deploy bằng Vercel CLI từ thư mục dự án sau khi đăng nhập tài khoản của bạn.

```sh
npx vercel
```

Build không cần MongoDB. Để kiểm tra bản production ở máy, chạy các lệnh sau.

```sh
npm run typecheck
npm run build
npm start
```

Mockup `index.html` và phiếu Word gốc được giữ trong thư mục dự án để đối chiếu. Bố cục, kích thước và màu đỏ `#840b1d` được đối chiếu từ dữ liệu thiết kế đã giải mã trong mockup. Font thân bài dùng Lora và Playfair Display. Các tiêu đề viết tay dùng Cormorant Garamond Italic. Phần lời chúc dùng MongoDB được đặt trước ảnh cảm ơn cuối thiệp.
# tien-anh-thanh-hoa-wedinvite
