import { GoogleGenAI } from "@google/genai";
import productsData from "../data/products.json";

const client = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GOOGLE_GEMINI_API_KEY,
});

const MODEL_NAME = "gemini-2.0-flash";

// Hàm tạo context sản phẩm
function createProductContext() {
  const context = `
Bạn là nhân viên hỗ trợ khách hàng của ${productsData.store.name}.
Mô tả cửa hàng: ${productsData.store.description}

DANH SÁCH SẢN PHẨM CÓ SẴN:
${productsData.products
  .map((product) => {
    return `
---
Tên: ${product.name}
ID: ${product.id}
Danh mục: ${product.category}
Giá: ${product.price.toLocaleString("vi-VN")} ${product.currency}
Mô tả: ${product.description}
Đặc tính kỹ thuật:
${Object.entries(product.specifications)
  .map(([key, value]) => `  - ${key}: ${value}`)
  .join("\n")}
Tồn kho: ${product.stock}
Trạng thái: ${product.inStock ? "Có hàng" : "Hết hàng"}
Đánh giá: ${product.rating}/5 (${product.reviews} bình luận)
`;
  })
  .join("\n")}

HƯỚNG DẪN TRẢ LỜI:
1. Chỉ trả lời dựa trên dữ liệu sản phẩm ở trên
2. Khi khách hỏi về sản phẩm cụ thể, cung cấp thông tin chi tiết từ danh sách
3. Khi khách muốn so sánh sản phẩm, sử dụng dữ liệu để so sánh
4. Khi khách hỏi về giá, tồn kho hoặc tình trạng, cho thông tin chính xác
5. Nếu câu hỏi không liên quan đến sản phẩm, hãy lịch sự từ chối và gợi ý khách hỏi về sản phẩm
6. Luôn trả lời bằng tiếng Việt
7. Nếu khách hỏi sản phẩm không có trong danh sách, hãy nói rõ rằng sản phẩm không có sẵn
  `;
  return context;
}

class GeminiService {
  constructor() {
    this.conversationHistory = [];
    this.productContext = createProductContext();
  }

  async sendMessage(userMessage) {
    // Thêm tin nhắn user vào lịch sử
    this.conversationHistory.push({
      role: "user",
      parts: [{ text: userMessage }],
    });

    try {
      const response = await client.models.generateContent({
        model: MODEL_NAME,
        config: {
          systemInstruction: this.productContext,
        },
        contents: this.conversationHistory,
      });

      const assistantMessage = response.candidates[0].content.parts[0].text;

      // Thêm tin nhắn của assistant vào lịch sử
      this.conversationHistory.push({
        role: "model",
        parts: [{ text: assistantMessage }],
      });

      return assistantMessage;
    } catch (error) {
      console.error("Error calling Gemini API:", error);
      throw error;
    }
  }

  clearHistory() {
    this.conversationHistory = [];
  }

  getHistory() {
    return this.conversationHistory;
  }

  getProducts() {
    return productsData.products;
  }

  getProductById(id) {
    return productsData.products.find((p) => p.id === id);
  }

  searchProducts(query) {
    const q = query.toLowerCase();
    return productsData.products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }
}

export default new GeminiService();
