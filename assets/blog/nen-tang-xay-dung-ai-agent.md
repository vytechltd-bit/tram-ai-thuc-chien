> **Tóm tắt nhanh (TL;DR):** Xây dựng một AI Agent không đơn thuần là gọi một câu API đến OpenAI hay Anthropic kèm theo vòng lặp while. Để một hệ thống tác tử tự hành có thể chạy ổn định trong môi trường doanh nghiệp mà không rơi vào vòng lặp vô tận (Infinite Loops) hay làm hỏng dữ liệu, kỹ sư cần thiết lập **Bộ khung 4 trụ cột**: Planning (Lập kế hoạch), Memory (Bộ nhớ ngắn hạn & dài hạn), Tools Execution (Môi trường thực thi công cụ), và Reflection/Safety Guardrails (Cơ chế phản tư và chốt chặn an toàn).

---

## 1. 4 Trụ cột sống còn của một AI Agent thực chiến

```
┌────────────────────────────────────────────────────────────────────────┐
│                        KIẾN TRÚC AI AGENT CHUẨN                        │
├────────────────────────────────────────────────────────────────────────┤
│ 1. PLANNING (Lập kế hoạch & Phân rã mục tiêu)                          │
│ - Tree of Thoughts (ToT), ReAct Pattern, Phân rã sub-tasks             │
│ - Tự động đánh giá tính khả thi trước khi hành động                    │
├────────────────────────────────────────────────────────────────────────┤
│ 2. MEMORY (Hệ thống bộ nhớ phân tầng)                                  │
│ - Short-term: Context Window lưu trạng thái bước chạy hiện tại          │
│ - Long-term: Vector DB (Pinecone/Qdrant) lưu tri thức nghiệp vụ        │
│ - Working Memory: Biến trạng thái JSON lưu kết quả các tool            │
├────────────────────────────────────────────────────────────────────────┤
│ 3. TOOLS / ACTION EXECUTION (Thực thi công cụ chuẩn hóa)               │
│ - Model Context Protocol (MCP) kết nối API bên ngoài                   │
│ - Quyền hạn tối thiểu (Principle of Least Privilege)                   │
├────────────────────────────────────────────────────────────────────────┤
│ 4. REFLECTION & GUARDRAILS (Phản tư & Phòng hộ an toàn)                │
│ - Bộ đếm vòng lặp chống treo (Max Iterations = 10)                     │
│ - Sentinel Validator kiểm tra hành vi độc hại                          │
│ - Cổng phê duyệt con người (Human Gate) cho tác vụ tài chính/xóa data  │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Hướng dẫn lập trình Agent ReAct bằng Python

```python
# react_agent_core.py

class SimpleReActAgent:
    def __init__(self, tools, max_steps=5):
        self.tools = tools
        self.max_steps = max_steps
        self.memory = []

    def execute_goal(self, goal: str):
        print(f"[AGENT START] Mục tiêu: {goal}")
        step = 0
        
        while step < self.max_steps:
            step += 1
            # 1. Thought: Lập luận bước tiếp theo
            thought = f"Bước {step}: Cần kiểm tra dữ liệu đầu vào."
            print(f"Thought: {thought}")

            # 2. Action: Gọi công cụ phù hợp
            action_result = self.tools.get("query_db", lambda: "Data OK")()
            print(f"Action Output: {action_result}")

            # 3. Observation & Stop Condition
            if action_result == "Data OK":
                print("[AGENT FINISH] Hoàn thành mục tiêu an toàn.")
                return True

        print("[AGENT HALT] Dừng lại do chạm giới hạn an toàn max_steps.")
        return False
```

---

## Nguồn tham khảo kỹ thuật
- Nguồn: SkillsBridge
