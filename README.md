# Thiệp cưới Tiến Anh và Thanh Hoa

Dự án Next.js App Router, TypeScript, React và MongoDB. Giao diện theo bố cục thiệp dọc 500px của mockup `index.html`, gồm màn mở thiệp màu đỏ, ảnh bìa toàn khung, đếm ngược, ảnh xếp nghiêng, thông tin hai gia đình, xác nhận tham dự, thiệp mời màu đỏ và album hai cột. Hai thiệp được dựng tĩnh để tải nhanh. API lời chúc và xác nhận tham dự chạy bằng Node.js, kết nối MongoDB khi có yêu cầu. Font được phục vụ từ dự án, ảnh dùng Next Image và giữ tỷ lệ cố định.

## Chạy tại máy

Yêu cầu Node.js 22 trở lên.

```sh
npm install
npm run dev
```

Mở http://localhost:3000/nha-trai hoặc http://localhost:3000/nha-gai. Trang gốc chuyển đến nhà trai. Truy cập http://localhost:3000/admin để quản lý lời chúc và xuất danh sách xác nhận tham dự.

File `.env.local` đã được tạo để điền thông tin. Dùng `.env.example` khi cài đặt ở máy khác.

```env
MONGODB_URI=
MONGODB_DB=wedding
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

`MONGODB_URI` nhận URI MongoDB hoặc MongoDB Atlas có quyền đọc, ghi và tạo index. Ứng dụng tự tạo các collection `wishes`, `rsvps`, `wishRateLimits` và index khi kết nối lần đầu. Lời chúc từ hai trang được hiển thị chung, mỗi bản ghi lưu trang gửi để quản trị viên nhận biết. Xác nhận tham dự lưu tên, trạng thái tham dự, số người, bên khách mời, lựa chọn di chuyển cùng đoàn và điểm đón. Bên khách mời mặc định theo đường dẫn thiệp. Điểm đón nhà gái là CMC 11 Duy Tân - Cầu Giấy; nhà trai có HUD Thanh Xuân (mặc định) và Vinhomes West Point Đỗ Đức Dục. Các form gửi được giới hạn chung 5 lần/phút cho mỗi IP bằng bộ đếm MongoDB để dùng chung trên Vercel.

Nút xuất tại `/admin` tải tệp Excel `.xls` với hai trang tính Nhà trai và Nhà gái.

Khi URI đang trống, hai thiệp vẫn hoạt động. Khu vực lời chúc thông báo chưa mở và cho phép thử lại. Dữ liệu lời chúc chỉ được báo gửi thành công sau khi MongoDB đã lưu.

Theo yêu cầu hiện tại, `/admin` và API quản trị truy cập trực tiếp, không có đăng nhập. Bất kỳ người nào truy cập trang này đều có thể sửa hoặc xóa lời chúc và tải danh sách RSVP. Trang quản trị được đặt `noindex`.

## Cập nhật thông tin và ảnh

Chỉnh `src/lib/wedding.ts` để thay tên, gia đình, địa chỉ, ngày lễ, thời gian và lời nhắn trong phần `Our story`. Tiệc mừng dự kiến ngày 12/12/2026 (04/11/2026 âm lịch): nhà gái lúc 09:00, nhà trai lúc 14:00. Mỗi thiệp lấy ngày, giờ đón khách, thông tin tiệc mừng và mốc đếm ngược từ `sides[side].banquet` của bên tương ứng. Giờ làm lễ riêng chưa được cung cấp; giờ trên thiệp là giờ đón khách theo lịch tiệc mừng. Ngày dương lịch nhập theo định dạng `YYYY-MM-DD`. Ngày âm lịch và giờ là chuỗi hiển thị, ví dụ `04 / 11 / 2026`, `09:00`. Bộ đếm hiển thị đủ ngày, giờ, phút, giây theo giờ tiệc và múi giờ Việt Nam. Màn mở thiệp xuất hiện một lần trong mỗi phiên duyệt.

Ngày lễ thành hôn là 12/12/2026 tại nhà trai, nhằm 04/11/2026 âm lịch. Thông tin ngày lễ chung dùng `ceremony.date`; lịch hiển thị và bộ đếm của từng thiệp dùng `sides[side].banquet`.

Ảnh cưới gốc được quản lý tập trung trong `src/assett/`; ánh xạ ảnh bìa, ảnh chân dung, banner và thứ tự album nằm trong `photos` ở `src/lib/wedding.ts`. Cập nhật đường dẫn/import ở đó khi thay hoặc sắp xếp ảnh. Các bản sao ảnh đã nén trong `public/images/wedding/` đã được gỡ để tránh duy trì hai bộ ảnh trùng nhau. Ảnh dùng `object-fit: cover`; có thể điều chỉnh `object-position` trong CSS nếu cần thay điểm lấy nét.

Ảnh chân dung trong album và phần giới thiệu cô dâu/chú rể giữ khung dọc 2:3 gần với ảnh gốc; hai ảnh ngang được dành cho banner và phần cảm ơn để hạn chế cắt ảnh. Album ưu tiên các khoảnh khắc khác nhau giữa ảnh cưới váy trắng, ảnh sân khấu xanh và trang phục truyền thống; không cần đưa mọi ảnh trong `src/assett/` lên thiệp.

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
5. Deploy và kiểm tra hai trang thiệp, gửi lời chúc và xác nhận tham dự; kiểm tra xuất danh sách tại `/admin`.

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
