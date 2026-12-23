Khi phát triển các ứng dụng phần mềm quy mô Enterprise với sự đồng hành của AI Agents, vấn đề lớn nhất không nằm ở khả năng suy luận của mô hình, mà nằm ở **sự suy thoái chất lượng ngữ cảnh (Context Degradation)** theo thời gian.

Một quy trình lập trình nghiệp dư thường bắt đầu bằng cách ném yêu cầu chung chung vào prompt: *"Viết cho tôi tính năng thanh toán giỏ hàng"*. Kết quả là AI tự do sáng tạo kiểu dữ liệu, tự đặt tên hàm và sinh ra các component phá vỡ quy chuẩn dự án.

Để đảm bảo tính nhất quán và độ an toàn cấp doanh nghiệp, các kỹ sư cần triển khai **Mô hình Kiến trúc System Prompt 3 Tầng (3-Tier System Prompt Architecture)** kết hợp với cơ chế kiểm soát Micro-Context nghiêm ngặt.

---

## 1. Bản Chất Của Context Degradation Trong Dự Án Lớn

Hiện tượng suy thoái ngữ cảnh xảy ra khi dung lượng hội thoại phình to vượt qua ngưỡng tối ưu của mô hình. Lúc này, 3 hệ quả tiêu cực lập tức xuất hiện:
* **Mất định hướng cấu trúc (Architectural Drift):** AI bắt đầu quên đi các file cấu hình kiến trúc đã thỏa thuận ở đầu phiên làm việc.
* **Xâm lấn thư viện tùy tiện:** Thay vì dùng các thư viện đã được cài đặt sẵn trong `package.json`, AI tự ý import thêm các package lạ.
* **Lỗi Type-Safety âm thầm:** Để code chạy được mà không báo lỗi compiler, AI dùng thủ thuật `as any` hoặc `// @ts-ignore`.

Giải pháp triệt để là chia nhỏ không gian ngữ cảnh thành các vùng ranh giới có ngân sách token rõ ràng (Micro-Context Budget).

---

## 2. Chi Tiết Mô Hình Pipeline 3 Tầng Chuẩn Enterprise

```mermaid
flowchart TD
    subgraph Tầng 1: Contract-First Specification
        A["Interface & Data Schema"] --> B["API Contract DTOs"]
    end
    
    subgraph Tầng 2: Component Isolation Layer
        B --> C["Context Injector (Lọc Dumb Components)"]
        C --> D["Prompt Generator có Ràng buộc Ngữ Cảnh"]
    end
    
    subgraph Tầng 3: Automated Validation Gatekeeper
        D --> E["AI Agent Sinh Mã Nguồn"]
        E --> F["AST Linter (TypeScript Compiler API)"]
        F -->|Có Lỗi / Phát hiện any| G["Refining Feedback Loop (Self-Healing)"]
        G --> E
        F -->|Đạt chuẩn 100%| H["Merge Code Vào Codebase"]
    end
```

---

### Tầng 1: Tầng Đặc Tả Giao Ước (Contract-First Specification)

Mọi yêu cầu kỹ thuật phải bắt đầu từ định nghĩa hợp đồng dữ liệu bằng TypeScript Interface. Không bao giờ cho phép AI viết logic xử lý khi chưa có hợp đồng đã duyệt.

Ví dụ về định nghĩa ngân sách ngữ cảnh và giao ước module:

```typescript
// Định nghĩa ngân sách ngữ cảnh cho từng module
export interface MicroContextBudget {
  domainBoundary: string;       // Ranh giới nghiệp vụ (vd: "order", "billing")
  allowedImports: string[];     // Danh sách các package/file được phép import
  maxTokens: number;            // Ngân sách token tối đa cho prompt
  strictTypesOnly: boolean;     // Bắt buộc 100% typed, cấm any
}

// Hợp đồng dữ liệu bắt buộc của Domain
export interface DomainContract {
  entityName: string;
  schema: Record<string, unknown>;
  apiEndpoints: Array<{
    method: "GET" | "POST" | "PUT" | "DELETE";
    path: string;
    requestDto: string;
    responseDto: string;
  }>;
}
```

---

### Tầng 2: Tầng Cô Lập Component (Component Isolation Layer)

Để tránh việc AI tự tiện sinh ra HTML/CSS tùy tiện, chúng ta thiết lập cơ chế **Component Registry**. Mỗi prompt khi phát triển giao diện sẽ được đính kèm danh sách các Dumb Components (Atomic Components) được phép dùng.

Hàm tạo ngữ cảnh cô lập `buildIsolatedContext`:

```typescript
import fs from "fs";
import path from "path";

export function buildIsolatedContext(domain: string, allowedComponents: string[]): string {
  const registryPath = path.join(process.cwd(), "src/components/ui");
  let contextPrompt = `YOU ARE ONLY ALLOWED TO REUSE THE FOLLOWING UI COMPONENTS:
`;

  allowedComponents.forEach((cmp) => {
    const typeDefPath = path.join(registryPath, cmp, `${cmp}.d.ts`);
    if (fs.existsSync(typeDefPath)) {
      const content = fs.readFileSync(typeDefPath, "utf-8");
      contextPrompt += `
--- Component: ${cmp} ---
${content}
`;
    }
  });

  contextPrompt += `
