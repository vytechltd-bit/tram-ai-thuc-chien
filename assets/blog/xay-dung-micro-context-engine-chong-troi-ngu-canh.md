Khi lập trình với sự hỗ trợ của AI (AI-assisted Development / Vibe Coding), vấn đề đau đầu nhất của các kỹ sư không phải là AI không biết viết code, mà là **hiện tượng trôi ngữ cảnh (Context Drift)** khi dự án ngày một phình to.

Khi nạp toàn bộ một tệp mã nguồn dài 500 dòng hoặc đính kèm nhiều thư mục vào prompt, mô hình ngôn ngữ lớn (LLM) thường mắc lỗi:
1. **Lost-in-the-Middle:** Chỉ chú ý phần đầu và phần cuối của prompt, bỏ qua các ràng buộc logic ở giữa.
2. **Vi phạm nguyên tắc DRY (Don't Repeat Yourself):** Tự động viết lại các hàm tiện ích đã tồn tại thay vì tái sử dụng module có sẵn.
3. **Bùng nổ kiểu `any`:** AI lách qua hệ thống kiểm tra kiểu tĩnh của TypeScript để hoàn thành tác vụ nhanh nhất.
4. **Phá vỡ UI Kit:** Tự tiện sinh inline style hoặc class CSS lạ thay vì kế thừa Design Tokens chuẩn của dự án.

Để khắc phục triệt để, chúng ta cần một **Micro-Context Engine** — công cụ phân tích cú pháp tĩnh (AST) để chỉ bóc tách và cung cấp chính xác các giao ước (Interface, Types, Props) cần thiết cho AI.

---

## 1. Kiến Trúc Của Một Micro-Context Engine

Thay vì gửi mã nguồn thô chứa đầy logic thuật toán chi tiết cho AI, Micro-Context Engine hoạt động như một màng lọc thông minh:

```mermaid
flowchart LR
    A["File Mã Nguồn Mục Tiêu (TypeScript)"] --> B["AST Parser (@babel/parser)"]
    B --> C["Cây Cú Pháp Trừu Tượng (AST)"]
    C --> D["AST Traverser (@babel/traverse)"]
    D -->|Lọc bỏ Logic chi tiết| E["Trích xuất Interface / Type / Props"]
    E --> F["Micro-Context Gọn Nhẹ (Chỉ 200 - 400 Tokens)"]
    F --> G["AI Coding Agent"]
```

Bằng cách này:
* Dung lượng Token gửi vào LLM giảm từ 70% đến 90%.
* AI tập trung 100% vào **giao ước dữ liệu (Contract)** mà không bị phân tâm bởi các đoạn code rườm rà xung quanh.

---

## 2. Hướng Dẫn Xây Dựng Micro-Context Engine Bằng Node.js

Dưới đây là mã nguồn thực tế xây dựng công cụ trích xuất ngữ cảnh vi mô sử dụng thư viện phân tích cú pháp Babel.

### Bước 1: Khởi tạo dự án và cài đặt thư viện
```bash
npm install @babel/parser @babel/traverse @babel/types
npm install --save-dev typescript @types/node
```

### Bước 2: Hiện thực hóa bộ phân tích AST (AST Analyzer)
Tạo tệp `micro-context-engine.js`:

```javascript
const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;

// Hàm đọc file và chuyển thành cây AST
function getAST(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  return parser.parse(content, {
    sourceType: 'module',
    plugins: ['typescript', 'jsx']
  });
}

// Hàm trích xuất ngữ cảnh vi mô từ một component hoặc service mục tiêu
function extractMicroContext(entryPath) {
  const dependencyTypes = [];
  const resolvedImports = [];

  const entryAST = getAST(entryPath);
  const baseDir = path.dirname(entryPath);

  // 1. Thu thập đường dẫn import tương đối nội bộ
  traverse(entryAST, {
    ImportDeclaration(astPath) {
      const importSource = astPath.node.source.value;
      if (importSource.startsWith('.')) {
        // Hỗ trợ cả file .ts và .tsx
        let fullPath = path.resolve(baseDir, importSource);
        if (fs.existsSync(fullPath + '.ts')) fullPath += '.ts';
        else if (fs.existsSync(fullPath + '.tsx')) fullPath += '.tsx';
        
        if (fs.existsSync(fullPath)) {
          resolvedImports.push(fullPath);
        }
      }
    }
  });

  // 2. Duyệt qua từng file phụ thuộc để trích xuất Interface và Type
  resolvedImports.forEach(depPath => {
    const depAST = getAST(depPath);
    const fileContent = fs.readFileSync(depPath, 'utf-8');

    traverse(depAST, {
      TSInterfaceDeclaration(astPath) {
        const start = astPath.node.start;
        const end = astPath.node.end;
        dependencyTypes.push(`// Nguồn: ${path.basename(depPath)}
` + fileContent.slice(start, end));
      },
      TSTypeAliasDeclaration(astPath) {
        const start = astPath.node.start;
        const end = astPath.node.end;
        dependencyTypes.push(`// Nguồn: ${path.basename(depPath)}
` + fileContent.slice(start, end));
      }
    });
  });

  return dependencyTypes.join('\n\n');
}

// Chạy thử nghiệm trích xuất ngữ cảnh
try {
  const targetFile = path.resolve(__dirname, './src/components/UserCard.tsx');
  if (fs.existsSync(targetFile)) {
    const context = extractMicroContext(targetFile);
    console.log('--- MICRO-CONTEXT TRÍCH XUẤT CHO AI AGENT ---');
    console.log(context);
  } else {
    console.log('Vui lòng chỉ định đường dẫn tệp component thực tế để kiểm tra.');
  }
} catch (error) {
  console.error('Lỗi khi phân tích ngữ cảnh:', error.message);
}
```

---

## 3. Phân Tích Cơ Chế Hoạt Động & Ưu Điểm Kỹ Thuật

1. **Không dùng Regex sơ sài:** Việc dùng biểu thức chính quy (Regex) để tìm kiếm interface thường bị lỗi khi có comment nhiều dòng hoặc interface lồng nhau. Sử dụng AST Parser chuẩn bảo đảm độ chính xác cú pháp 100%.
2. **Nhắm trúng 2 Node trọng tâm:** `TSInterfaceDeclaration` và `TSTypeAliasDeclaration` là hai thành phần duy nhất mà AI cần biết để hiểu mô hình dữ liệu. Toàn bộ phần logic bên trong hàm hay render DOM đều bị lược bỏ.
3. **Bảo mật mã nguồn nội bộ:** Bạn không gửi toàn bộ thuật toán nghiệp vụ nhạy cảm lên máy chủ LLM bên ngoài, chỉ gửi cấu trúc dữ liệu public.

---

## 4. Kỷ Luật Lập Trình Bắt Buộc Khi Ứng Dụng Micro-Context

Để Micro-Context Engine phát huy tối đa sức mạnh, đội ngũ kỹ thuật cần tuân thủ 3 nguyên tắc:

### 1. Tuyệt đối nói không với kiểu `any`
Sử dụng cờ `"noImplicitAny": true` và `"strict": true` trong `tsconfig.json`. Mọi dữ liệu đi qua module đều phải được định kiểu rõ ràng, giúp Micro-Context Engine có dữ liệu chuẩn để trích xuất.

### 2. Phân tách rõ ràng Smart Component và Dumb Component
* **Dumb Components (UI thuần túy):** Chỉ nhận `props` và render giao diện. Loại component này cực kỳ phù hợp để AI tạo tự động dựa trên Interface Props được cung cấp.
* **Smart Components (Container logic):** Chứa state, gọi API và xử lý side-effects.

### 3. Tái sử dụng UI Kit có sẵn
Thay vì để AI tự do nghĩ ra các class CSS hoặc component con mới, hãy cung cấp một danh mục (Registry) các UI component được phép sử dụng (như Button, Modal, Card, Input).

---

## 🎁 Quà Tặng: Mã Nguồn Mẫu AST Parser & Checklist Quản Lý Ngữ Cảnh

> ### 📦 BỘ CÔNG CỤ TỐI ƯU HÓA NGỮ CẢNH CODE AI:
> 1. **Mã Nguồn Mẫu Micro-Context Engine (Node.js & TypeScript):** Full source code đã tích hợp sẵn hỗ trợ cả JSX/TSX và alias path `@/`.
> 2. **Checklist 10 Điểm Quản Lý Ngữ Cảnh Khi Lập Trình Với AI:** Hướng dẫn cấu hình context budget cho Cursor, Claude Code và Antigravity.
> 3. **Script Tự Động Quét Type Safety:** Script CI/CD tự động cảnh báo khi AI sinh code có chứa `any` hoặc inline style.
> 
> 👉 **Tải về ngay:** Nhắn [Zalo Trạm AI Thực Chiến](https://zalo.me/0968126922) để nhận.

---

## Bài Viết Liên Quan:
* [Kiến Trúc System Prompt 3 Tầng Chuẩn Enterprise](#/blog/kien-truc-system-prompt-3-tang-quan-ly-micro-context)
* [Khắc Phục Sự Cố Ngộ Độc Ngữ Cảnh Khi Lập Trình](#/blog/giai-doc-ngu-canh-context-poisoning-khi-code-voi-ai)

*Nguồn tham khảo: Unicode.vn*
