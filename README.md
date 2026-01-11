# CRUD User API - Node.js + MongoDB

Dự án CRUD (Create, Read, Update, Delete) quản lý người dùng sử dụng Node.js, Express và MongoDB.

## Cấu trúc thư mục

```
my-node-project/
├── src/
│   ├── config/
│   │   └── db.js              # Cấu hình kết nối MongoDB
│   ├── models/
│   │   └── userModel.js       # Định nghĩa dữ liệu (Schema)
│   ├── services/
│   │   └── userService.js     # Logic nghiệp vụ (Xử lý dữ liệu)
│   ├── controllers/
│   │   └── userController.js  # Nhận request, trả response
│   ├── routes/
│   │   └── userRoutes.js      # Định nghĩa đường dẫn API
│   └── server.js              # File chạy chính
├── .env                       # Biến môi trường (Port, DB URL)
└── package.json               # File quản lý thư viện và lệnh chạy
```

## Cài đặt

1. **Cài đặt dependencies:**
   ```bash
   npm install
   ```

2. **Cấu hình môi trường:**
   - Mở file `.env` và cập nhật thông tin MongoDB của bạn:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/crud_user_db
   ```

3. **Chạy ứng dụng:**
   
   Development mode (với nodemon):
   ```bash
   npm run dev
   ```
   
   Production mode:
   ```bash
   npm start
   ```

## API Endpoints

### Users

- **GET** `/api/users` - Lấy tất cả users
- **GET** `/api/users/:id` - Lấy user theo ID
- **POST** `/api/users` - Tạo user mới
- **PUT** `/api/users/:id` - Cập nhật user
- **DELETE** `/api/users/:id` - Xóa user

### Ví dụ Request

**Tạo user mới:**
```bash
POST /api/users
Content-Type: application/json

{
  "name": "Nguyen Van A",
  "email": "nguyenvana@example.com",
  "password": "123456",
  "role": "user"
}
```

**Cập nhật user:**
```bash
PUT /api/users/123456
Content-Type: application/json

{
  "name": "Nguyen Van B",
  "email": "nguyenvanb@example.com"
}
```

## Công nghệ sử dụng

- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM cho MongoDB
- **dotenv** - Quản lý biến môi trường
- **nodemon** - Auto-restart server khi code thay đổi

## Kiến trúc

Dự án sử dụng kiến trúc MVC (Model-View-Controller) với các layer:

1. **Models** - Định nghĩa schema và cấu trúc dữ liệu
2. **Services** - Xử lý business logic
3. **Controllers** - Xử lý HTTP requests/responses
4. **Routes** - Định nghĩa API endpoints

## Yêu cầu hệ thống

- Node.js >= 14.x
- MongoDB >= 4.x
- npm hoặc yarn
