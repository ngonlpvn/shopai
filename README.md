# ShopAI

ShopAI là đồ án môn học mô phỏng cửa hàng thiết bị điện tử trên ứng dụng React Native. Người dùng có thể duyệt danh mục sản phẩm bằng tiếng Việt, thử quy trình đặt hàng và hỏi trợ lý mua sắm dùng Gemini. API viết bằng NestJS xử lý tài khoản dùng thử và giữ khóa API Gemini trên máy chủ.

## Chức năng

- Duyệt, tìm kiếm và lọc danh mục thiết bị điện tử mẫu.
- Xem chi tiết sản phẩm, chọn mặt hàng, đổi số lượng và mô phỏng đặt hàng.
- Đăng ký và đăng nhập bằng tài khoản dùng thử lưu trong MongoDB. Mỗi mật khẩu được băm bằng scrypt với một giá trị ngẫu nhiên riêng.
- Hỏi trợ lý mua sắm bằng tiếng Việt để được tư vấn về thiết bị điện tử.

## Kiến trúc

```mermaid
flowchart LR
  Mobile["Ứng dụng React Native"] -->|"Tài khoản dùng thử và trò chuyện"| API[API NestJS]
  API -->|"Hồ sơ tài khoản"| DB[(MongoDB)]
  API -->|"Câu hỏi về sản phẩm"| AI[API Gemini]
```

| Thư mục | Nội dung |
| --- | --- |
| [`ShopAIfront/`](ShopAIfront/) | Màn hình React Native, điều hướng, trạng thái giỏ hàng và mã gọi API |
| [`shop-aiback/`](shop-aiback/) | API NestJS, mô hình dữ liệu tài khoản trong MongoDB và tích hợp Gemini |

## Chạy thử trên máy

Cần Node.js 22 LTS từ bản 22.13 trở lên, MongoDB chạy trên máy và trình giả lập Android. Phần Android dùng JDK 17 và Android SDK Platform 36. Kho mã nguồn cũng có cấu hình cho iOS. [Hướng dẫn thiết lập React Native 0.83](https://reactnative.dev/docs/0.83/set-up-your-environment).

### 1. Khởi động API

```sh
cd shop-aiback
npm ci
```

Sao chép tệp `.env.example` thành `.env` trong cùng thư mục. Cấu hình mẫu dùng cơ sở dữ liệu cục bộ `shopai_demo` và cho API lắng nghe tại `127.0.0.1:5000`. Hãy khởi động MongoDB trước khi chạy API. Để bật trợ lý mua sắm, điền khóa Gemini vào `GEMINI_API_KEY` trong `.env` và chọn một mô hình được hỗ trợ bằng `GEMINI_MODEL`. [Tệp cấu hình mẫu](shop-aiback/.env.example) · [Danh sách mô hình Gemini](https://ai.google.dev/gemini-api/docs/models).

```sh
npm run start:dev
```

### 2. Chạy ứng dụng di động

Mở trình giả lập Android. Từ thư mục gốc của kho mã nguồn, mở cửa sổ dòng lệnh mới và chạy các lệnh sau.

```sh
cd ShopAIfront
npm ci
npm run android
```

Trình giả lập gọi API tại `10.0.2.2:5000`. Nếu đổi cổng hoặc chạy trên điện thoại thật, hãy cập nhật địa chỉ API trong tệp cấu hình của ứng dụng. [Cấu hình địa chỉ API](ShopAIfront/src/config.ts).

### 3. Dùng thử ứng dụng

1. Tìm một máy tính xách tay và thêm sản phẩm vào giỏ hàng.
2. Chọn phương thức thanh toán để tạo đơn hàng mô phỏng.
3. Mở mục Tài khoản và đăng ký bằng thông tin dùng thử.
4. Sau khi cấu hình Gemini, mở cửa sổ trò chuyện và hỏi trợ lý cách chọn máy tính xách tay.

## API

| Đường dẫn | Chức năng |
| --- | --- |
| `GET /` | Kiểm tra API đang chạy |
| `POST /users/register` | Tạo tài khoản dùng thử bằng tên, địa chỉ email và mật khẩu |
| `POST /users/login` | Kiểm tra thông tin đăng nhập và trả về hồ sơ tài khoản |
| `POST /ai/chat` | Gửi `{ "prompt": "..." }` và nhận `{ "text": "..." }` |

## Kiểm tra

Trong `shop-aiback`, chạy `npm run build` để biên dịch và `npm test -- --runInBand` để chạy kiểm thử. Lệnh kiểm thử toàn trình `npm run test:e2e -- --runInBand` cần cấu hình MongoDB trong `.env`. Trong `ShopAIfront`, chạy `npx tsc --noEmit` và `npm test -- --runInBand` để kiểm tra kiểu dữ liệu và chạy kiểm thử ứng dụng.

## Phạm vi đồ án

Giá và thông số sản phẩm là dữ liệu mẫu. Giỏ hàng, lịch sử đơn hàng và trạng thái đăng nhập chỉ được giữ trong phiên chạy hiện tại. Thanh toán được mô phỏng. Khi đăng nhập thành công, API chỉ trả về hồ sơ tài khoản và chưa cấp mã phiên. API được cấu hình để chạy cục bộ. Hãy dùng thông tin mẫu khi chạy thử.
