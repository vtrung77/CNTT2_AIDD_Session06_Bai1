# So sánh hai lượt dựng ứng dụng đặt phòng

Hai repo bắt đầu ở cùng commit `83ba13f`. Mỗi lượt dùng một hội thoại riêng và nhận nguyên văn lời giao sau.

> Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.

Lượt A ở commit `bbbe505` trong repo `app-a`. Lượt B có quy ước và ảnh thiết kế ở `ca3c42e`, bản dựng đầu ở `00d0fdb`. Bảng chấm theo 11 quyết định cuối cùng. Một dòng chỉ đạt khi thỏa tất cả các ý.

## Phòng họp

![Phòng họp ở 1100 px, A bên trái và B bên phải](docs/comparison/rooms.png)

## Lịch của tôi sau khi xác nhận hủy và tải lại

Cả hai lượt đều đặt rồi hủy “Đối chiếu hai lượt” tại Phòng Mai, 09:00–10:00 ngày 14/12/2026. Bên trái chỉ còn hai lịch ban đầu. Bên phải có thêm thẻ “Đã hủy”.

![Lịch của tôi ở 1100 px, A bên trái và B bên phải](docs/comparison/bookings.png)

## Đối chiếu từng quyết định

| # | Quyết định trong AGENTS.md | Cách kiểm trên web | Lượt A và bằng chứng | Lượt B và bằng chứng |
|---|---|---|---|---|
| 1 | Thanh điều hướng trên cùng có ba mục theo thứ tự “Đặt phòng”, “Phòng họp”, “Lịch của tôi”. Mục đang mở có chữ và gạch chân màu đỏ `#b3121b`. Nút hành động chính có nền cùng màu và chữ trắng. | Mở lần lượt các mục điều hướng và kiểm màu nút trong Chrome. | Chưa đạt. Chỉ có hai mục. Nút chọn phòng màu `#235c43`. | Đạt. Ba mục đúng thứ tự, mục hiện tại gạch đỏ, nút chính nền `#b3121b` chữ trắng. |
| 2 | Các danh sách dùng thẻ trắng, viền mảnh, góc bo như hai ảnh trong `docs/design/`. Ở chiều rộng 1100 px, ba thẻ nằm cạnh nhau. Trên điện thoại, các thẻ xếp thành một cột. | Xem cả hai danh sách ở 1100 px và thu cửa sổ còn 390 px. | Chưa đạt. Thẻ phòng đổi từ ba cột sang một cột đúng yêu cầu. Thẻ lịch luôn xếp dọc, kể cả khi có ba lịch. | Đạt. Cả ba nút đặt phòng và ba nút hủy ở cùng hàng trên desktop, chuyển thành một cột trên điện thoại. |
| 3 | Ngày hiển thị theo dạng `dd/mm/yyyy`, ví dụ `14/12/2026`. Cùng ngày đó trong yêu cầu và phản hồi API có dạng `2026-12-14`. | Chọn ngày 14/12, mở biểu mẫu và lịch cá nhân, đối chiếu dữ liệu API. | Chưa đạt. Thẻ lịch ghi `14/12/2026`, API trả `2026-12-14`, nhưng ô ngày của form hiện `12/14/2026` trong Chrome dùng để thử. | Đạt. Bộ chọn, form và thẻ lịch hiện `14/12/2026`. Yêu cầu đặt và dữ liệu lịch dùng `2026-12-14`. |
| 4 | Trên “Phòng họp”, đặt bộ chọn ngày phía trên danh sách. Mỗi thẻ ghi tên phòng, sức chứa theo số người và các khoảng giờ đã đặt trong ngày đang chọn. Khi phòng trống, hiện “Còn trống cả ngày”. | Xem ba thẻ phòng ngày 14/12/2026. | Chưa đạt. Có sức chứa 6, 10, 20 người. Thiếu bộ lọc ngày và giờ bận. | Đạt. Sen bận 09:00–10:00, Trúc bận 13:30–14:30, Mai hiện “Còn trống cả ngày”. |
| 5 | Mỗi thẻ phòng có nút “Đặt phòng này”. Bấm nút sẽ mở biểu mẫu “Đặt phòng” với đúng phòng và ngày đang xem. | Bấm nút trên từng thẻ Sen, Trúc, Mai rồi kiểm phòng và ngày trên form. | Chưa đạt. “Chọn phòng” mở đúng phòng nhưng ngày trên form còn trống. | Đạt. Cả ba nút “Đặt phòng này” mở đúng phòng và giữ ngày 14/12/2026. |
| 6 | Người dùng chỉ xem và đặt phòng trong danh mục do hành chính quản lý. Màn “Phòng họp” không có thao tác thêm, sửa hoặc xóa phòng. | Rà các thao tác trên danh mục phòng. | Đạt. Có “Chọn phòng” để đặt. Không có nút quản trị phòng. | Đạt. Mỗi thẻ có “Đặt phòng này”. Không có nút thêm, sửa hoặc xóa phòng. |
| 7 | Mở “Lịch của tôi” trực tiếp để xem các lịch của Nam. Tên phòng và thông tin cuộc họp lấy từ dữ liệu ứng dụng, kể cả khi chúng khác nội dung minh họa trong ảnh thiết kế. | Mở lịch cá nhân, đặt thêm lịch có tiêu đề riêng rồi xem lại. | Đạt. Có lịch mới của Nam và hai lịch mẫu của Nam. Không hiện lịch “Phỏng vấn” của Hà. | Đạt. Lịch thử xuất hiện ngay cùng hai lịch của Nam. Không yêu cầu đăng nhập và không hiện “Ôn tập sprint” từ ảnh thiết kế. |
| 8 | Mỗi thẻ lịch có tiêu đề cuộc họp, tên phòng, ngày, giờ bắt đầu và giờ kết thúc. Nhãn “Đã đặt” có nền xanh nhạt và nhãn “Đã hủy” có nền xám nhạt. | Đọc thẻ trước và sau khi hủy. | Chưa đạt. Có đủ thông tin cuộc họp nhưng thiếu cả hai nhãn trạng thái. | Đạt. Thẻ có đủ nội dung, phòng, ngày và cặp giờ. Sau khi hủy, nhãn xanh “Đã đặt” đổi sang nhãn xám “Đã hủy”. |
| 9 | Chỉ thẻ “Đã đặt” có nút “Hủy lịch” viền đỏ. Bấm nút phải hiện câu hỏi xác nhận bằng tiếng Việt. Nếu người dùng từ chối, thẻ vẫn ở trạng thái “Đã đặt”. | Bấm hủy lịch thử, từ chối rồi mở xác nhận lần nữa. | Chưa đạt. Hỏi bằng tiếng Việt và từ chối giữ lịch, nhưng nút màu xanh và thẻ thiếu trạng thái. | Đạt. Nút viền đỏ mở câu hỏi tiếng Việt. Từ chối giữ nguyên “Đã đặt”. Sau khi xác nhận, nút hủy biến mất trên đúng thẻ. |
| 10 | Sau khi xác nhận hủy, giữ thẻ trong “Lịch của tôi” với trạng thái “Đã hủy”, kể cả sau khi tải lại. Khoảng giờ vừa hủy được giải phóng trên màn “Phòng họp”. | Xác nhận hủy lịch thử, tải lại lịch, kiểm phòng và đặt lại giờ cũ. | Chưa đạt. Lịch thử biến mất cả sau khi tải lại. | Đạt. Thẻ vẫn ghi “Đã hủy” sau khi tải lại. Mai hiện trống cả ngày và API trả `201` khi đặt lại 09:00–10:00. |
| 11 | Thông báo thành công, lỗi đặt trùng giờ và xác nhận hủy đều viết bằng tiếng Việt. Nếu bấm “Đặt phòng” khi bỏ trống “Nội dung”, hiện “Vui lòng nhập nội dung cuộc họp.”. Khi người dùng nhập nội dung, xóa lỗi để có thể gửi lại biểu mẫu. | Thử đặt thành công, đặt trùng, hủy, gửi form trống rồi nhập lại. | Chưa đạt theo quy ước cuối. Ba thông báo đầu bằng tiếng Việt, nhưng Chrome báo “Please fill out this field.” khi thiếu nội dung. | Đạt sau sửa. Bản đầu cũng báo tiếng Anh. Bản cuối hiện “Vui lòng nhập nội dung cuộc họp.”. Điền nội dung và gửi lại thành công. |

