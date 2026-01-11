import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import dotenv from "dotenv";
dotenv.config();

// Cấu hình Swagger/OpenAPI 3.0
const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "User CRUD API Documentation",
            version: "1.0.0",
            description: "API quản lý User với đầy đủ chức năng CRUD (Create, Read, Update, Delete)",
            contact: {
                name: "API Support",
                email: "support@example.com",
            },
        },
        servers: [
            {
                url: process.env.API_URL,
                description: "Development Server",
            },
        ],
        // Định nghĩa các schemas dùng chung
        components: {
            schemas: {
                // Schema cho User model
                User: {
                    type: "object",
                    required: ["name", "email"],
                    properties: {
                        _id: {
                            type: "string",
                            description: "ID tự động tạo bởi MongoDB",
                            example: "69635948dc008da3c88081ec",
                        },
                        name: {
                            type: "string",
                            description: "Tên người dùng",
                            example: "John Doe",
                        },
                        email: {
                            type: "string",
                            format: "email",
                            description: "Email (phải unique)",
                            example: "john@example.com",
                        },
                        age: {
                            type: "number",
                            description: "Tuổi (mặc định 18)",
                            default: 18,
                            example: 25,
                        },
                        createdAt: {
                            type: "string",
                            format: "date-time",
                            description: "Thời gian tạo (tự động)",
                        },
                        updatedAt: {
                            type: "string",
                            format: "date-time",
                            description: "Thời gian cập nhật (tự động)",
                        },
                    },
                },
                // Schema cho request body khi tạo user
                UserInput: {
                    type: "object",
                    required: ["name", "email"],
                    properties: {
                        name: {
                            type: "string",
                            description: "Tên người dùng",
                            example: "John Doe",
                        },
                        email: {
                            type: "string",
                            format: "email",
                            description: "Email",
                            example: "john@example.com",
                        },
                        age: {
                            type: "number",
                            description: "Tuổi",
                            example: 25,
                        },
                    },
                },
                // Schema cho response thành công khi tạo user
                CreateUserResponse: {
                    type: "object",
                    properties: {
                        message: {
                            type: "string",
                            example: "Tạo user thành công",
                        },
                        data: {
                            $ref: "#/components/schemas/User",
                        },
                    },
                },
                // Schema cho response thành công khi update user
                UpdateUserResponse: {
                    type: "object",
                    properties: {
                        message: {
                            type: "string",
                            example: "Update thành công",
                        },
                        data: {
                            $ref: "#/components/schemas/User",
                        },
                    },
                },
                // Schema cho response thành công khi xóa user
                DeleteUserResponse: {
                    type: "object",
                    properties: {
                        message: {
                            type: "string",
                            example: "Xóa thành công",
                        },
                    },
                },
                // Schema cho error response
                ErrorResponse: {
                    type: "object",
                    properties: {
                        message: {
                            type: "string",
                            description: "Thông báo lỗi",
                            example: "Không tìm thấy user",
                        },
                    },
                },
            },
        },
    },
    // Đường dẫn đến các file chứa JSDoc comments
    apis: ["./src/routes/*.js"],
};

// Tạo swagger specification
const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Export hàm setup Swagger UI
export const setupSwagger = (app) => {
    // Swagger UI route
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

    // Swagger JSON route (để xem raw JSON)
    app.get("/api-docs.json", (req, res) => {
        res.setHeader("Content-Type", "application/json");
        res.send(swaggerSpec);
    });

    console.log("📚 Swagger Docs available at http://localhost:3001/api-docs");
};
