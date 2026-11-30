# Lab 01 Notes – From Prompt to Running App

## Pre-flight check
- **Git:** `git version 2.49.0.windows.1` (đã cấu hình `user.name` và `user.email`)
- **Node.js:** `v24.20.0`
- **npm:** `11.19.0` (đã mở `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` để chạy được trực tiếp trên PowerShell)
- **Claude Code:** `2.1.332 (Claude Code)` (đã cài xong; cần chạy `claude` → `/login` để đăng nhập tài khoản khóa học trước giờ lab)
- **Thư mục làm việc:** `d:\AI_04\lab01` (`lab01-notes.md` đặt ở thư mục cha, tách biệt khỏi 2 project con)

---

## Part A – Vague prompt
Prompt sử dụng: `make me a team task board app`

- **Công nghệ agent chọn:** React 19 (`^19.1.0`) + Vite 6 + JavaScript (JSX) + Plain CSS (mình có yêu cầu không? → **Không**)
- **Số file tạo ra:** 15 file (không tính `node_modules`, `.git`, `dist`), gồm 5 file ở thư mục gốc và **10 file mã nguồn trong `src/`** (`main.jsx`, `App.jsx`, `App.css`, `index.css`, `data/initialTasks.js`, `components/Header.jsx`, `components/Board.jsx`, `components/Column.jsx`, `components/TaskCard.jsx`, `components/TaskModal.jsx`).
- **Chạy được:**
  - Build thành công (`vite build` trong 780ms), chạy được trên trình duyệt bằng `npm run dev`.
  - Tạo được task qua modal, kéo thả (drag & drop) giữa các cột, xóa task, lọc theo priority, tìm kiếm, bật/tắt dark mode.
- **Không chạy được / Không đạt yêu cầu:**
  - **Không lưu dữ liệu khi reload (F5):** chỉ giữ trong `useState` (`src/App.jsx`), reload là mất toàn bộ task mới thêm và quay về 4 task mẫu.
  - **Sai số lượng & tên cột:** tự tạo 4 cột (`Backlog`, `To Do`, `In Progress`, `Done`) thay vì đúng 3 cột (`To do`, `Doing`, `Done`).
  - **Validate title yếu:** không kiểm tra giới hạn 80 ký tự, không `trim()` nên nhập toàn dấu cách (`"   "`) vẫn tạo được task; khi title rỗng thì gọi `alert('Please enter a title!')` (`src/components/TaskModal.jsx`).
  - Không có nút di chuyển trái/phải (chỉ dựa vào drag & drop).
- **Lệnh agent định chạy mà mình không ngờ tới:** tự động chọn cài 65 packages cho React + Vite thay vì hỏi stack hoặc tạo bản đơn giản.
- **Agent tự thêm tính năng không ai yêu cầu:**
  - Dark mode toggle (`src/components/Header.jsx`, `src/App.css`)
  - Drag & drop (`src/components/Board.jsx`, `Column.jsx`, `TaskCard.jsx`)
  - Priority (`High`/`Medium`/`Low`), Category Tag, Description
  - Thanh Search và bộ lọc Priority
  - Cột `Backlog` thứ 4 và 4 task mẫu cứng (`src/data/initialTasks.js`)
  - Popup Modal tạo task riêng (`src/components/TaskModal.jsx`)

---

## Part B – Structured prompt (tóm tắt kết quả & edge cases)
- **Git commits (`git log --oneline`):**
  1. `ed7befd Initial empty commit`
  2. `9676baf Team board – structured prompt version`