STRICT RULE: Do not use native HTML elements if UI component exists. Do not use inline styles.`;
  return contextPrompt;
}
```

---

### Tầng 3: Tầng Thẩm Định Tự Động Bằng AST (Validation Gatekeeper)

Dù prompt có chi tiết đến đâu, AI vẫn có xác suất sinh lỗi. Vì vậy, hệ thống bắt buộc phải có bước kiểm định tự động bằng **TypeScript Compiler API** để chặn code kém chất lượng trước khi lưu vào file.

Script kiểm tra kỷ luật TypeScript và phát hiện từ khóa `any`:

```typescript
import * as ts from "typescript";

export function analyzeGeneratedAST(sourceCode: string): { isValid: boolean; errors: string[] } {
  const sourceFile = ts.createSourceFile("temp.ts", sourceCode, ts.ScriptTarget.Latest, true);
  const errors: string[] = [];

  function inspectNode(node: ts.Node) {
    // Chặn hoàn toàn việc sử dụng kiểu 'any'
    if (node.kind === ts.SyntaxKind.AnyKeyword) {
      const { line } = sourceFile.getLineAndCharacterOfPosition(node.getStart());
      errors.push(`Line ${line + 1}: Explicit 'any' type is forbidden. Use specific interfaces.`);
    }
    ts.forEachChild(node, inspectNode);
  }

  inspectNode(sourceFile);

  return {
    isValid: errors.length === 0,
    errors,
  };
}
```

Nếu AST Analyzer phát hiện lỗi, hệ thống không vứt bỏ toàn bộ kết quả mà kích hoạt **Vòng lặp tự sửa lỗi (Self-Healing Loop)**: Trích xuất đúng thông báo lỗi và dòng code vi phạm gửi ngược lại cho AI để sửa tức thì.

---

## 3. So Sánh Mô Hình Truyền Thống vs. Micro-Context Architecture

| Tiêu Chí So Sánh | Mô Hình Truyền Thống (Full Context) | Mô Hình Micro-Context 3 Tầng |
| :--- | :--- | :--- |
| **Cách nạp prompt** | Nạp toàn bộ file lớn hoặc tag cả thư mục | Chỉ nạp Interface, DTO và Component Props |
| **Dung lượng Token** | 5.000 - 20.000 tokens / prompt | 500 - 1.500 tokens / prompt (Tiết kiệm 80%) |
| **Tỷ lệ sinh lỗi (`any`, drift)** | Rất cao (> 35% trường hợp) | Cực kỳ thấp (< 3% trường hợp) |
| **Khả năng kiểm duyệt** | Phụ thuộc hoàn toàn vào mắt lập trình viên | Thẩm định tự động bằng AST Linter Gate |
| **Khả năng mở rộng dự án** | Càng lớn càng dễ vỡ hệ thống | Quy mô lớn vẫn duy trì tính ổn định cao |

---

## 4. 5 Best Practices Cho Kỹ Sư Phần Mềm Khi Làm Việc Với AI

1. **Luôn bắt đầu từ File Type Definition:** Trước khi viết component hay logic, hãy bảo AI tạo file `types.ts` trước. Đọc kỹ file này rồi mới ra lệnh tiếp.
2. **Áp dụng cờ Compiler nghiêm ngặt:** Đặt `"noUncheckedIndexedAccess": true` và `"noImplicitAny": true` trong file cấu hình.
3. **Giới hạn số file trong một prompt:** Không cho phép AI chỉnh sửa quá 2 file cùng lúc trong một lượt lệnh.
4. **Xóa ngữ cảnh (Clear Chat) sau mỗi tính năng:** Khi một task đã xong và test pass, hãy mở phiên làm việc mới để giữ đầu óc AI luôn sắc bén.
5. **Đưa tài liệu UI Kit vào System Prompt:** Định nghĩa rõ danh mục màu sắc, khoảng cách (Spacing) và component chuẩn để AI không tự ý biến tấu.

---

## 🎁 Quà Tặng: Template System Prompt 3 Tầng & Cấu Hình AST Linter

> ### 🏛️ BỘ FRAMEWORK ENTERPRISE CHO AI CODING:
> 1. **Mẫu System Prompt 3 Tầng Chuẩn Doanh Nghiệp (Markdown):** Sẵn sàng tích hợp vào Cursor Rules, Claude System Prompt hoặc Antigravity Agent.
> 2. **Script AST Linter Gatekeeper (TypeScript):** Tự động phát hiện kiểu `any`, inline styling và import trái phép.
> 3. **Bản Đồ Phân Quyền Micro-Context Cho Dự Án Next.js & React:** Hướng dẫn chia ranh giới Domain Context cho từng module.
> 
> 👉 **Tải về miễn phí:** Nhắn [Zalo Trạm AI Thực Chiến](https://zalo.me/0968126922) để nhận.

---

## Bài Viết Liên Quan:
* [Kỹ Thuật Xây Dựng Micro-Context Engine Bằng AST Parser](#/blog/xay-dung-micro-context-engine-chong-troi-ngu-canh)
* [Khắc Phục Sự Cố Ngộ Độc Ngữ Cảnh Khi Lập Trình](#/blog/giai-doc-ngu-canh-context-poisoning-khi-code-voi-ai)

*Nguồn tham khảo: Unicode.vn*
