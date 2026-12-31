# Thiệp cưới Ngọc Lai và Lan Hương

Dự án Next.js App Router, TypeScript, React và MongoDB. Thiệp cưới có phong cách editorial tông xanh đêm, ngà và đồng; gồm màn mở thiệp, ảnh cưới, đếm ngược, thông tin hai gia đình, album, sổ lời chúc và hiệu ứng bướm bay. Hai đường dẫn nhà trai/nhà gái dùng chung lịch lễ trong thiệp. API lời chúc chạy bằng Node.js, kết nối MongoDB khi có yêu cầu. Font được phục vụ từ dự án, ảnh dùng Next Image và giữ nguyên tỷ lệ gốc.

## Chạy tại máy

Yêu cầu Node.js 22 trở lên.

```sh
npm install
npm run dev
```

Mở http://localhost:3000/nha-trai hoặc http://localhost:3000/nha-gai. Trang gốc chuyển đến nhà trai.

Tạo file `.env.local` để cấu hình tại máy. Dùng `.env.example` làm mẫu khi cài đặt ở máy khác.

```env
MONGODB_URI=
MONGODB_DB=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Để dùng lại lời chúc cũ, đặt `MONGODB_URI` bằng URI của project cũ (không đưa URI vào Git). `MONGODB_DB` là tùy chọn: để trống để dùng database nằm trong URI, hoặc đặt đúng tên database cũ nếu URI không chỉ rõ database. Ứng dụng đọc và ghi collection `ngoclai`, nơi chứa dữ liệu lời chúc cũ; collection `wishes` của project cũ không bị sửa. Không di trú hoặc xóa bản ghi. Bộ đếm gửi dùng collection riêng `ngoclaiRateLimits`, không dùng `wishRateLimits` của project cũ. Hai trang hiển thị chung lời chúc. Tài khoản MongoDB cần quyền đọc, ghi và tạo index.

Khi URI đang trống, hai thiệp vẫn hoạt động. Khu vực lời chúc thông báo chưa mở và cho phép thử lại. Dữ liệu lời chúc chỉ được báo gửi thành công sau khi MongoDB đã lưu.

## Cập nhật thông tin và ảnh

Thông tin hiện tại lấy từ thiệp in: Ngọc Lai (Quý Nam) và Lan Hương (Thứ Nữ). Nhà gái của Lan Hương gồm Ông Phạm Hữu Toàn và Bà Nguyễn Thị Viên tại Số 118, Đường 525B, Tượng Lĩnh, Thanh Hóa; nhà trai của Ngọc Lai có Bà Phạm Thị Lân tại Số 235, Đường Măng Non, Tượng Lĩnh, Thanh Hóa. Route `/nha-gai` hiển thị Lễ Vu Quy và tiệc tại tư gia nhà gái; route `/nha-trai` hiển thị Lễ thành hôn và tiệc tại tư gia nhà trai. Cả hai lúc 10:00 và 11:00 ngày 17/01/2027 (10/12 năm Bính Ngọ). Thiệp in ghi số lượng 250 bản.

Chỉnh `src/lib/wedding.ts` để thay tên, gia đình, địa chỉ, ngày lễ, thời gian và lời nhắn. Ngày dương lịch nhập theo định dạng `YYYY-MM-DD`; ngày âm lịch được lưu riêng theo ngày/tháng và năm âm. Bộ đếm hiển thị theo giờ tiệc, múi giờ Việt Nam. Màn mở thiệp xuất hiện một lần trong mỗi phiên duyệt. Nhạc nền được lưu tại `src/assett/audio.mp3` và phát qua `/api/audio`. Mã QR mừng cưới của chú rể và cô dâu được lưu tại `src/assett/qr_chu_re.png` và `src/assett/qr_co_dau.png`. Liên kết bản đồ hai tư gia được cấu hình riêng trong `sides` ở `src/lib/wedding.ts`.

Ảnh cưới mới nằm trong `src/assett/Ngọc Lai - Lan Hương/`; ánh xạ ảnh bìa, collage, banner, chân dung, phần cảm ơn và thứ tự album nằm trong `photos` ở `src/lib/wedding.ts`. Cả 20 ảnh trong thư mục được dùng trên thiệp. Thành phần ảnh lấy kích thước từ ảnh gốc để giữ đúng tỷ lệ; không đặt khung tỷ lệ cố định hoặc dùng `object-fit: cover` cho ảnh cưới.

Chạy build và deploy lại sau khi cập nhật ảnh hoặc cấu hình nội dung.

Tên khách mời được hiển thị mặc định là “Quý Khách” trên cả hai thiệp. Trang không còn cá nhân hóa tên bằng query `guest` hoặc sinh link riêng.

## Deploy lên Vercel

1. Đưa dự án lên Git và import repository vào Vercel.
2. Chọn framework Next.js và Node.js 22 hoặc 24. Build command `npm run build`, install command `npm ci`. Output directory theo mặc định Next.js.
3. Thêm `MONGODB_URI` của project cũ và `NEXT_PUBLIC_SITE_URL` trong Environment Variables của Vercel. Chỉ đặt `MONGODB_DB` nếu cần chỉ rõ database cũ; nếu không, để trống để dùng database trong URI. `NEXT_PUBLIC_SITE_URL` là tên miền đầy đủ của thiệp, ví dụ `https://ten-thiep.vercel.app`.
4. Cho phép kết nối từ môi trường Vercel trong MongoDB Atlas Network Access và cấp quyền database cho tài khoản dùng trong URI. Region `sin1` đã cấu hình trong `vercel.json`, nên chọn MongoDB gần Singapore.
5. Deploy và kiểm tra hai trang thiệp cùng chức năng gửi lời chúc.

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

Giao diện dùng tông xanh đêm, ngà và đồng. Font thân bài dùng Lora và Playfair Display; tiêu đề viết tay dùng Cormorant Garamond Italic. Phần lời chúc dùng MongoDB được đặt trước ảnh cảm ơn cuối thiệp.
# tien-anh-thanh-hoa-wedinvite
