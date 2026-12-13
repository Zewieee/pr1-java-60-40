import { MemoryHack } from '../types';

export const MEMORY_HACKS: MemoryHack[] = [
  {
    id: 'mh-1',
    category: 'Past Exam Trap',
    title: 'Số 0 đứng đầu số nguyên = Hệ bát phân (Octal!)',
    rule: 'Trong Java, `016` KHÔNG phải 16 mà là `1×8 + 6 = 14`. Gặp `{120, 200, 016}` chọn ngay `120 200 14`!',
    example: 'int x = 016; // x = 14'
  },
  {
    id: 'mh-2',
    category: 'Past Exam Trap',
    title: 'Dấu ngoặc kép "..." = String (bẫy "true" & "123")',
    rule: 'Cứ nằm trong `"..."` là `String`, KHÔNG phải `boolean` hay `int`. Còn `\'...\'` (nháy đơn) là `char` (bẫy `arr[i] = \'i\'` in `iiiii`!).',
    example: 'String data = "true";  char c = \'i\';'
  },
  {
    id: 'mh-3',
    category: 'Past Exam Trap',
    title: 'Bẫy từ tiếng Anh: WHILE ≠ UNTIL',
    rule: 'Đề tiếng Anh hay lừa: "The while loop repeats UNTIL condition is met?" → **FALSE**! Vòng `while` lặp **WHILE (trong khi)** điều kiện TRUE.',
    example: 'while (cond == true) { ... } // stops when false'
  },
  {
    id: 'mh-4',
    category: 'Past Exam Trap',
    title: 'String Pool: `==` với literal vs `Scanner`/`new`',
    rule: '`String s1="Hello"; String s2="Hello";` → `s1 == s2` là **TRUE** (cùng String Pool!). Nhưng chuỗi từ `Scanner` hoặc `new String("Hello")` → `==` là **FALSE** (dùng `.equals()`!).',
    example: '"Hi" == "Hi" -> true  |  new String("Hi") == "Hi" -> false'
  },
  {
    id: 'mh-5',
    category: 'Past Exam Trap',
    title: 'Bộ ba kích thước: `.length` vs `.length()` vs `.size()`',
    rule: 'Mảng (Array) không có ngoặc: `a.length`. Chuỗi (`String`) có ngoặc: `s.length()`. Collection (`ArrayList`, `HashSet`, `HashMap`) là `c.size()`.',
    example: 'arr.length  |  str.length()  |  list.size()'
  },
  {
    id: 'mh-6',
    category: 'Past Exam Trap',
    title: 'Thang tự động mở rộng (Widening) & Bẫy `1f`, `1l`',
    rule: 'Thứ tự tăng dần: `byte → short → int → long → float → double`. Nên `1f` gán được cho `float` & `double`; `1l` (long) gán được cho `long/float/double` nhưng CẤM gán ngầm vào `int`!',
    example: 'double d = 1f; // OK  |  int n = 1l; // COMPILE ERROR'
  },
  {
    id: 'mh-7',
    category: 'Past Exam Trap',
    title: 'Đếm số lần lặp `for` & Giá trị biến sau vòng lặp',
    rule: '`i = 0; i < N` → chạy **N** lần (dừng tại `i = N`). `i = 0; i <= N` → chạy **N + 1** lần (dừng tại `i = N + 1`). Bẫy `for (;;)` là HỢP LỆ!',
    example: 'for (int i = 0; i <= 5; i++) -> 6 times!'
  },
  {
    id: 'mh-8',
    category: 'Past Exam Trap',
    title: 'Đếm ký tự & `charAt()` nhớ ĐẾM CẢ DẤU CÁCH',
    rule: '`"I LOVE JAVA"` dài **11** (có 2 dấu cách). `charAt(4)` đếm `0:I, 1:space, 2:L, 3:O, 4:V` → **`V`**. `substring(a, b)` dài `b - a` (bỏ `b`).',
    example: '"I LOVE JAVA".length() == 11 | .charAt(4) == \'V\''
  },
  {
    id: 'mh-9',
    category: 'Core Syntax',
    title: '8 Primitive (Cấm nhầm `void` và `String`!)',
    rule: 'Mẹo đọc vần: **Bo - Cha - By - Sho - Int - Lo - Flo - Dou** (`boolean, char, byte, short, int, long, float, double`). `void` và `String` KHÔNG phải primitive!',
    example: 'boolean(1b), byte(8b), short/char(16b), int/float(32b), long/double(64b)'
  },
  {
    id: 'mh-10',
    category: 'Core Syntax',
    title: 'Bẫy `java.util.Scanner` vs `java.until.Scanner` & Xả `\\n`',
    rule: 'Gói là **`util`** (KHÔNG có chữ `n`). Đọc `nextInt()`/`nextDouble()` xong muốn đọc `nextLine()` hoặc nằm trong `catch` → PHẢI chèn `sc.nextLine();`!',
    example: 'int n = sc.nextInt(); sc.nextLine(); String s = sc.nextLine();'
  },
  {
    id: 'mh-11',
    category: 'OOP & Scope',
    title: 'Constructor, `static`, Overloading & Pass-by-Reference',
    rule: 'Constructor KHÔNG có kiểu trả về (cấm `void`). Overloading chỉ khác return type = LỖI. Truyền mảng/object vào method = truyền **Reference**. `static` chỉ gọi trực tiếp `static`.',
    example: 'public Baby(String n) {} // no void!'
  },
  {
    id: 'mh-12',
    category: 'Collections',
    title: 'Chọn đúng Collection trong 2 giây',
    rule: 'Có trùng + index → `ArrayList` (chèn đầu/giữa nhanh → `LinkedList`). Không trùng → `HashSet` (cần sắp A-Z → `TreeSet`). Key-Value → `HashMap`. Vào sau ra trước (LIFO) → `Stack`. Vào trước ra trước (FIFO) → `Queue` (`LinkedList`).',
    example: 'Arrays.equals(a, b) -> so nội dung | Arrays.asList(a) -> VIEW gắn mảng gốc!'
  },
  {
    id: 'mh-13',
    category: 'Algorithms',
    title: 'Công thức vàng Binary Search & Selection Sort',
    rule: 'Binary Search: BẮT BUỘC đã sắp, `high < low -> -1`, `mid = (low + high) / 2`, tốn `~log2(N)` bước. Selection Sort: mỗi lượt chọn `min_pos` rồi swap đúng 1 lần với `a[i]`.',
    example: 'a[mid] > k -> (low, mid-1) | a[mid] < k -> (mid+1, high)'
  },
  {
    id: 'mh-14',
    category: 'File I/O & Format',
    title: '3 quy tắc sống còn của File I/O & `format()`',
    rule: '(1) `File` KHÔNG đọc/ghi nội dung. (2) `PrintWriter` xóa file cũ + quên `close()` là file rỗng; muốn append dùng `new FileWriter(f, true)`. (3) `%f` mặc định 6 số lẻ, `-` căn trái, `0` đệm 0, `.2s` cắt 2 chữ, `readObject()` phải ép kiểu!',
    example: 'format("%05d|%-5d|%9.2s", 15, 15, "abc") -> "00015|15   |       ab"'
  },
  {
    id: 'mh-15',
    category: 'Java Graphics',
    title: 'Swing 5 dòng + Tọa độ vẽ hình',
    rule: '`extends JPanel` + `@Override paintComponent(Graphics g)` (không tự gọi, vẽ lại gọi `repaint()`). `drawLine(x1,y1,x2,y2)` khác `drawRect/fillOval(x, y, WIDTH, HEIGHT)`!',
    example: 'setPreferredSize(new Dimension(w, h)) + f.pack() + f.setLocationRelativeTo(null)'
  }
];
