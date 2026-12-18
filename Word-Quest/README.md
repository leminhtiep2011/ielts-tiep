# Word Quest · Continuous Overworld

Word Quest là game RPG học từ vựng tiếng Anh dạng top-down. Thế giới học tập dùng **một bản đồ overworld liên tục**, người chơi đi bộ giữa các khu vực.

## Cấu trúc thế giới
- Tiled map 120 × 90 ô, mỗi ô 32 px (có thể đổi kích thước trong `maps/village.json` và cấu hình runtime).
- Village Square ở trung tâm; 8 learning districts và Castle Hill thuộc cùng bản đồ.
- Đường bộ nối các district; bờ biển nằm phía đông.
- NPC, building, district bounds, props, spawn và Portal Stone nằm trong object layers Tiled.
- Chỉ có một Portal Stone ở quảng trường. Bản đồ HUD là bản đồ quan sát, không teleport.
- House interiors/adventure/visitor castle cần scene và backend riêng ở milestone tiếp theo.

## Chỉnh map bằng Tiled
Mở `maps/village.json` bằng Tiled, giữ tile size 32×32. Chỉnh Ground cho địa hình/đường; Districts cho bounds (properties `key`, `topic`); Buildings, NPCs, Props, Spawn và PortalStone cho đối tượng. Mỗi NPC cần properties `npcKey`, `emoji`, `description`, `topic`, `role`, `district`. Không tạo cổng riêng cho learning districts.

## Điều khiển
WASD/phím mũi tên; giữ chuột trái để đi theo con trỏ; điện thoại dùng joystick và nút tương tác. NPC chỉ hiện nhãn khi đến gần. Cỡ chữ lưu trên thiết bị.

## Supabase
Các migration Mốc 2 và Mốc 3, seed, RLS, quiz và economy hiện hữu được giữ nguyên; bản tái cấu trúc này không thay đổi database, coin hoặc logic quiz. Xem hướng dẫn cấu hình Supabase trong commit trước nếu cần.

## Giới hạn
Adventure scenes, visitor castle RPC/RLS, castle data-driven rendering và nhà riêng chưa có sẵn ở branch trước khi tái cấu trúc. Portal menu hiện là giao diện định tuyến; hai tính năng này chưa được kích hoạt và cần backend/scene tương ứng. Chưa có FPS benchmark hoặc kiểm tra Playwright trực quan được xác nhận; CI được bổ sung để chụp layout và ghi FPS.
