# Họ Encore

Trang chung của các app cho BlackBerry 10: https://danghhdang.github.io/

- `apps.js` là danh sách app duy nhất. Mỗi trang app (Encore Music, Encore Flash) nạp file này để tự hiện thẻ
  "Cùng họ Encore" cho các app còn lại. Thêm app mới: thêm một mục vào `APPS`, mọi trang tự cập nhật.
- Trang không phải tiếng Việt (theo `<html lang>`) hiện mô tả tiếng Anh `descEn` và mở trang tiếng Anh `urlEn` nếu app có.
- `newUntil` hiện nhãn "Mới" đến hết ngày đó.
- `icons/` chứa icon 192 px của từng app.
- `guides/` chứa các bài hướng dẫn. `guides/icon-changer/index.html` và `en.html` được tạo từ ngoài repo này, đừng sửa tay.
- Các app mở trang này từ mục "Ứng dụng khác", nên bản app đã cài vẫn thấy app mới.

Viết bằng HTML, CSS và ES5 đơn giản, vì trình duyệt BB10 đã cũ.