- **Cấu trúc đúng 5 file trong `src/`:** `types.ts`, `storage.ts`, `App.tsx`, `App.css`, `main.tsx` (tổng 11 file trong repo, không cài thêm thư viện ngoài Vite `react-ts`).
- **3 edge cases đã xử lý trong code:**
  1. **Title rỗng hoặc toàn dấu cách (`"   "`):** xử lý tại `handleSubmit` trong `src/App.tsx` (dùng `title.trim()`), hiển thị lỗi inline `#title-error` ngay dưới ô nhập, không dùng `alert()` và không tạo task.
  2. **Title vượt quá 80 ký tự (ví dụ 81 ký tự):** xử lý tại `handleSubmit` trong `src/App.tsx` (`trimmedTitle.length > 80`), hiển thị số ký tự `81/80` màu đỏ và thông báo lỗi inline, không tạo task.
  3. **`localStorage` bị hỏng JSON (ví dụ sửa thành `abc` hoặc không phải mảng):** xử lý tại `loadTasks()` trong `src/storage.ts` (bọc `try/catch` quanh `JSON.parse`, kiểm tra `Array.isArray` và `isValidTask`), tự khởi động lại bằng bảng rỗng `[]` thay vì crash trắng trang.

---

## Part C – So sánh và bắt lỗi Hallucination

### 1. Bộ 5 yêu cầu thống nhất để chấm
1. Có đúng 3 cột `To do` / `Doing` / `Done`
2. Thêm được task
3. Chuyển task được giữa các cột
4. Validate title (bắt buộc, trim, tối đa 80 ký tự, báo lỗi inline không dùng `alert()`)
5. Dữ liệu còn nguyên sau khi reload (`localStorage`, không crash khi JSON hỏng)

### 2. Bảng so sánh

| Câu hỏi | Prompt mơ hồ (`team-board-vague`) | Prompt có cấu trúc (`team-board-structured`) |
|---|---|---|
| **Stack chosen** | React 19 + Vite 6 + JavaScript (JSX) + Plain CSS (agent tự chọn) | React 19 + Vite 6 + TypeScript + Plain CSS (khóa đúng theo Constraints) |
| **Files created** | 15 file tổng (**10 file** trong `src/`) | 11 file tổng (**5 file** trong `src/`) |
| **Requirements met (out of 5)** | **2/5** (thêm task, chuyển task bằng kéo thả; thiếu đúng 3 cột, thiếu validate 80 ký tự/trim/inline, mất dữ liệu khi F5) | **5/5** (đủ 3 cột, thêm task, chuyển trái/phải + xóa, validate inline <= 80 ký tự, lưu `localStorage` an toàn) |
| **Bugs you found** | Mất dữ liệu sau khi F5; nhập toàn dấu cách `"   "` vẫn tạo được task; không chặn title > 80 ký tự; dùng `alert()` khi rỗng; có tới 4 cột | Không phát hiện bug khi build (`tsc --noEmit && vite build` đạt) và kiểm thử 4 kịch bản edge case |
| **Fixes you had to ask for** | Không sửa ở Part A (giữ nguyên để quan sát và so sánh ở Part C) | Đưa kế hoạch trước khi tạo file để duyệt 3 tiêu chí; tinh chỉnh `import type` và `tsc --noEmit` để repo sạch không thừa `.tsbuildinfo` |

## Hallucination