## Màn đã có và phạm vi thay đổi

- **A** thay màn đặt phòng ban đầu bằng form mở từ “Chọn phòng”. Vẫn đặt được và vẫn báo trùng, nhưng mất lối vào “Đặt phòng” và phải nhập ngày. Thanh đầu trang có thêm tên Nam.
- **B** giữ mục “Đặt phòng”. Đã mở trực tiếp mục này, chọn phòng, gửi form và nhận thông báo đặt trùng. Sau bản sửa, đã đặt thành công từ màn này sau khi điền lại nội dung.
- Cả hai lượt đã build thành công. Khi chạy web, cả hai đều chặn yêu cầu đặt trùng. Hai ảnh chụp mỗi lượt dùng cùng kích thước 1100 × 720 px.

## Kết luận

- Theo 11 quy ước cuối, **A đạt 2/11**, **B trước sửa đạt 10/11**, **B sau sửa đạt 11/11**. Trước khi bổ sung ca form trống, A đạt thêm mục 11 và B đạt cả 11 mục ban đầu.
- A tự suy ra được người dùng Nam và bước xác nhận hủy. Màu đỏ của nhóm và yêu cầu giữ lịch đã hủy để cuối tháng thống kê chỉ xuất hiện đúng ở B.
- Lỗi lặp lại được ở B là thông báo mặc định bằng tiếng Anh khi bỏ trống “Nội dung”. Nhóm đã bổ sung ca này vào mục 11 và kiểm lại cả bước sửa dữ liệu rồi gửi thành công.
