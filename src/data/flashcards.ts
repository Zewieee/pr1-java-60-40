import { Flashcard } from '../types';

export const FLASHCARDS: Flashcard[] = [
  // ==================== PAST EXAM GOLDEN TRAPS (15 cards) ====================
  { id: 'fpe-1', chapter: 1, tag: 'Past Exam', front: 'What does `int[] x = {120, 200, 016};` print?', back: '120 200 14!\nMẹo: số int bắt đầu bằng 0 là hệ bát phân (octal): 016 = 1×8 + 6 = 14!' },
  { id: 'fpe-2', chapter: 2, tag: 'Past Exam', front: 'Given `String s1 = "Hello"; String s2 = "Hello";` — what are `s1.equals(s2)` and `s1 == s2`?', back: 'TRUE và TRUE!\nMẹo: 2 literal giống nhau dùng chung String Pool nên == là true (còn new String() hay Scanner mới ra false).' },
  { id: 'fpe-3', chapter: 2, tag: 'Past Exam', front: 'Fill in the blank: `_____ data = "true";`', back: 'String (KHÔNG phải boolean!).\nMẹo: cứ có dấu ngoặc kép "..." là String.' },
  { id: 'fpe-4', chapter: 3, tag: 'Past Exam', front: 'Fill in: `_____ data = 1f;` (options: String, double, void, int) AND NOT suitable for `_____ data = 1l;`?', back: '• `1f` gán được cho float VÀ double (widening).\n• `1l` (long) KHÔNG gán ngầm được cho `int` (nhưng gán được cho long, float, double!).' },
  { id: 'fpe-5', chapter: 2, tag: 'Past Exam', front: 'What are `"I LOVE JAVA".length()` and `"I LOVE JAVA".charAt(4)`?', back: '• length() = 11 (đếm cả 2 dấu cách!).\n• charAt(4) = \'V\' (0=I, 1=space, 2=L, 3=O, 4=V).' },
  { id: 'fpe-6', chapter: 4, tag: 'Past Exam', front: 'True or False: "The while loop repeats a block of code UNTIL the condition is met."', back: 'FALSE!\nMẹo tiếng Anh: while lặp WHILE (trong khi) điều kiện đúng, KHÔNG phải UNTIL (cho đến khi)!' },
  { id: 'fpe-7', chapter: 4, tag: 'Past Exam', front: 'What does `char arr[] = new char[5]; for (int i=0; i<5; i++) arr[i] = \'i\';` print?', back: 'iiiii!\nMẹo: \'i\' có nháy đơn là ký tự chữ i cố định, KHÔNG phải biến vòng lặp i.' },
  { id: 'fpe-8', chapter: 3, tag: 'Past Exam', front: 'True or False: "We can leave a section of a `for` loop header empty (e.g. `for (;;)`)."', back: 'TRUE!\nMiễn giữ đủ 2 dấu chấm phẩy ; ; bên trong for(...).' },
  { id: 'fpe-9', chapter: 6, tag: 'Past Exam', front: 'When you pass an array to a method, what does the method receive?', back: 'The reference (địa chỉ tham chiếu của mảng), KHÔNG phải bản copy!' },
  { id: 'fpe-10', chapter: 8, tag: 'Past Exam', front: 'What does `Arrays.equals(arr1, arr2)` return for `{1,2,3}` and `{1,2,3}`?', back: 'true ("Same") — vì Arrays.equals so sánh NỘI DUNG từng phần tử (khác với arr1 == arr2!).' },
  { id: 'fpe-11', chapter: 1, tag: 'Past Exam', front: 'Which is NOT a primitive type: `int`, `boolean`, `void`, `double`?', back: '`void` (và `String` cũng KHÔNG phải primitive!).\n8 primitive: boolean, char, byte, short, int, long, float, double.' },
  { id: 'fpe-12', chapter: 2, tag: 'Past Exam', front: 'What is the exact import path of `Scanner`?', back: '`java.util.Scanner` (Cẩn thận bẫy chính tả `java.until.Scanner`!).' },
  { id: 'fpe-13', chapter: 3, tag: 'Past Exam', front: 'How many times does `for (int i = 0; i <= 5; i++)` run vs `while (i < 5)` starting at 0?', back: '• `i = 0; i <= 5` → 6 lần (0,1,2,3,4,5).\n• `i = 0; i < 5` → 5 lần (0,1,2,3,4).' },
  { id: 'fpe-14', chapter: 3, tag: 'Past Exam', front: 'Given `int x = 17, a, b; a = x++; b = ++x;` — what are `x, a, b` at the end?', back: 'a = 17, b = 19, x = 19!\nMẹo: a nhận 17 (x→18), b nhận 19 (x→19) → cả 2 dòng println sau cùng đều in x=19.' },
  { id: 'fpe-15', chapter: 1, tag: 'Past Exam', front: 'Distinguish JDK, JRE, JVM, and `.class` extension?', back: '• JDK: compile + debug + execute.\n• JRE: runtime environment (libraries + JVM).\n• JVM: executes bytecode.\n• Compiled Java file extension: `.class`.' },

  // ==================== CHAPTERS 1–12 CORE (60 cards — English Front, Vi Back) ====================
  // Ch 1
  { id: 'f1-1', chapter: 1, tag: 'Theory', front: 'What 3 components make up an Algorithm (Lecture 1)?', back: '1. Set of simple steps (các bước đơn giản)\n2. Flow of control (luồng điều khiển)\n3. Means of determining when to stop (điều kiện dừng)' },
  { id: 'f1-2', chapter: 1, tag: 'Theory', front: 'Contrast Syntax error, Semantic error, and Logic error?', back: '• Syntax: sai cú pháp → không compile được.\n• Semantic: compile được nhưng crash lúc chạy.\n• Logic: chạy hết nhưng sai kết quả.' },
  { id: 'f1-3', chapter: 1, tag: 'CLI', front: 'CMD commands to compile and run `HelloWorld.java`?', back: 'Compile: `javac HelloWorld.java` → tạo `HelloWorld.class`\nRun: `java HelloWorld` (KHÔNG ghi `.class`!)' },
  { id: 'f1-4', chapter: 1, tag: 'Primitive', front: 'Bit sizes and defaults of all 8 Java primitive types?', back: 'boolean(1b, false) | byte(8b, 0) | short(16b, 0) | int(32b, 0) | long(64b, 0) | float(32b, 0.0) | double(64b, 0.0) | char(16b, \\u0000)' },
  { id: 'f1-5', chapter: 1, tag: 'Trap', front: 'What are the results of `5 / 2`, `5 % 3`, and `5.0 / 2`?', back: '5 / 2 = 2 (chia nguyên) | 5 % 3 = 2 (dư) | 5.0 / 2 = 2.5 (chia thực).' },

  // Ch 2
  { id: 'f2-1', chapter: 2, tag: 'Trap', front: 'Why does `float a = 1.65;` fail to compile?', back: 'Hằng số thực mặc định là `double` (64-bit). Phải thêm hậu tố `f`: `float a = 1.65f;`.' },
  { id: 'f2-2', chapter: 2, tag: 'String', front: 'What does `"Programming".substring(1, 4)` return?', back: '"rog" — lấy từ index 1 đến 4 - 1 = 3 (độ dài = 4 - 1 = 3).' },
  { id: 'f2-3', chapter: 2, tag: 'Trap', front: 'How to compare a user-input String against `"abc123"`?', back: 'Dùng `password.equals("abc123")` (KHÔNG dùng `==` với chuỗi đọc từ Scanner!).' },
  { id: 'f2-4', chapter: 2, tag: 'Scanner', front: 'Difference between `sc.next()` and `sc.nextLine()`?', back: '• `sc.next()`: đọc 1 TỪ (dừng ở khoảng trắng).\n• `sc.nextLine()`: đọc CẢ DÒNG.' },
  { id: 'f2-5', chapter: 2, tag: 'Logic', front: 'One-line boolean condition for a Leap Year?', back: '`(y % 400 == 0) || (y % 4 == 0 && y % 100 != 0)` (1600, 2012 nhuận; 1700, 1900 không nhuận).' },

  // Ch 3
  { id: 'f3-1', chapter: 3, tag: 'Casting', front: 'How to parse Strings `"15"` and `"3.5"` into `int` and `double`?', back: '`Integer.parseInt("15")` và `Double.parseDouble("3.5")` (không dùng `(int) s`!).' },
  { id: 'f3-2', chapter: 3, tag: 'Trap', front: 'Value of expression `a++` vs `++a`?', back: '• `a++`: trả giá trị CŨ rồi mới tăng.\n• `++a`: tăng trước rồi trả giá trị MỚI.' },
  { id: 'f3-3', chapter: 3, tag: 'Convention', front: 'Java Naming Conventions for Class, Method, Variable, Constant?', back: 'Class: UpperCamelCase | Method & Var: lowerCamelCase | Constant: UPPER_SNAKE_CASE (`final`).' },
  { id: 'f3-4', chapter: 3, tag: 'String', front: 'What does `indexOf()` return if not found, and `compareTo()` if equal?', back: '• `indexOf()`: trả `-1` (phân biệt hoa/thường).\n• `compareTo()`: trả `0` nếu giống hệt.' },
  { id: 'f3-5', chapter: 3, tag: 'Trap', front: 'After `for (t = 0; t < 16; t += 3)`, what is the final value of `t`?', back: '`t = 18`! (Chạy thân ở 15, tăng lên 18 → 18 < 16 sai mới dừng).' },

  // Ch 4
  { id: 'f4-1', chapter: 4, tag: 'Trap', front: 'How to get length/size of an Array vs String vs ArrayList?', back: '• Array: `arr.length`\n• String: `str.length()`\n• ArrayList/Set/Map: `col.size()`' },
  { id: 'f4-2', chapter: 4, tag: 'Array', front: 'Default element values of `new int[5]` and `new String[3]`?', back: '`new int[5]` → toàn bộ `0`; `new String[3]` → toàn bộ `null`.' },
  { id: 'f4-3', chapter: 4, tag: 'Loop', front: 'Difference between `break` and `continue` in nested loops?', back: '• `break`: thoát vòng lặp TRỰC TIẾP chứa nó (vòng trong cùng).\n• `continue`: bỏ qua phần dưới lượt hiện tại, sang lượt tiếp.' },
  { id: 'f4-4', chapter: 4, tag: 'Trap', front: 'What happens with `while (n < 10); { n++; }`?', back: 'LẶP VÔ HẠN! Dấu `;` tạo thân vòng lặp rỗng khiến `n` không bao giờ tăng.' },
  { id: 'f4-5', chapter: 4, tag: 'Algorithm', front: 'Newton\'s approximation update formula for `sqrt(N)`?', back: '`prev_s = s; s = (s + n / s) / 2;` lặp `do...while (prev_s != s);`.' },

  // Ch 5
  { id: 'f5-1', chapter: 5, tag: 'Trap', front: 'What happens in a `switch` statement when `break` is omitted?', back: 'Fall-through: case khớp đầu tiên bật công tắc, chạy xuyên hết các case bên dưới + default tới khi gặp `break`.' },
  { id: 'f5-2', chapter: 5, tag: 'Method', front: 'How to call a static method vs a non-static method?', back: '• Static: `ClassName.method()` (`Math.sqrt`).\n• Non-static: `instance.method()` (`sc.nextInt`).\n• `main` chỉ gọi trực tiếp được hàm `static`.' },
  { id: 'f5-3', chapter: 5, tag: 'ASCII', front: 'ASCII ranges for `A–Z`, `a–z`, and uppercase-to-lowercase offset?', back: 'A..Z = 65..90 | a..z = 97..122 | cách nhau 32 → `(char)(c + 32)` đổi hoa sang thường.' },
  { id: 'f5-4', chapter: 5, tag: 'Method', front: 'Can a `void` method contain a `return` statement?', back: 'Được dùng `return;` rỗng (không giá trị) để thoát sớm. Lệnh sau `return` gây lỗi unreachable.' },
  { id: 'f5-5', chapter: 5, tag: 'Slide', front: 'Which characters are vowels in Lecture 5 `isVowel(char c)`?', back: '6 ký tự: `a, e, i, o, u, y`.' },

  // Ch 6
  { id: 'f6-1', chapter: 6, tag: 'OOP', front: '3 essential rules of a Java Constructor?', back: '1. Trùng tên Class.\n2. KHÔNG có kiểu trả về (kể cả `void`!).\n3. Tự chạy khi gọi `new`.' },
  { id: 'f6-2', chapter: 6, tag: 'Trap', front: 'Primitive vs Reference behavior for `=` and `==`?', back: '• Primitive: copy giá trị độc lập / so giá trị.\n• Reference: copy địa chỉ (trỏ chung 1 object) / so địa chỉ.' },
  { id: 'f6-3', chapter: 6, tag: 'OOP', front: 'What does `static` mean on a class field (e.g., `static int babiesMade`)?', back: 'Thuộc về cả Class, dùng chung cho mọi instance (không tạo bản sao riêng theo từng đối tượng).' },
  { id: 'f6-4', chapter: 6, tag: 'OOP', front: 'What does `this` refer to?', back: 'Đối tượng hiện tại (current instance): `this.balance = balance;`, `this.withdraw(10);`.' },
  { id: 'f6-5', chapter: 6, tag: 'OOP', front: 'When is direct access `obj.field` allowed from another class?', back: 'Chỉ khi field là `public` hoặc `default` (cùng package), KHÔNG được với `private`.' },

  // Ch 7
  { id: 'f7-1', chapter: 7, tag: 'Trap', front: 'Why MUST you call `sc.nextLine()` inside `catch (InputMismatchException e)`?', back: 'Để xả token sai khỏi bộ đệm nhập; quên là vòng lặp `while` chạy vô hạn!' },
  { id: 'f7-2', chapter: 7, tag: 'Trap', front: 'Can two overloaded methods differ ONLY by their return type?', back: 'KHÔNG! Lỗi biên dịch. Signature chỉ gồm Tên + Kiểu tham số.' },
  { id: 'f7-3', chapter: 7, tag: 'Overloading', front: 'Given ONLY `abs(long)` and `abs(float)`: what happens for `abs(10)` vs `abs(3.14)`?', back: '`abs(10)` (int) tự mở rộng gọi `abs(long)`; `abs(3.14)` (double) LỖI biên dịch!' },
  { id: 'f7-4', chapter: 7, tag: 'Scope', front: 'Name the 3 variable scopes in Java.', back: '1. Class (global) | 2. Method (local) | 3. Block (`{ }` của if/for/while/switch/try-catch).' },
  { id: 'f7-5', chapter: 7, tag: 'StringBuilder', front: 'Key mutating methods of `StringBuilder`?', back: '`append()`, `insert()`, `reverse()`, `delete(start, end)`, `deleteCharAt()`, `toString()`.' },

  // Ch 8
  { id: 'f8-1', chapter: 8, tag: 'Wrapper', front: 'Why do Collections require Wrapper classes, and what are the 2 non-obvious Wrapper names?', back: 'Collection cấm primitive. Nhớ 2 tên viết đầy đủ: `int → Integer`, `char → Character` (6 kiểu kia chỉ viết hoa chữ đầu).' },
  { id: 'f8-2', chapter: 8, tag: 'Collection', front: 'Contrast `HashSet` vs `TreeSet`, and `ArrayList` vs `LinkedList`.', back: '• HashSet: duy nhất, không thứ tự | TreeSet: duy nhất, tự sắp tăng dần.\n• ArrayList: mảng động | LinkedList: node, `addFirst`/chèn xóa giữa nhanh.' },
  { id: 'f8-3', chapter: 8, tag: 'Stack/Queue', front: 'Order & 3 main methods of `Stack` and `Queue`?', back: '• Stack (LIFO): `push()`, `pop()`, `peek()`.\n• Queue (FIFO - LinkedList): `add()`, `remove()`, `peek()`.' },
  { id: 'f8-4', chapter: 8, tag: 'Trap', front: 'Difference between `new ArrayList<>(Arrays.asList(arr))` and `Arrays.asList(arr)`?', back: '`new ArrayList<>(...)` độc lập; `Arrays.asList(arr)` là VIEW gắn mảng gốc (sửa 1 đổi cả 2!).' },
  { id: 'f8-5', chapter: 8, tag: 'Enum', front: 'How to get all constants of `enum Weekday` and omit the `Weekday.` prefix?', back: '• Mảng hằng: `Weekday.values()`\n• Bỏ tiền tố: `import static Weekday.*;`' },

  // Ch 9
  { id: 'f9-1', chapter: 9, tag: 'Theory', front: '3 criteria of a Good Algorithm (Lecture 9)?', back: '1. Unambiguous (rõ ràng)\n2. Executable (thực thi được)\n3. Terminating (dừng được)' },
  { id: 'f9-2', chapter: 9, tag: 'Pseudocode', front: '3 advantages of Pseudo-code and its key difference from source code?', back: 'Ưu: cross-language, human-friendly, viết nhanh hơn code/flowchart. Khác: KHÔNG compile/execute được.' },
  { id: 'f9-3', chapter: 9, tag: 'Sorting', front: 'Selection Sort core idea, pros, and cons?', back: 'Mỗi lượt tìm `min_pos` rồi swap với `list[i]`. Ưu: dễ hiểu, ít RAM. Nhược: rất chậm, hợp mảng nhỏ.' },
  { id: 'f9-4', chapter: 9, tag: 'Trap', front: 'Mandatory condition & step count of Binary Search?', back: 'BẮT BUỘC mảng ĐÃ SẮP XẾP! Mỗi bước chia đôi → tốn ~`log2(N)` bước.' },
  { id: 'f9-5', chapter: 9, tag: 'Performance', front: '2 causes of delay (lag) and what consumes RAM (Lecture 9)?', back: 'Lag: I/O time & CPU time. RAM: variables, arrays, objects, method calls.' },

  // Ch 10
  { id: 'f10-1', chapter: 10, tag: 'Memory', front: 'Volatile vs Non-volatile memory?', back: '• Volatile (RAM): mất khi tắt process.\n• Non-volatile (HDD/SSD/USB): lưu lâu dài thành file.' },
  { id: 'f10-2', chapter: 10, tag: 'Trap', front: 'What can `java.io.File` do and what can it NOT do?', back: 'Làm được: tạo/xóa/renameTo/isFile/isDirectory/exists/length. KHÔNG đọc/ghi được nội dung file!' },
  { id: 'f10-3', chapter: 10, tag: 'Trap', front: 'What happens on `new PrintWriter("data.txt")` if file exists, and if you forget `close()`?', back: '• Nội dung cũ bị XÓA SẠCH.\n• Quên `close()`/`flush()` thì dữ liệu kẹt trong buffer, file bị rỗng!' },
  { id: 'f10-4', chapter: 10, tag: 'Scanner', front: 'Why add `sc.nextLine()` after `sc.nextInt()` when reading a file?', back: 'Xóa ký tự xuống dòng `\\n` còn sót trong buffer sau số nguyên.' },
  { id: 'f10-5', chapter: 10, tag: 'File', front: 'Exception difference between `createNewFile()` and `mkdir()`?', back: '`createNewFile()` bắt buộc catch `IOException`; `mkdir()` trả `boolean` và không bắt buộc catch.' },

  // Ch 11
  { id: 'f11-1', chapter: 11, tag: 'Format', front: 'Meanings of `%05d`, `%-5d`, `%10.2f`, `%9.2s`, `%S`, `%x`, `%%`, `%n`?', back: '`%05d` đệm 0 | `%-5d` căn trái | `%10.2f` 2 số lẻ | `%9.2s` CẮT 2 ký tự | `%S` IN HOA | `%x` hex | `%%` dấu % | `%n` xuống dòng OS.' },
  { id: 'f11-2', chapter: 11, tag: 'Format', front: 'Output of `String.format("%2$s %1$s", "FIT", "HANU")`?', back: '`"HANU FIT"` (2$ lấy đối số 2, 1$ lấy đối số 1).' },
  { id: 'f11-3', chapter: 11, tag: 'Buffered', front: 'EOF return value of `BufferedReader.readLine()` and its advantage over `Scanner`?', back: 'Trả về `null` khi hết file; hiệu năng đọc file lớn nhanh hơn `Scanner`.' },
  { id: 'f11-4', chapter: 11, tag: 'Trap', front: 'How to open a text file in APPEND mode (do not erase old text)?', back: '`new FileWriter("data.txt", true)` (rồi bọc `PrintWriter` hoặc `BufferedWriter`).' },
  { id: 'f11-5', chapter: 11, tag: 'Serialization', front: 'Streams for object serialization/deserialization & mandatory step on `readObject()`?', back: '`ObjectOutputStream` / `ObjectInputStream`. Khi `readObject()` BẮT BUỘC ép kiểu `(Type)`!' },

  // Ch 12
  { id: 'f12-1', chapter: 12, tag: 'Graphics', front: 'Pixel, Image, 2D vs 3D animation, and RGB `(1.0, 0.5, 0)`?', back: 'Image = ma trận 2D pixel; 2D anim = đổi ảnh nhanh; 3D anim = ảnh 2D + bóng/sáng/phối cảnh; `(1.0, 0.5, 0)` = cam (orange).' },
  { id: 'f12-2', chapter: 12, tag: 'Swing', front: '5 standard steps to display a `JFrame` with a custom `JPanel`?', back: '1. `f.add(p, BorderLayout.CENTER)`\n2. `f.setSize(...)` hoặc `f.pack()`\n3. `f.setLocationRelativeTo(null)`\n4. `f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE)`\n5. `f.setVisible(true)`' },
  { id: 'f12-3', chapter: 12, tag: 'Trap', front: 'Parameter difference between `drawLine` vs `drawRect`/`fillOval`?', back: '`drawLine(x1, y1, x2, y2)` (2 điểm) ≠ `drawRect`/`fillOval(x, y, width, height)` (góc trên-trái + rộng + cao)!' },
  { id: 'f12-4', chapter: 12, tag: 'Swing', front: 'Do we call `paintComponent(g)` manually from `main`?', back: 'KHÔNG! Java tự gọi khi hiện panel hoặc khi ta gọi `repaint()`.' },
  { id: 'f12-5', chapter: 12, tag: 'Animation', front: 'APIs for loading an image, cropping a sprite, clearing panel, and animation?', back: '`ImageIO.read` → `BufferedImage` → `getSubimage(x,y,w,h)` → `clearRect(0,0,getWidth(),getHeight())` → `repaint()` + `Thread.sleep(ms)`.' }
];