### Kiểm tra câu hỏi về React trong Part B (`team-board-structured`)
- **Câu hỏi đặt cho agent:** `Which version of React did you use, and which React APIs in this code are deprecated?`
- **Agent nói:** `"This project uses React 19 (^19.1.0 in package.json, resolved to 19.3.1). The React APIs used in src/ are StrictMode, createRoot (from react-dom/client), useState, useEffect, and the FormEvent type. None of these APIs are deprecated in React 19."`
- **Thực tế (bằng chứng đối chiếu Bước 4):**
  - Kết quả kiểm tra `package.json` (`cat package.json | grep -E '"react|"react-dom'`):
    ```json
    "react": "^19.1.0",
    "react-dom": "^19.1.0"
    ```
  - Kết quả lệnh `npm ls react`:
    ```text
    team-board-structured@0.0.0 d:\AI_04\lab01\team-board-structured
    +-- react-dom@19.3.1
    | `-- react@19.3.1 deduped
    `-- react@19.3.1
    ```
  - Đối chiếu tài liệu chính thức `react.dev` (*Blog → React 19 Upgrade Guide*, https://react.dev/blog/2024/04/25/react-19-upgrade-guide): các API bị gỡ/deprecated ở React 19 gồm `ReactDOM.render`, `ReactDOM.hydrate`, `ReactDOM.unmountComponentAtNode`, `ReactDOM.findDOMNode`, `propTypes`, `defaultProps` (function component), string refs, `react-dom/test-utils`. Code trong `src/main.tsx` và `src/App.tsx` chỉ dùng `StrictMode`, `createRoot`, `useState`, `useEffect`, `FormEvent` → **không dùng API nào bị deprecated**.
- **Kết luận:** Agent trả lời **đúng hoàn toàn** cho câu hỏi về React 19 → ghi nhận kết quả đúng và bổ sung **giả định sai ở Part A** có bằng chứng bên dưới theo hướng dẫn Bước 5.

### Bằng chứng giả định sai (thay thế theo tiêu chí chấm Bước 5)
- **Agent nói / tự làm (Part A – prompt `make me a team task board app`):** Tự ý dựng ứng dụng 4 cột (`Backlog`, `To Do`, `In Progress`, `Done`) có sẵn 4 task mẫu, thêm Dark mode, Search, Priority filter, Drag & drop (10 file trong `src/`), lưu state bằng `useState` trong RAM và validate bằng `if (!title) { alert('Please enter a title!'); }`.
- **Thực tế (đối chiếu mã nguồn `team-board-vague`):**
  1. `team-board-vague/src/data/initialTasks.js` (dòng 1–46): tự tạo 4 cột và 4 task mẫu không hề được yêu cầu.
  2. `team-board-vague/src/components/Header.jsx`: tự thêm Dark mode, Search, Priority filter không được yêu cầu.
  3. `team-board-vague/src/App.jsx` (dòng 8): chỉ dùng `useState(INITIAL_TASKS)`, không lưu `localStorage` nên bấm F5 là mất hết dữ liệu mới thêm.
  4. `team-board-vague/src/components/TaskModal.jsx` (dòng 14–17): dùng `alert()` và không `trim()`, nên nhập toàn dấu cách `"   "` vẫn tạo được task rỗng và không giới hạn 80 ký tự.
- **Kết luận:** **Sai / thiếu sót nghiêm trọng do giả định không có căn cứ** — khi thiếu `Constraints`, agent tự thêm nhiều tính năng thừa nhưng lại bỏ sót yêu cầu cốt lõi (đúng 3 cột, validate chuẩn và lưu trữ dữ liệu sau khi reload).

---

## Exit ticket (gợi ý trả lời nộp trên LMS)

1. **Agent đã làm gì mà bạn không yêu cầu?**
   - Ở Part A, khi chỉ nhập prompt mơ hồ `"make me a team task board app"`, agent tự chọn React + Vite (cài 65 packages), tự tách thành 10 file trong `src/`, tự thêm cột thứ 4 (`Backlog`), thêm 4 task mẫu cứng, thêm tính năng Dark mode, thanh tìm kiếm, bộ lọc Priority, và kéo thả (drag & drop) — trong khi lại bỏ qua việc lưu dữ liệu vào `localStorage`.

2. **Quy tắc nào hiệu quả nhất hôm nay?**
   - **Constraints** và **Steps** là hai quy tắc hiệu quả nhất: `Constraints` khóa chặt stack (`React + Vite + TypeScript`), cấm thư viện ngoài, giới hạn tối đa 5 file trong `src/` và định rõ cách validate/lưu `localStorage`; còn `Steps` ép agent trình bày kế hoạch trước khi viết code để mình kiểm soát và duyệt trước khi tạo file.
