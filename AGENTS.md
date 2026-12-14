# Quy ước ứng dụng đặt phòng họp

1. Thanh điều hướng trên cùng có ba mục theo thứ tự “Đặt phòng”, “Phòng họp”, “Lịch của tôi”. Mục đang mở có chữ và gạch chân màu đỏ `#b3121b`. Nút hành động chính có nền cùng màu và chữ trắng.
2. Các danh sách dùng thẻ trắng, viền mảnh, góc bo như hai ảnh trong `docs/design/`. Ở chiều rộng 1100 px, ba thẻ nằm cạnh nhau. Trên điện thoại, các thẻ xếp thành một cột.
3. Ngày hiển thị theo dạng `dd/mm/yyyy`, ví dụ `14/12/2026`. Cùng ngày đó trong yêu cầu và phản hồi API có dạng `2026-12-14`.
4. Trên “Phòng họp”, đặt bộ chọn ngày phía trên danh sách. Mỗi thẻ ghi tên phòng, sức chứa theo số người và các khoảng giờ đã đặt trong ngày đang chọn. Khi phòng trống, hiện “Còn trống cả ngày”.
5. Mỗi thẻ phòng có nút “Đặt phòng này”. Bấm nút sẽ mở biểu mẫu “Đặt phòng” với đúng phòng và ngày đang xem.
6. Người dùng chỉ xem và đặt phòng trong danh mục do hành chính quản lý. Màn “Phòng họp” không có thao tác thêm, sửa hoặc xóa phòng.
7. Mở “Lịch của tôi” trực tiếp để xem các lịch của Nam. Tên phòng và thông tin cuộc họp lấy từ dữ liệu ứng dụng, kể cả khi chúng khác nội dung minh họa trong ảnh thiết kế.
8. Mỗi thẻ lịch có tiêu đề cuộc họp, tên phòng, ngày, giờ bắt đầu và giờ kết thúc. Nhãn “Đã đặt” có nền xanh nhạt và nhãn “Đã hủy” có nền xám nhạt.
9. Chỉ thẻ “Đã đặt” có nút “Hủy lịch” viền đỏ. Bấm nút phải hiện câu hỏi xác nhận bằng tiếng Việt. Nếu người dùng từ chối, thẻ vẫn ở trạng thái “Đã đặt”.
10. Sau khi xác nhận hủy, giữ thẻ trong “Lịch của tôi” với trạng thái “Đã hủy”, kể cả sau khi tải lại. Khoảng giờ vừa hủy được giải phóng trên màn “Phòng họp”.
11. Thông báo thành công, lỗi đặt trùng giờ và xác nhận hủy đều viết bằng tiếng Việt. Nếu bấm “Đặt phòng” khi bỏ trống “Nội dung”, hiện “Vui lòng nhập nội dung cuộc họp.”. Khi người dùng nhập nội dung, xóa lỗi để có thể gửi lại biểu mẫu.
