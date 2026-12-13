import { Flashcard } from '../types';

export const FLASHCARDS: Flashcard[] = [
  // Ch 1
  { id: 'f1-1', chapter: 1, tag: 'Lý thuyết', front: '3 thành phần của một Thuật toán (Algorithm) theo Lecture 1?', back: '1. Tập các bước đơn giản (set of simple steps)\n2. Luồng điều khiển (flow of control)\n3. Điều kiện dừng (means of determining when to stop)' },
  { id: 'f1-2', chapter: 1, tag: 'Lý thuyết', front: 'Phân biệt Syntax error, Semantic error và Logic error?', back: '• Syntax: sai cú pháp → KHÔNG biên dịch được.\n• Semantic: đúng cú pháp nhưng vô nghĩa → biên dịch được, lỗi lúc chạy (runtime).\n• Logic: không theo thuật toán → chạy hết nhưng ra kết quả sai.' },
  { id: 'f1-3', chapter: 1, tag: 'Biên dịch', front: 'Lệnh biên dịch và lệnh chạy HelloWorld.java trên CMD?', back: 'Biên dịch: javac HelloWorld.java (sinh HelloWorld.class)\nChạy: java HelloWorld (KHÔNG ghi .class)' },
  { id: 'f1-4', chapter: 1, tag: 'Primitive', front: 'Kích thước bit và giá trị mặc định của 8 kiểu Primitive?', back: 'boolean (1b, false) | byte (8b, 0) | short (16b, 0) | int (32b, 0) | long (64b, 0) | float (32b, 0.0) | double (64b, 0.0) | char (16b, \\u0000)' },
  { id: 'f1-5', chapter: 1, tag: 'Bẫy', front: 'Kết quả của `5 / 2`, `5 % 3` và `5.0 / 2`?', back: '5 / 2 = 2 (chia nguyên)\n5 % 3 = 2 (chia lấy dư)\n5.0 / 2 = 2.5 (chia thực)' },

  // Ch 2
  { id: 'f2-1', chapter: 2, tag: 'Bẫy', front: 'Tại sao `float a = 1.65;` bị lỗi biên dịch?', back: 'Hằng số thực mặc định có kiểu double (64-bit), không tự gán vào float (32-bit). Phải viết: float a = 1.65f;' },
  { id: 'f2-2', chapter: 2, tag: 'String', front: 'Kết quả của `"Programming".substring(1, 4)`?', back: '"rog" — lấy từ chỉ số 1 đến 4 - 1 = 3 (KHÔNG bao gồm endIndex).' },
  { id: 'f2-3', chapter: 2, tag: 'Bẫy', front: 'So sánh nội dung 2 chuỗi trong Java dùng gì? Có dùng `==` không?', back: 'Dùng s1.equals(s2) (hoặc equalsIgnoreCase). KHÔNG dùng == vì == chỉ so sánh địa chỉ tham chiếu!' },
  { id: 'f2-4', chapter: 2, tag: 'Scanner', front: 'Khác biệt giữa `sc.next()` và `sc.nextLine()`?', back: '• sc.next(): đọc 1 TỪ (dừng tại khoảng trắng).\n• sc.nextLine(): đọc CẢ DÒNG tới ký tự xuống dòng.' },
  { id: 'f2-5', chapter: 2, tag: 'Logic', front: 'Điều kiện năm nhuận (Tutorial 2 Activity 4)?', back: '(y % 400 == 0) || (y % 4 == 0 && y % 100 != 0)\nVí dụ: 1600, 2000, 2012 là năm nhuận; 1700, 1900, 2018 KHÔNG phải.' },

  // Ch 3
  { id: 'f3-1', chapter: 3, tag: 'Ép kiểu', front: 'Cách đổi String `"15"` và `"3.5"` sang int / double?', back: 'int n = Integer.parseInt("15");\ndouble d = Double.parseDouble("3.5");\n(Tương tự: Float.parseFloat, Long.parseLong)' },
  { id: 'f3-2', chapter: 3, tag: 'Bẫy', front: 'Phân biệt giá trị biểu thức `a++` và `++a`?', back: '• a++ (postfix): trả về giá trị CŨ của a rồi mới tăng a lên 1.\n• ++a (prefix): tăng a lên 1 trước rồi trả về giá trị MỚI (a + 1).' },
  { id: 'f3-3', chapter: 3, tag: 'Quy ước', front: 'Java Naming Convention cho Class, Method, Variable, Constant?', back: '• Class: UpperCamelCase (StudentManager)\n• Method & Variable: lowerCamelCase (getMyAge, totalPrice)\n• Constant (final): UPPER_SNAKE_CASE (ROWS_PER_PAGE, PI)' },
  { id: 'f3-4', chapter: 3, tag: 'String', front: 'Giá trị trả về của `indexOf()` khi không tìm thấy & `compareTo()` khi 2 chuỗi bằng nhau?', back: '• indexOf(): trả về -1 nếu không tìm thấy (phân biệt hoa/thường).\n• compareTo(): trả về 0 nếu 2 chuỗi giống hệt nhau.' },
  { id: 'f3-5', chapter: 3, tag: 'Bẫy', front: 'Sau vòng lặp `for (t = 0; t < 16; t += 3)`, giá trị cuối cùng của `t` là bao nhiêu?', back: 't = 18! (Chạy thân ở t = 15, sau đó update thành 18 rồi kiểm tra 18 < 16 là false mới dừng).' },

  // Ch 4
  { id: 'f4-1', chapter: 4, tag: 'Bẫy', front: 'Phân biệt cách lấy kích thước của Mảng, String và ArrayList?', back: '• Mảng: arr.length (thuộc tính, KHÔNG có ngoặc)\n• String: str.length() (phương thức)\n• ArrayList/Collection: list.size() (phương thức)' },
  { id: 'f4-2', chapter: 4, tag: 'Mảng', front: 'Giá trị mặc định của phần tử trong `new int[5]` và `new String[3]`?', back: '• new int[5]: toàn bộ bằng 0.\n• new String[3]: toàn bộ bằng null.' },
  { id: 'f4-3', chapter: 4, tag: 'Vòng lặp', front: 'Khác biệt giữa `break` và `continue`? `break` tác động lên vòng lặp nào?', back: '• break: thoát hẳn khỏi vòng lặp TRỰC TIẾP chứa nó (vòng trong cùng).\n• continue: bỏ qua phần còn lại của lần lặp hiện tại và sang lần lặp kế tiếp.' },
  { id: 'f4-4', chapter: 4, tag: 'Bẫy', front: 'Lỗi xảy ra khi viết `while (n < 10); { n++; }`?', back: 'Dấu ; tạo thân vòng lặp rỗng → n không bao giờ tăng → vòng lặp VÔ HẠN!' },
  { id: 'f4-5', chapter: 4, tag: 'Thuật toán', front: 'Công thức cập nhật xấp xỉ căn bậc hai Newton của số N?', back: 'Khởi tạo s = 1; lặp do-while:\nprev_s = s;\ns = (s + n / s) / 2;\nwhile (prev_s != s);' },

  // Ch 5
  { id: 'f5-1', chapter: 5, tag: 'Bẫy', front: 'Cơ chế fall-through trong câu lệnh `switch` khi thiếu `break`?', back: 'Case đầu tiên khớp sẽ "bật công tắc"; mọi câu lệnh ở các case bên dưới và default đều chạy liên tiếp cho tới khi gặp break hoặc hết switch.' },
  { id: 'f5-2', chapter: 5, tag: 'Method', front: 'Phân biệt cách gọi Static method và Non-static method?', back: '• Static: gọi qua TênLớp (Math.sqrt(), Integer.parseInt()).\n• Non-static: gọi qua đối tượng/instance (sc.nextInt(), s.charAt()).\n• Hàm main (static) chỉ gọi trực tiếp được các hàm static cùng lớp.' },
  { id: 'f5-3', chapter: 5, tag: 'ASCII', front: 'Mã ASCII của A..Z, a..z và khoảng cách hoa/thường?', back: '• \'A\' = 65 .. \'Z\' = 90\n• \'a\' = 97 .. \'z\' = 122\n• Khoảng cách = 32 → chữ thường = (char)(c + 32)' },
  { id: 'f5-4', chapter: 5, tag: 'Method', front: 'Phương thức `void` có được chứa lệnh `return` không?', back: 'KHÔNG được return giá trị, nhưng ĐƯỢC viết `return;` rỗng để thoát sớm. Lệnh sau return gây lỗi unreachable statement.' },
  { id: 'f5-5', chapter: 5, tag: 'Slide', front: 'Theo Lecture 5 Slide 38, `isVowel(char c)` gồm các ký tự nào?', back: '6 ký tự: a, e, i, o, u và y.' },

  // Ch 6
  { id: 'f6-1', chapter: 6, tag: 'OOP', front: '3 quy tắc quan trọng của Constructor?', back: '1. Tên trùng chính xác tên Class.\n2. KHÔNG có kiểu trả về (kể cả void!).\n3. Tự động chạy khi tạo đối tượng bằng new; có thể nạp chồng nhiều constructor.' },
  { id: 'f6-2', chapter: 6, tag: 'Bẫy', front: 'Khác biệt giữa Primitive và Reference khi dùng `=` và `==`?', back: '• Primitive: lưu giá trị thật; = copy giá trị độc lập; == so sánh giá trị.\n• Reference: lưu địa chỉ; = copy địa chỉ (cùng trỏ 1 object); == so sánh địa chỉ.' },
  { id: 'f6-3', chapter: 6, tag: 'OOP', front: 'Ý nghĩa của từ khóa `static` trên field/method trong một Class?', back: 'Thuộc về cả Class (dùng chung cho mọi instance, không riêng từng đối tượng), ví dụ `static int babiesMade = 0;` đếm tổng số đối tượng đã tạo.' },
  { id: 'f6-4', chapter: 6, tag: 'OOP', front: 'Từ khóa `this` đại diện cho gì?', back: 'Đối tượng hiện tại (current instance). Dùng phân biệt thuộc tính với tham số (`this.balance = balance;`) hoặc gọi method cùng instance (`this.withdraw(10);`).' },
  { id: 'f6-5', chapter: 6, tag: 'OOP', front: 'Khi nào được phép truy cập trực tiếp `obj.field`?', back: 'Chỉ khi field có quyền truy cập `public` hoặc `default` (cùng package). KHÔNG được với `private` hoặc `protected`.' },

  // Ch 7
  { id: 'f7-1', chapter: 7, tag: 'Bẫy', front: 'Tại sao phải gọi `sc.nextLine()` trong khối `catch (InputMismatchException e)`?', back: 'Vì token sai (vd chữ "abc") vẫn kẹt trong bộ đệm nhập; không gọi sc.nextLine() để xả đi sẽ làm vòng while lặp vô hạn!' },
  { id: 'f7-2', chapter: 7, tag: 'Bẫy', front: 'Hai hàm cùng tên, cùng danh sách tham số nhưng KHÁC kiểu trả về có phải Method Overloading hợp lệ không?', back: 'KHÔNG! Lỗi biên dịch. Chữ ký (method signature) chỉ gồm Tên + Kiểu các tham số, không gồm kiểu trả về.' },
  { id: 'f7-3', chapter: 7, tag: 'Overloading', front: 'Có `abs(long)` và `abs(float)`: gọi `abs(int)` và `abs(double)` thì sao?', back: '• abs(int) → hợp lệ, tự động mở rộng gọi abs(long).\n• abs(double) → LỖI biên dịch vì double không tự ép về long hay float.' },
  { id: 'f7-4', chapter: 7, tag: 'Scope', front: '3 cấp độ Variable Scope trong Java?', back: '1. Class (global) scope: khai báo ngoài method.\n2. Method (local) scope: khai báo trong method.\n3. Block scope: khai báo trong { } (if, for, while, switch, try-catch).' },
  { id: 'f7-5', chapter: 7, tag: 'StringBuilder', front: 'Các phương thức biến đổi chính của `StringBuilder`?', back: 'append(s), insert(offset, s), reverse(), delete(start, end), deleteCharAt(index), toString(). (Hiệu năng cao hơn nối String trong vòng lặp).' },

  // Ch 8
  { id: 'f8-1', chapter: 8, tag: 'Wrapper', front: '8 Wrapper classes tương ứng 8 kiểu primitive (dùng cho Collection)?', back: 'byte→Byte, short→Short, int→Integer, long→Long, float→Float, double→Double, boolean→Boolean, char→Character. (Auto-boxing/unboxing tự động).' },
  { id: 'f8-2', chapter: 8, tag: 'Collection', front: 'Phân biệt `HashSet` vs `TreeSet`, và `ArrayList` vs `LinkedList`?', back: '• HashSet: duy nhất, không thứ tự | TreeSet: duy nhất, tự sắp tăng dần.\n• ArrayList: mảng động | LinkedList: node liên kết, chèn/xóa đầu (addFirst) & giữa nhanh không cần shift.' },
  { id: 'f8-3', chapter: 8, tag: 'Stack/Queue', front: 'Nguyên lý & 3 hàm chính của `Stack` và `Queue`?', back: '• Stack (LIFO): push(), pop() (lấy & xóa), peek() (xem không xóa).\n• Queue (FIFO - LinkedList): add(), remove() (lấy & xóa), peek() (xem không xóa).' },
  { id: 'f8-4', chapter: 8, tag: 'Bẫy', front: 'Khác biệt giữa `new ArrayList<>(Arrays.asList(arr))` và `Arrays.asList(arr)`?', back: '• new ArrayList<>(...) tạo bản sao ĐỘC LẬP.\n• Arrays.asList(arr) là một VIEW gắn vào arr: gọi set() trên list sẽ thay đổi luôn mảng arr gốc!' },
  { id: 'f8-5', chapter: 8, tag: 'Enum', front: 'Cách lấy mảng tất cả hằng của `enum Weekday` và cách dùng `MON` không cần `Weekday.`?', back: '• Lấy tất cả: Weekday[] arr = Weekday.values();\n• Không cần tên lớp: import static Weekday.*;' },

  // Ch 9
  { id: 'f9-1', chapter: 9, tag: 'Lý thuyết', front: '3 tiêu chuẩn của một thuật toán tốt (Good algorithm)?', back: '1. Unambiguous (rõ ràng, không mơ hồ)\n2. Executable (thực thi được trong thực tế)\n3. Terminating (sẽ dừng lại)' },
  { id: 'f9-2', chapter: 9, tag: 'Pseudocode', front: '3 ưu điểm của Pseudocode và điểm khác biệt với Source code?', back: 'Ưu điểm: độc lập ngôn ngữ (cross-language), thân thiện con người, viết nhanh hơn code/flowchart.\nKhác biệt: KHÔNG biên dịch và KHÔNG chạy được.' },
  { id: 'f9-3', chapter: 9, tag: 'Sorting', front: 'Ý tưởng & ưu nhược điểm của Selection Sort?', back: 'Mỗi lượt tìm vị trí phần tử nhỏ nhất (min_pos) trong phần chưa sắp rồi hoán đổi với list[i].\nƯu: dễ hiểu, ít tốn RAM. Nhược: rất chậm, chỉ hợp danh sách nhỏ.' },
  { id: 'f9-4', chapter: 9, tag: 'Bẫy', front: 'Điều kiện tiên quyết & số bước của Binary Search?', back: '• BẮT BUỘC danh sách ĐÃ ĐƯỢC SẮP XẾP!\n• Mỗi bước giảm một nửa phạm vi → chỉ mất khoảng log2(N) bước (rất nhanh).' },
  { id: 'f9-5', chapter: 9, tag: 'Hiệu năng', front: 'Hai nguyên nhân gây chậm (lag) và các yếu tố tốn RAM (Lecture 9)?', back: '• Chậm: I/O time (đĩa, RAM, màn hình, bàn phím, mạng) & CPU time (tính toán, gán).\n• Tốn RAM: biến, mảng, đối tượng, lời gọi method.' },

  // Ch 10
  { id: 'f10-1', chapter: 10, tag: 'Lý thuyết', front: 'Phân biệt bộ nhớ Volatile và Non-volatile?', back: '• Volatile (RAM): lưu biến của process đang chạy, mất khi tắt chương trình.\n• Non-volatile (HDD, SSD, USB...): lưu dữ liệu lâu dài dưới dạng file.' },
  { id: 'f10-2', chapter: 10, tag: 'Bẫy', front: '`java.io.File` làm được gì và KHÔNG làm được gì?', back: '• Làm được: tạo/xóa/đổi tên/di chuyển (renameTo), kiểm tra exists/isFile/isDirectory, lấy path/length.\n• KHÔNG làm được: đọc hoặc ghi nội dung file!' },
  { id: 'f10-3', chapter: 10, tag: 'Bẫy', front: 'Chuyện gì xảy ra khi gọi `new PrintWriter("data.txt")` trên file đã có dữ liệu, và khi quên `close()`?', back: '• Nội dung cũ bị XÓA SẠCH ngay.\n• Quên close()/flush() thì dữ liệu kẹt trong buffer, KHÔNG được ghi xuống file!' },
  { id: 'f10-4', chapter: 10, tag: 'Scanner', front: 'Tại sao cần `sc.nextLine()` ngay sau `sc.nextInt()` khi đọc file có cả số và chuỗi?', back: 'Vì nextInt() để lại ký tự xuống dòng \\n trong buffer; lệnh sc.nextLine() đệm dùng để ăn ký tự \\n thừa đó.' },
  { id: 'f10-5', chapter: 10, tag: 'File', front: 'Phân biệt xử lý ngoại lệ giữa `f.createNewFile()` và `f.mkdir()`?', back: '• createNewFile(): ném checked IOException (BẮT BUỘC try-catch hoặc throws).\n• mkdir(): trả boolean (false nếu lỗi), ném SecurityException KHÔNG bắt buộc catch.' },

  // Ch 11
  { id: 'f11-1', chapter: 11, tag: 'Format', front: 'Ý nghĩa của `%05d`, `%-5d`, `%10.2f`, `%9.2s`, `%S`, `%x`, `%%`, `%n`?', back: '%05d đệm 0 rộng 5 | %-5d căn trái | %10.2f rộng 10, 2 lẻ | %9.2s rộng 9 CẮT 2 ký tự | %S IN HOA | %x hex | %% dấu % | %n xuống dòng OS.' },
  { id: 'f11-2', chapter: 11, tag: 'Format', front: 'Kết quả của `String.format("%2$s %1$s", "FIT", "HANU")`?', back: '"HANU FIT" — chỉ số 2$ chọn đối số 2, 1$ chọn đối số 1.' },
  { id: 'f11-3', chapter: 11, tag: 'Buffered I/O', front: 'Điểm nhận biết cuối file của `BufferedReader.readLine()` và ưu điểm so với `Scanner`?', back: 'readLine() trả về `null` khi chạm cuối file (EOF). BufferedReader hiệu năng cao hơn Scanner khi đọc file lớn.' },
  { id: 'f11-4', chapter: 11, tag: 'Bẫy', front: 'Cách mở file để GHI NỐI TIẾP (append) không xóa nội dung cũ?', back: 'FileWriter fw = new FileWriter("data.txt", true);\n(Có thể bọc thêm PrintWriter(fw) hoặc BufferedWriter(fw)).' },
  { id: 'f11-5', chapter: 11, tag: 'Serialization', front: 'Lớp nào dùng để ghi/đọc đối tượng nhị phân, và bắt buộc làm gì khi gọi `readObject()`?', back: '• Ghi: FileOutputStream + ObjectOutputStream (writeObject)\n• Đọc: FileInputStream + ObjectInputStream (readObject)\n• BẮT BUỘC ép kiểu tường minh giá trị Object trả về!' },

  // Ch 12
  { id: 'f12-1', chapter: 12, tag: 'Graphics', front: 'Định nghĩa Pixel, Image, 2D animation, 3D animation & RGB `(1.0, 0.5, 0)`?', back: '• Pixel: điểm nhỏ trên màn hình | Image: ma trận 2D pixel.\n• 2D anim: chuyển đổi ảnh liên tục | 3D anim: ảnh 2D dùng bóng/ánh sáng/phối cảnh.\n• RGB (1.0, 0.5, 0) = màu cam (orange).' },
  { id: 'f12-2', chapter: 12, tag: 'Swing', front: '5 bước cấu hình cơ bản cho `JFrame f` chứa custom `JPanel p`?', back: '1. f.add(p, BorderLayout.CENTER);\n2. f.setSize(480, 360); (hoặc f.pack() kèm p.setPreferredSize(...))\n3. f.setLocationRelativeTo(null);\n4. f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\n5. f.setVisible(true);' },
  { id: 'f12-3', chapter: 12, tag: 'Bẫy', front: 'Khác biệt về tham số giữa `drawLine` và `drawRect`/`fillOval`?', back: '• drawLine(x1, y1, x2, y2): tọa độ 2 đầu mút.\n• drawRect / fillRect / drawOval / fillOval(x, y, width, height): góc trên-trái + CHIỀU RỘNG + CHIỀU CAO!' },
  { id: 'f12-4', chapter: 12, tag: 'Swing', front: 'Tại sao phải ghi đè `@Override public void paintComponent(Graphics g)` và có tự gọi nó không?', back: 'Lớp con extends JPanel ghi đè paintComponent để tùy biến hình vẽ. KHÔNG tự gọi — Java tự gọi khi hiện panel hoặc khi ta gọi repaint().' },
  { id: 'f12-5', chapter: 12, tag: 'Animation', front: 'Các hàm làm việc với ảnh, cắt sprite, xóa nền và tạo animation?', back: '• Nạp ảnh: ImageIO.read(file) → BufferedImage\n• Cắt sprite: getSubimage(x, y, w, h)\n• Xóa panel: g.clearRect(0, 0, getWidth(), getHeight())\n• Animation: panel.repaint() + Thread.sleep(ms)' }
];
