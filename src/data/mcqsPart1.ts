import { McqQuestion } from '../types';

export const MCQS_PART_1: McqQuestion[] = [
  // ==================== CHAPTER 1 (10 câu) ====================
  {
    id: 'c1-q1',
    chapter: 1,
    difficulty: 'basic',
    source: 'Lecture 1 – Slide 10',
    question: 'Theo bài giảng Lecture 1, một thuật toán (Algorithm) bao gồm 3 thành phần nào sau đây?',
    options: [
      'Mã nguồn, trình biên dịch và kết quả đầu ra',
      'Tập các bước đơn giản, luồng điều khiển (flow of control), và điều kiện dừng (means of determining when to stop)',
      'Biến, kiểu dữ liệu nguyên thủy và vòng lặp',
      'Đầu vào từ bàn phím, lưu trữ ổ cứng và giao diện đồ họa'
    ],
    correctIndex: 1,
    explanation: 'Lecture 1 Slide 10 định nghĩa thuật toán gồm 3 yếu tố: tập các bước đơn giản, luồng điều khiển xác định thứ tự thực hiện từng bước, và cách xác định khi nào dừng.'
  },
  {
    id: 'c1-q2',
    chapter: 1,
    difficulty: 'basic',
    source: 'Lecture 1 – Slide 11 & 15',
    question: 'Phát biểu nào ĐÚNG về ngôn ngữ Java và các phiên bản LTS được nêu trong Lecture 1?',
    options: [
      'Java xuất hiện năm 1995 do James Gosling sáng tạo; các bản LTS gồm Java 8, 11, 17, 21',
      'Java xuất hiện năm 1991 do Guido van Rossum sáng tạo; các bản LTS gồm Java 7, 9, 13',
      'Java chỉ chạy được trên hệ điều hành Windows và phải biên dịch lại cho mỗi máy',
      'Java không phải là ngôn ngữ lập trình hướng đối tượng'
    ],
    correctIndex: 0,
    explanation: 'Java ra mắt năm 1995 bởi James Gosling ("Write once, run anywhere", OOP đa nền tảng). Các phiên bản LTS khuyến nghị: Java 8, 11, 17, 21.'
  },
  {
    id: 'c1-q3',
    chapter: 1,
    difficulty: 'basic',
    source: 'Lecture 1 – Slide 21',
    question: 'Một chương trình Java biên dịch thành công KHÔNG có lỗi cú pháp, nhưng bị dừng lỗi ngay khi đang chạy (runtime). Theo Lecture 1, đây là loại lỗi nào?',
    options: [
      'Syntax error (Lỗi cú pháp)',
      'Semantic error (Lỗi ngữ nghĩa)',
      'Logic error (Sai ý định thuật toán nhưng vẫn chạy hết)',
      'Compilation error (Lỗi biên dịch)'
    ],
    correctIndex: 1,
    explanation: 'Lecture 1 Slide 21 phân biệt 3 lỗi: Syntax (không biên dịch được), Semantic (biên dịch được nhưng báo lỗi lúc chạy), và Logic/Unintended meaning (chạy xong nhưng cho kết quả sai).'
  },
  {
    id: 'c1-q4',
    chapter: 1,
    difficulty: 'basic',
    source: 'Lecture 1 – Slide 22–23',
    question: 'Sau khi chạy lệnh `javac HelloWorld.java` thành công trong CMD, file nào được tạo ra và lệnh chạy chương trình đúng là gì?',
    options: [
      'Tạo file HelloWorld.exe; chạy bằng `HelloWorld.exe`',
      'Tạo file HelloWorld.class; chạy bằng `java HelloWorld`',
      'Tạo file HelloWorld.class; chạy bằng `java HelloWorld.class`',
      'Tạo file HelloWorld.jar; chạy bằng `javac HelloWorld`'
    ],
    correctIndex: 1,
    explanation: '`javac HelloWorld.java` sinh bytecode `HelloWorld.class` cùng thư mục. Khi chạy dùng `java <ClassName>` (KHÔNG có đuôi `.class`).'
  },
  {
    id: 'c1-q5',
    chapter: 1,
    difficulty: 'medium',
    source: 'Lecture 1 – Slide 36',
    question: 'Cặp thông tin (kích thước bộ nhớ, giá trị mặc định) nào ĐÚNG cho các kiểu primitive sau?',
    options: [
      'int: 64 bits, 0 | double: 32 bits, 0.0',
      'byte: 8 bits, -128..127 | char: 16 bits, \\u0000',
      'boolean: 8 bits, true | long: 32 bits, 0',
      'float: 64 bits, 0.0 | short: 8 bits, 0'
    ],
    correctIndex: 1,
    explanation: 'byte chiếm 8 bits (-128..127, default 0), char chiếm 16 bits UTF-16 (default \\u0000). int và float là 32 bits; long và double là 64 bits; boolean là 1 bit (default false).'
  },
  {
    id: 'c1-q6',
    chapter: 1,
    difficulty: 'trap',
    source: 'Lecture 1 – Slide 39',
    question: 'Tập hợp nào sau đây chứa TOÀN BỘ các định danh (Java Identifiers) HỢP LỆ?',
    options: [
      'my-age, _body, $address',
      '1000words, bin2dec, product_manager',
      '_body, bin2dec, $address, xtr3$$',
      'Hello world, _name, totalPrice'
    ],
    correctIndex: 2,
    explanation: 'Identifier chỉ chứa chữ cái, chữ số, `_` và `$`, và KHÔNG bắt đầu bằng chữ số. `my-age` (có dấu `-`), `1000words` (đầu là số), `Hello world` (có dấu cách) đều sai.'
  },
  {
    id: 'c1-q7',
    chapter: 1,
    difficulty: 'trap',
    source: 'Lecture 1 – Slide 58–62',
    question: 'Đoạn mã sau in ra kết quả gì?',
    code: `double a = 5 / 2;
double b = 5.0 / 2;
System.out.println(a + " - " + b);`,
    options: [
      '2.5 - 2.5',
      '2.0 - 2.5',
      '2 - 2.5',
      'Lỗi biên dịch vì 5 / 2 là int không gán được cho double'
    ],
    correctIndex: 1,
    explanation: '`5 / 2` thực hiện chia nguyên trước thành `2`, rồi tự động mở rộng sang `double` thành `2.0`. Còn `5.0 / 2` là chia thực cho ra `2.5`.'
  },
  {
    id: 'c1-q8',
    chapter: 1,
    difficulty: 'medium',
    source: 'Lecture 1 – Slide 41–42',
    question: 'Giá trị của biểu thức `6 * 5 + 3` và `17 % 5` lần lượt là:',
    options: ['48 và 3', '33 và 2', '33 và 3', '48 và 2'],
    correctIndex: 1,
    explanation: 'Phép nhân ưu tiên hơn phép cộng nên `6 * 5 + 3 = 30 + 3 = 33`. `17 % 5` lấy số dư của 17 chia 5 được `2`.'
  },
  {
    id: 'c1-q9',
    chapter: 1,
    difficulty: 'medium',
    source: 'Lecture 1 – Slide 64–66',
    question: 'Cho `int a = 34932;` (giây). Biểu thức nào tính đúng số PHÚT lẻ (42 phút)?',
    options: [
      'a / 60',
      'a % 60',
      '(a % 3600) / 60',
      'a / 3600 % 60'
    ],
    correctIndex: 2,
    explanation: '`a % 3600 = 2532` giây lẻ sau khi trừ 9 giờ; chia nguyên cho 60 được `42` phút. Cách tương đương là `a / 60 % 60`.'
  },
  {
    id: 'c1-q10',
    chapter: 1,
    difficulty: 'basic',
    source: 'Lecture 1 – Slide 67–68',
    question: 'Cú pháp nào dùng cho Javadoc comment trong Java?',
    options: [
      '// comment',
      '/* comment */',
      '/** comment */',
      '# comment'
    ],
    correctIndex: 2,
    explanation: 'Lecture 1 Slide 68 nêu 2 loại multi-line comment: Block comment `/* ... */` và Javadoc comment `/** ... */`.'
  },

  // ==================== CHAPTER 2 (10 câu) ====================
  {
    id: 'c2-q1',
    chapter: 2,
    difficulty: 'trap',
    source: 'Tutorial 2 – Warm-up Reading',
    question: 'Điều gì xảy ra khi biên dịch câu lệnh `float a = 1.65;` trong Java?',
    options: [
      'Chạy bình thường, a có giá trị 1.65',
      'Lỗi biên dịch (incompatible types) vì 1.65 mặc định là kiểu double',
      'a tự động bị làm tròn xuống 1.0',
      'Chỉ lỗi lúc chạy (runtime exception)'
    ],
    correctIndex: 1,
    explanation: 'Số thực mặc định trong Java mang kiểu `double` (64-bit), không thể gán trực tiếp vào `float` (32-bit). Phải viết `float a = 1.65f;`.'
  },
  {
    id: 'c2-q2',
    chapter: 2,
    difficulty: 'medium',
    source: 'Lecture 2 – Slide 2–3',
    question: 'Đoạn mã sau in ra gì?',
    code: `char x = 65;
int y = x + 1;
System.out.println(x + " " + y);`,
    options: ['65 66', 'A 66', 'A B', 'Lỗi biên dịch vì không gán được 65 cho char'],
    correctIndex: 1,
    explanation: '`char` lưu ký tự theo mã số nguyên (65 tương ứng chữ `\'A\'`). Khi cộng `x + 1` sẽ chuyển sang `int` thành `66`.'
  },
  {
    id: 'c2-q3',
    chapter: 2,
    difficulty: 'trap',
    source: 'Lecture 2 – Slide 8',
    question: 'Kết quả của `"Programming".substring(1, 4)` là chuỗi nào?',
    options: ['"Prog"', '"rogr"', '"rog"', '"Pro"'],
    correctIndex: 2,
    explanation: '`substring(beginIndex, endIndex)` lấy từ vị trí `1` (`r`) đến `4 - 1 = 3` (`g`), KHÔNG bao gồm chỉ số `4` → `"rog"`.'
  },
  {
    id: 'c2-q4',
    chapter: 2,
    difficulty: 'medium',
    source: 'Lecture 2 – Slide 5–8',
    question: 'Đoạn mã sau in ra gì?',
    code: `String s = "Programming";
System.out.println(s.replace("m", "n").substring(0, 4));`,
    options: ['"Prog"', '"Progranning"', '"Pron"', '"rog"'],
    correctIndex: 0,
    explanation: '`s.replace("m", "n")` trả về `"Progranning"`, sau đó `.substring(0, 4)` lấy các ký tự tại index 0, 1, 2, 3 là `"Prog"`.'
  },
  {
    id: 'c2-q5',
    chapter: 2,
    difficulty: 'medium',
    source: 'Lecture 2 – Slide 12–15',
    question: 'Cho `int a = 5, b = 6; boolean x = true, y = false;`. Biểu thức nào cho giá trị `true`?',
    options: [
      '!(a == 5)',
      'x && y',
      'a == 6 || b == 6',
      'a != 5 && b < 10'
    ],
    correctIndex: 2,
    explanation: '`a == 6` là `false`, `b == 6` là `true`. Phép OR (`false || true`) trả về `true`. Các biểu thức còn lại đều là `false`.'
  },
  {
    id: 'c2-q6',
    chapter: 2,
    difficulty: 'basic',
    source: 'Lecture 2 – Slide 23',
    question: 'Trong lưu đồ thuật toán (Flowchart) của khóa PR1, hình thoi (diamond) biểu diễn thành phần nào?',
    options: [
      'Luồng thực thi (Flowline)',
      'Bước xử lý (Steps)',
      'Điều kiện rẽ nhánh (Decision)',
      'Kết thúc chương trình'
    ],
    correctIndex: 2,
    explanation: 'Lecture 2 Slide 23 nêu 3 ký hiệu chính: mũi tên (Flowline), hình chữ nhật (Steps) và hình thoi (Decision).'
  },
  {
    id: 'c2-q7',
    chapter: 2,
    difficulty: 'trap',
    source: 'Lecture 2 – Slide 40–42',
    question: 'Tại sao KHÔNG nên dùng toán tử `==` để kiểm tra mật khẩu người dùng nhập từ `Scanner` bằng `if (password == "abc123")`?',
    options: [
      'Vì Java cấm hoàn toàn việc dùng == với kiểu String (gây lỗi biên dịch)',
      'Vì == chỉ so sánh địa chỉ tham chiếu của 2 đối tượng String chứ không so sánh nội dung chuỗi; phải dùng password.equals("abc123")',
      'Vì == chỉ so sánh độ dài của 2 chuỗi',
      'Vì Scanner trả về kiểu char[] thay vì String'
    ],
    correctIndex: 1,
    explanation: '`==` biên dịch được nhưng so sánh địa chỉ bộ nhớ (reference), thường cho `false` với chuỗi nhập từ bàn phím. Phải dùng `.equals()`.'
  },
  {
    id: 'c2-q8',
    chapter: 2,
    difficulty: 'basic',
    source: 'Lecture 2 – Slide 30 & 34',
    question: 'Gói (package) nào được tự động import trong mọi chương trình Java, và phương thức nào của `Scanner` chỉ đọc MỘT TỪ (dừng ở khoảng trắng)?',
    options: [
      'java.util.* và nextLine()',
      'java.lang.* và next()',
      'java.io.* và next()',
      'java.lang.* và nextLine()'
    ],
    correctIndex: 1,
    explanation: '`java.lang.*` (chứa String, System, Math...) tự động được import. `sc.next()` đọc 1 từ (token), còn `sc.nextLine()` đọc cả dòng.'
  },
  {
    id: 'c2-q9',
    chapter: 2,
    difficulty: 'medium',
    source: 'Lecture 2 – Slide 27–28',
    question: 'Với đoạn chuỗi `if - else if` tính điểm chữ (Slide 28), nếu `double s = 8.0;` thì chương trình in ra hạng nào?',
    code: `if (s < 6) System.out.println("F");
else if (s < 7) System.out.println("D");
else if (s < 8) System.out.println("C");
else if (s < 9) System.out.println("B");
else System.out.println("A");`,
    options: ['C', 'B', 'A', 'In cả B và A'],
    correctIndex: 1,
    explanation: '`8.0 < 8` là `false`, kiểm tra nhánh kế tiếp `8.0 < 9` là `true` → in `"B"` rồi thoát khỏi toàn bộ chuỗi `if-else if`.'
  },
  {
    id: 'c2-q10',
    chapter: 2,
    difficulty: 'medium',
    source: 'Tutorial 2 – Activity 4',
    question: 'Theo quy tắc năm nhuận (Tutorial 2 Activity 4), năm nào sau đây KHÔNG PHẢI là năm nhuận?',
    options: ['1600', '2000', '2012', '1700'],
    correctIndex: 3,
    explanation: '1700 chia hết cho 4 và 100 nhưng KHÔNG chia hết cho 400 nên không phải năm nhuận. 1600 và 2000 chia hết 400; 2012 chia hết 4 không chia hết 100.'
  },

  // ==================== CHAPTER 3 (10 câu) ====================
  {
    id: 'c3-q1',
    chapter: 3,
    difficulty: 'basic',
    source: 'Lecture 3 – Slide 4–5',
    question: 'Phép gán nào sau đây là ép kiểu NGẦM ĐỊNH (automatic/implicit type casting) hợp lệ, KHÔNG cần ghi `(type)`?',
    options: [
      'double d = 2.1; float f = d;',
      'long a = 15; int b = a;',
      'float f = 2.1f; double d = f;',
      'double d = 9.9; int n = d;'
    ],
    correctIndex: 2,
    explanation: 'Ép kiểu ngầm định chỉ xảy ra từ kiểu nhỏ sang kiểu lớn hơn (`int -> long`, `float -> double`). Chiều ngược lại bắt buộc ép kiểu tường minh `(type)`.'
  },
  {
    id: 'c3-q2',
    chapter: 3,
    difficulty: 'basic',
    source: 'Lecture 3 – Slide 6–8',
    question: 'Để chuyển chuỗi `String s = "20";` thành số nguyên `int`, ta dùng câu lệnh nào?',
    options: [
      'int n = (int) s;',
      'int n = Integer.parseInt(s);',
      'int n = String.toInt(s);',
      'int n = s.intValue();'
    ],
    correctIndex: 1,
    explanation: 'Lecture 3 Slide 6: dùng `Integer.parseInt(s)`, `Double.parseDouble(s)`, `Float.parseFloat(s)`, `Long.parseLong(s)`. Không thể ép `(int) s` từ String.'
  },
  {
    id: 'c3-q3',
    chapter: 3,
    difficulty: 'trap',
    source: 'Lecture 3 – Slide 12',
    question: 'Đoạn mã sau in ra giá trị nào?',
    code: `int a = 5;
int b = a++;
int c = ++a;
System.out.println(a + " " + b + " " + c);`,
    options: ['7 5 7', '7 6 7', '6 5 6', '7 5 6'],
    correctIndex: 0,
    explanation: '`b = a++` gán giá trị cũ `5` cho `b`, rồi `a` tăng lên `6`. Tiếp theo `c = ++a` tăng `a` lên `7` trước, rồi gán `7` cho `c`. Kết quả: `7 5 7`.'
  },
  {
    id: 'c3-q4',
    chapter: 3,
    difficulty: 'basic',
    source: 'Lecture 3 – Slide 10',
    question: 'Theo bảng độ ưu tiên toán tử (Java Precedence Rules) ở Lecture 3, thứ tự từ CAO NHẤT đến THẤP NHẤT là:',
    options: [
      '1: +, - (nhị ngôi) → 2: *, /, % → 3: !, ++, -- (một ngôi)',
      '1: *, /, % → 2: +, - (nhị ngôi) → 3: !, ++, -- (một ngôi)',
      '1: +, -, !, ++, -- (một ngôi) → 2: *, /, % → 3: +, - (nhị ngôi)',
      'Tất cả đều cùng độ ưu tiên, tính từ trái sang phải'
    ],
    correctIndex: 2,
    explanation: 'Lecture 3 Slide 10: Cao nhất là toán tử một ngôi (`+`, `-`, `!`, `++`, `--`), thứ hai là `*`, `/`, `%`, thứ ba là `+`, `-` nhị ngôi.'
  },
  {
    id: 'c3-q5',
    chapter: 3,
    difficulty: 'basic',
    source: 'Lecture 3 – Slide 14 & 17',
    question: 'Khai báo hằng số có tên (Named Constant) nào vừa đúng cú pháp Java vừa đúng quy ước đặt tên (Naming Convention)?',
    options: [
      'public static final double PI = 3.14159;',
      'public const double pi = 3.14159;',
      'public static final double maxHeight = 100;',
      'final var Max_Height = 100;'
    ],
    correctIndex: 0,
    explanation: 'Hằng số dùng từ khóa `final` (khai báo trong thân class dạng `public static final ...`) và đặt tên IN HOA phân cách bằng gạch dưới (`PI`, `ROWS_PER_PAGE`).'
  },
  {
    id: 'c3-q6',
    chapter: 3,
    difficulty: 'trap',
    source: 'Lecture 3 – Slide 21',
    question: 'Đoạn mã sau in ra gì?',
    code: `String s1 = "Welcome to FIT";
System.out.print(s1.indexOf("come") + " ");
System.out.print(s1.indexOf("fit") + " ");
System.out.println(s1.indexOf("Wel"));`,
    options: ['3 11 0', '4 -1 1', '3 -1 0', '3 -1 1'],
    correctIndex: 2,
    explanation: '`"come"` bắt đầu tại index 3; `"fit"` (chữ thường) không khớp `"FIT"` nên trả về `-1`; `"Wel"` bắt đầu tại index `0`.'
  },
  {
    id: 'c3-q7',
    chapter: 3,
    difficulty: 'medium',
    source: 'Lecture 3 – Slide 23',
    question: 'Cho `String s1 = "Apple"; String s3 = "Cars";`. Kết quả của `s1.compareTo(s3)` và `s3.compareTo(s1)` lần lượt là:',
    options: ['-2 và 2', '2 và -2', '-1 và 1', 'false và true'],
    correctIndex: 0,
    explanation: 'So sánh ký tự khác nhau đầu tiên: `\'A\'` (65) - `\'C\'` (67) = `-2`, còn `\'C\'` - `\'A\'` = `2`.'
  },
  {
    id: 'c3-q8',
    chapter: 3,
    difficulty: 'medium',
    source: 'Lecture 3 – Slide 19 & 24',
    question: 'Chuỗi `"C:\\\\Temp\\\\Secret.txt"` khi in ra console bằng `System.out.println` sẽ hiển thị là:',
    options: [
      'C:\\\\Temp\\\\Secret.txt',
      'C:\\Temp\\Secret.txt',
      'C:TempSecret.txt',
      'Lỗi biên dịch'
    ],
    correctIndex: 1,
    explanation: 'Ký tự escape `\\\\` biểu diễn một dấu gạch chéo ngược `\\` duy nhất.'
  },
  {
    id: 'c3-q9',
    chapter: 3,
    difficulty: 'basic',
    source: 'Lecture 3 – Slide 25–26',
    question: 'Phát biểu nào ĐÚNG khi phân biệt kiểu dữ liệu Nguyên thủy (Primitive) và Trừu tượng (Abstract) trong Java?',
    options: [
      'String là kiểu Primitive còn int là kiểu Abstract',
      'Kiểu Primitive ánh xạ trực tiếp sang biểu diễn máy; kiểu Abstract ẩn biểu diễn thực và chỉ lộ public API (thể hiện bằng class như String, Scanner)',
      'Kiểu Primitive có các phương thức gọi qua dấu chấm (.), còn kiểu Abstract thì không',
      'Cả hai đều giống hệt nhau về cách lưu trữ bộ nhớ'
    ],
    correctIndex: 1,
    explanation: 'Lecture 3 Slide 26: Primitive ánh xạ trực tiếp xuống máy; Abstract data type ẩn chi tiết cài đặt, chỉ cung cấp public API thông qua các class.'
  },
  {
    id: 'c3-q10',
    chapter: 3,
    difficulty: 'trap',
    source: 'Lecture 3 – Slide 35',
    question: 'Giá trị của biến `t` được in ra ở dòng cuối cùng là bao nhiêu?',
    code: `int t;
int x = 3;
for (t = 0; t < 16; t = t + 3) {
    x = x * 3;
}
System.out.println(t);`,
    options: ['15', '16', '18', '12'],
    correctIndex: 2,
    explanation: '`t` chạy qua các giá trị 0, 3, 6, 9, 12, 15 (tất cả đều < 16). Sau lần lặp t=15, bước cập nhật tăng `t = 15 + 3 = 18`, lúc này `18 < 16` sai nên thoát vòng lặp với `t = 18`.'
  },

  // ==================== CHAPTER 4 (10 câu) ====================
  {
    id: 'c4-q1',
    chapter: 4,
    difficulty: 'basic',
    source: 'Lecture 4 – Slide 4–5',
    question: 'Sau khi thực thi 3 dòng lệnh sau, giá trị của `a[0]` và `names[0]` lần lượt là:',
    code: `int[] a = new int[10];
String[] names = new String[3];`,
    options: ['0 và "" (chuỗi rỗng)', '0 và null', 'null và null', 'Giá trị rác ngẫu nhiên'],
    correctIndex: 1,
    explanation: 'Khi khởi tạo mảng bằng `new`, các phần tử số (`int`, `double`) mặc định là `0`, còn kiểu tham chiếu (`String`, Object) mặc định là `null`.'
  },
  {
    id: 'c4-q2',
    chapter: 4,
    difficulty: 'trap',
    source: 'Lecture 4 – Slide 7',
    question: 'Cách lấy độ dài của một mảng `int[] a` trong Java là gì?',
    options: ['a.length()', 'a.size()', 'a.length', 'length(a)'],
    correctIndex: 2,
    explanation: 'Mảng dùng thuộc tính `a.length` (KHÔNG có cặp ngoặc đơn `()`). `length()` dùng cho `String`, còn `size()` dùng cho Collection (`ArrayList`, `HashSet`...).'
  },
  {
    id: 'c4-q3',
    chapter: 4,
    difficulty: 'medium',
    source: 'Lecture 4 – Slide 10–11',
    question: 'Cho khai báo mảng 2 chiều `int[][] counts = new int[8][3];`. Giá trị của `counts.length` và `counts[0].length` lần lượt là:',
    options: ['3 và 8', '8 và 3', '24 và 3', '8 và 24'],
    correctIndex: 1,
    explanation: '`counts` có 8 hàng và 3 cột → `counts.length` là số hàng (`8`), `counts[0].length` là số cột của hàng 0 (`3`).'
  },
  {
    id: 'c4-q4',
    chapter: 4,
    difficulty: 'trap',
    source: 'Lecture 4 – Slide 15–17',
    question: 'Đoạn mã vòng lặp lồng nhau sau in ra bao nhiêu dòng?',
    code: `for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 4; j++) {
        if (j == 2) break;
        System.out.println(i + "," + j);
    }
}`,
    options: ['2 dòng', '6 dòng', '12 dòng', '3 dòng'],
    correctIndex: 1,
    explanation: '`break` chỉ thoát khỏi vòng lặp `j` trực tiếp chứa nó. Với mỗi giá trị `i` (0, 1, 2), `j` in được 2 giá trị (0 và 1 rồi dừng ở j==2) → 3 × 2 = 6 dòng.'
  },
  {
    id: 'c4-q5',
    chapter: 4,
    difficulty: 'medium',
    source: 'Lecture 4 – Slide 19',
    question: 'Kết quả đầu ra của đoạn mã sau là gì?',
    code: `int n = 1, e = 0;
while (n < 10) {
    n = n * 2;
    e++;
}
System.out.println("2^" + e + " = " + n);`,
    options: ['2^3 = 8', '2^4 = 16', '2^5 = 32', '2^3 = 16'],
    correctIndex: 1,
    explanation: 'Các bước: n=2,e=1 → n=4,e=2 → n=8,e=3 → (vẫn 8<10) → n=16,e=4 → thoát. In ra `2^4 = 16`.'
  },
  {
    id: 'c4-q6',
    chapter: 4,
    difficulty: 'basic',
    source: 'Lecture 4 – Slide 18 & 22',
    question: 'Điểm khác biệt cốt lõi giữa vòng lặp `while` và `do...while` là gì?',
    options: [
      'while luôn chạy ít nhất 1 lần, do...while có thể chạy 0 lần',
      'do...while luôn chạy ít nhất 1 lần vì kiểm tra điều kiện sau thân vòng lặp, còn while có thể chạy 0 lần',
      'do...while không dùng được lệnh break và continue',
      'while chỉ dùng được với biến int'
    ],
    correctIndex: 1,
    explanation: '`while` kiểm tra điều kiện trước (chạy >= 0 lần); `do...while` chạy thân trước rồi mới kiểm tra (chạy >= 1 lần, kết thúc bằng `;`).'
  },
  {
    id: 'c4-q7',
    chapter: 4,
    difficulty: 'trap',
    source: 'Lecture 4 – Slide 26',
    question: 'Đoạn mã sau in ra gì?',
    code: `int n = 0;
while (n < 3) {
    n++;
    System.out.print(n + " ");
    if (n == 2) continue;
    System.out.print("hi ");
}`,
    options: [
      '1 hi 2 hi 3 hi',
      '1 hi 2 3 hi',
      '1 hi',
      '1 2 3 hi'
    ],
    correctIndex: 1,
    explanation: 'Khi `n == 2`, in `2 `, gặp `continue` nên bỏ qua `hi ` và quay lại điều kiện `while (2 < 3)` → chạy tiếp `n = 3`, in `3 hi `.'
  },
  {
    id: 'c4-q8',
    chapter: 4,
    difficulty: 'trap',
    source: 'Lecture 4 – Slide 34',
    question: 'Điều gì xảy ra khi chạy đoạn mã sau?',
    code: `int n = 1;
while (n < 10);
{
    System.out.println(n);
    n++;
}`,
    options: [
      'In các số từ 1 đến 9',
      'Chỉ in ra số 1',
      'Lặp vô hạn (treo chương trình) và không in gì ra màn hình',
      'Lỗi biên dịch cú pháp ngay dòng while'
    ],
    correctIndex: 2,
    explanation: 'Dấu `;` ngay sau `while (n < 10);` tạo thân vòng lặp rỗng. Vì `n` mãi bằng `1` (< 10) nên chương trình lặp vô hạn không bao giờ đi xuống khối `{ }` bên dưới!'
  },
  {
    id: 'c4-q9',
    chapter: 4,
    difficulty: 'medium',
    source: 'Lecture 4 – Slide 29',
    question: 'Vì sao việc cộng dồn chuỗi `s2 = s2 + s.charAt(i);` bên trong vòng lặp bị Lecture 4 nhận xét là kém hiệu quả?',
    options: [
      'Vì toán tử + không nối được kiểu char vào String',
      'Vì mỗi lần cộng tạo ra một đối tượng String mới, gây tốn chi phí tính toán/bộ nhớ',
      'Vì vòng for không duyệt được hết ký tự của String',
      'Vì String tối đa chỉ dài 256 ký tự'
    ],
    correctIndex: 1,
    explanation: 'Lecture 4 Slide 29 ghi rõ: "This solution creates a lot of String objects, which is computationally expensive." (Giải pháp tối ưu là `StringBuilder` ở Chương 7).'
  },
  {
    id: 'c4-q10',
    chapter: 4,
    difficulty: 'medium',
    source: 'Lecture 4 – Slide 35–37',
    question: 'Phát biểu nào ĐÚNG về vòng lặp `for` với dấu phẩy và phương pháp Newton tính căn bậc hai?',
    options: [
      'Vòng for chỉ được khởi tạo đúng 1 biến duy nhất',
      'Vòng for cho phép khởi tạo/cập nhật nhiều biến ngăn cách bởi dấu phẩy (,); phương pháp Newton lặp `s = (s + n / s) / 2` tới khi `prev_s == s`',
      'Phương pháp Newton dùng vòng for chạy đúng 10 lần',
      'Phương pháp Newton bắt buộc gọi `Math.sqrt()` bên trong vòng lặp'
    ],
    correctIndex: 1,
    explanation: 'Slide 35: `for (n = 1, product = 1; n <= 10; n++)` hợp lệ. Slide 37: Newton dùng `do { prev_s = s; s = (s + n / s) / 2; } while (prev_s != s);`.'
  },

  // ==================== CHAPTER 5 (10 câu) ====================
  {
    id: 'c5-q1',
    chapter: 5,
    difficulty: 'trap',
    source: 'Lecture 5 – Slide 10–13',
    question: 'Đoạn mã `switch` KHÔNG CÓ `break` dưới đây in ra kết quả nào?',
    code: `int n = 2;
switch (n) {
    case 1: System.out.print("1st ");
    case 2: System.out.print("2nd ");
    case 3: System.out.print("3rd ");
    default: System.out.print(n + "th");
}`,
    options: [
      '2nd',
      '1st 2nd 3rd 2th',
      '2nd 3rd 2th',
      '2nd 3rd'
    ],
    correctIndex: 2,
    explanation: 'Case 2 khớp và "bật công tắc" (`switch`), từ đó mọi lệnh sau nó (case 3 và default) đều chạy xuyên suốt vì thiếu `break` → `2nd 3rd 2th`.'
  },
  {
    id: 'c5-q2',
    chapter: 5,
    difficulty: 'medium',
    source: 'Lecture 5 – Slide 14 & 38',
    question: 'Trong phương thức `isVowel(char c)` ở Lecture 5 Slide 38, các ký tự nào được xếp vào nhóm nguyên âm (trả về `true`)?',
    options: [
      'a, e, i, o, u',
      'a, e, i, o, u, y',
      'a, e, i, o, u, w, y',
      'Chỉ các chữ in hoa A, E, I, O, U'
    ],
    correctIndex: 1,
    explanation: 'Lecture 5 Slide 38–39 định nghĩa rõ: "A vowel is one of a, e, i, o, u and y" và viết 6 nhánh `case` gộp fall-through trả về `true`.'
  },
  {
    id: 'c5-q3',
    chapter: 5,
    difficulty: 'trap',
    source: 'Lecture 5 – Slide 26–28',
    question: 'Lời gọi phương thức nào sau đây là SAI CÁCH DÙNG (static vs non-static)?',
    options: [
      'double r = Math.sqrt(16);',
      'int n = Integer.parseInt("42");',
      'int x = Scanner.nextInt();',
      'char c = "Hello".charAt(0);'
    ],
    correctIndex: 2,
    explanation: '`nextInt()` là phương thức non-static, PHẢI gọi qua đối tượng `sc.nextInt()` chứ không được gọi qua tên lớp `Scanner.nextInt()` (Lecture 5 Slide 26).'
  },
  {
    id: 'c5-q4',
    chapter: 5,
    difficulty: 'medium',
    source: 'Lecture 5 – Slide 28',
    question: 'Trong cùng một lớp Java, phương thức `main` (vốn là `static`) có thể gọi trực tiếp phương thức nào bằng tên rút gọn (không tạo đối tượng)?',
    options: [
      'Cả phương thức static lẫn non-static',
      'Chỉ các phương thức static khác',
      'Chỉ các phương thức non-static',
      'Không gọi được phương thức nào cùng lớp'
    ],
    correctIndex: 1,
    explanation: 'Lecture 5 Slide 28: trong ngữ cảnh static (`main`), chỉ gọi trực tiếp được các phương thức static khác cùng lớp.'
  },
  {
    id: 'c5-q5',
    chapter: 5,
    difficulty: 'trap',
    source: 'Lecture 5 – Slide 32–33',
    question: 'Phát biểu nào ĐÚNG về lệnh `return` trong phương thức có kiểu trả về `void`?',
    options: [
      'Phương thức void tuyệt đối cấm xuất hiện từ khóa return',
      'Phương thức void không được return giá trị, nhưng được phép dùng lệnh `return;` rỗng để kết thúc sớm; câu lệnh sau return sẽ bị báo lỗi unreachable',
      'Phương thức void bắt buộc phải kết thúc bằng `return null;`',
      'Câu lệnh đứng ngay sau `return;` vẫn chạy bình thường trước khi thoát hàm'
    ],
    correctIndex: 1,
    explanation: 'Lecture 5 Slide 33: hàm `void` có thể chứa `return;` rỗng. Mọi câu lệnh phía sau `return` cùng nhánh sẽ gây lỗi biên dịch unreachable statement.'
  },
  {
    id: 'c5-q6',
    chapter: 5,
    difficulty: 'medium',
    source: 'Lecture 5 – Slide 34',
    question: 'Cho hàm `gcd` trong Lecture 5, lời gọi `gcd(12, 18)` trả về giá trị nào?',
    code: `public static int gcd(int a, int b) {
    int c;
    while (b != 0) {
        c = a;
        a = b;
        b = c % b;
    }
    return a;
}`,
    options: ['2', '3', '6', '12'],
    correctIndex: 2,
    explanation: 'Lần 1: a=18, b=12%18=12. Lần 2: a=12, b=18%12=6. Lần 3: a=6, b=12%6=0 → dừng, trả về `a = 6`.'
  },
  {
    id: 'c5-q7',
    chapter: 5,
    difficulty: 'medium',
    source: 'Lecture 5 – Slide 41–42',
    question: 'Dựa vào bảng mã ASCII ở Lecture 5 (`\'A\' = 65`, `\'a\' = 97`), biểu thức nào đổi một ký tự chữ hoa `char c` sang chữ thường?',
    options: [
      '(char) (c - 32)',
      '(char) (c + 32)',
      '(char) (c + 26)',
      '(int) (c + 32)'
    ],
    correctIndex: 1,
    explanation: 'Khoảng cách giữa chữ hoa và chữ thường là `97 - 65 = 32`. Chữ thường có mã lớn hơn nên phải cộng 32 và ép kiểu `(char)(c + 32)`.'
  },
  {
    id: 'c5-q8',
    chapter: 5,
    difficulty: 'basic',
    source: 'Lecture 5 – Slide 40',
    question: 'Trong ví dụ hàm `sqrt(double x)` tự cài đặt ở Lecture 5 Slide 40, khi truyền `x < 0` hàm trả về giá trị đặc biệt nào?',
    options: ['-1', '0', 'Double.NaN', 'null'],
    correctIndex: 2,
    explanation: 'Slide 40: nếu `x < 0`, in "Square root not defined!" và `return Double.NaN;`.'
  },
  {
    id: 'c5-q9',
    chapter: 5,
    difficulty: 'medium',
    source: 'Tutorial 5 – Activity 1',
    question: 'Khi đổi số thập phân `75` sang chuỗi nhị phân bằng thuật toán chia 2 lấy dư viết từ phải sang trái (Tutorial 5), kết quả là:',
    options: ['1101001', '1001011', '1010011', '1001101'],
    correctIndex: 1,
    explanation: '75 = 64 + 8 + 2 + 1 → `1001011` (khớp trực tiếp bảng chia mẫu trong Tutorial 5 trang 1).'
  },
  {
    id: 'c5-q10',
    chapter: 5,
    difficulty: 'medium',
    source: 'Tutorial 5 – Activity 2',
    question: 'Sau khi gọi `shiftArrayLeft` (xoay trái 1 vị trí, đưa phần tử đầu xuống cuối) trên mảng `{10, 20, 30, 40}`, mảng mới là:',
    options: [
      '{40, 10, 20, 30}',
      '{20, 30, 40, 10}',
      '{40, 30, 20, 10}',
      '{20, 30, 40, 0}'
    ],
    correctIndex: 1,
    explanation: 'Lưu `first = arr[0]`, dịch `arr[i] = arr[i+1]`, rồi gán `arr[arr.length - 1] = first` → `{20, 30, 40, 10}`.'
  },

  // ==================== CHAPTER 6 (10 câu) ====================
  {
    id: 'c6-q1',
    chapter: 6,
    difficulty: 'basic',
    source: 'Lecture 6 – Slide 4 & 14',
    question: 'Phát biểu nào ĐÚNG về mối quan hệ giữa `Class`, `Object` và phương thức `main` trong Lecture 6?',
    options: [
      'Trong Java, Object và Instance là hai khái niệm hoàn toàn khác nhau',
      'Trong Java, Object = Instance; phương thức main thuộc ngữ cảnh static và không gắn với các trường/phương thức non-static dù viết chung một file class',
      'Một class không thể có thuộc tính là mảng đối tượng của chính class đó',
      'Public class Baby có thể lưu trong file tên MyBaby.java'
    ],
    correctIndex: 1,
    explanation: 'Lecture 6 Slide 4 & 14: Object = Instance; `public class Baby` phải nằm trong `Baby.java`; `main` thuộc ngữ cảnh static độc lập với thành viên non-static.'
  },
  {
    id: 'c6-q2',
    chapter: 6,
    difficulty: 'trap',
    source: 'Lecture 6 – Slide 18–19',
    question: 'Đặc điểm nào SAI khi nói về Constructor trong Java?',
    options: [
      'Tên constructor phải trùng chính xác với tên class',
      'Constructor không có kiểu trả về (kể cả void)',
      'Constructor phải khai báo kiểu trả về là `void` thì mới hợp lệ',
      'Một class có thể có nhiều hơn một constructor'
    ],
    correctIndex: 2,
    explanation: 'Constructor KHÔNG có kiểu trả về. Nếu viết `public void Baby()` thì nó trở thành phương thức thông thường, không còn là constructor!'
  },
  {
    id: 'c6-q3',
    chapter: 6,
    difficulty: 'basic',
    source: 'Lecture 6 – Slide 17',
    question: 'Cách truy cập trực tiếp thuộc tính của đối tượng (`myBaby.name = "Alex";`) KHÔNG hoạt động khi thuộc tính đó có phạm vi truy cập nào?',
    options: [
      'public',
      'default (không ghi modifier, cùng package)',
      'private hoặc protected (khác package/không kế thừa)',
      'Tất cả các trường đều truy cập trực tiếp được'
    ],
    correctIndex: 2,
    explanation: 'Lecture 6 Slide 17: Direct access yêu cầu field là `public` hoặc `default`, KHÔNG hoạt động với `private` hoặc `protected`.'
  },
  {
    id: 'c6-q4',
    chapter: 6,
    difficulty: 'trap',
    source: 'Lecture 6 – Slide 28–31',
    question: 'Đoạn mã sau in ra gì?',
    code: `Baby b1 = new Baby("Timmy", true);
Baby b2 = new Baby("Mary", false);
b1 = b2;
b1.name = "Alex";
System.out.println(b2.name);`,
    options: ['Mary', 'Timmy', 'Alex', 'null'],
    correctIndex: 2,
    explanation: 'Lệnh `b1 = b2;` sao chép địa chỉ tham chiếu khiến cả `b1` và `b2` cùng trỏ tới một đối tượng Baby duy nhất. Đổi `b1.name` làm `b2.name` cũng thành `"Alex"`!'
  },
  {
    id: 'c6-q5',
    chapter: 6,
    difficulty: 'trap',
    source: 'Lecture 6 – Slide 28–29',
    question: 'Cho 2 đối tượng được tạo độc lập: `Baby t1 = new Baby("Timmy", true); Baby t2 = new Baby("Timmy", true);`. Giá trị của `t1 == t2` là:',
    options: [
      'true vì cả hai có cùng thuộc tính name và isMale',
      'false vì == chỉ so sánh địa chỉ tham chiếu và hai đối tượng nằm ở 2 vùng nhớ khác nhau',
      'Lỗi biên dịch vì không dùng được == cho đối tượng',
      'true chỉ khi name là hằng số'
    ],
    correctIndex: 1,
    explanation: 'Mỗi lần gọi `new` cấp phát một đối tượng mới ở địa chỉ khác nhau, và `==` trên biến tham chiếu chỉ so sánh địa chỉ → `false`.'
  },
  {
    id: 'c6-q6',
    chapter: 6,
    difficulty: 'medium',
    source: 'Lecture 6 – Slide 32–33',
    question: 'Trong lớp `Baby` có trường `static int babiesMade = 0;` và trong constructor có `babiesMade++;`. Sau khi tạo 3 đối tượng `Baby`, giá trị của `Baby.babiesMade` là:',
    options: ['0', '1', '3', 'Lỗi vì mỗi đối tượng có bản sao riêng bằng 1'],
    correctIndex: 2,
    explanation: 'Trường `static` thuộc về cả class và dùng chung cho mọi instance, nên mỗi lần gọi constructor biến đếm chung tăng thêm 1 → tổng là `3`.'
  },
  {
    id: 'c6-q7',
    chapter: 6,
    difficulty: 'basic',
    source: 'Lecture 6 – Slide 35–36',
    question: 'Từ khóa `this` bên trong một phương thức non-static hoặc constructor dùng để làm gì?',
    options: [
      'Trỏ tới lớp cha (superclass)',
      'Trỏ tới đối tượng hiện tại (current instance) đang gọi phương thức/constructor đó',
      'Tạo ra một đối tượng mới trên bộ nhớ',
      'Đánh dấu biến là hằng số không đổi'
    ],
    correctIndex: 1,
    explanation: '`this` tham chiếu tới current instance, giúp phân biệt thuộc tính với tham số trùng tên (`this.balance = balance;`) hoặc gọi phương thức của chính đối tượng (`this.withdraw(10);`).'
  },
  {
    id: 'c6-q8',
    chapter: 6,
    difficulty: 'medium',
    source: 'Lecture 6 – Slide 34 & Tutorial 6',
    question: 'Với lớp `BankAccount` ở Lecture 6 (`balance = initial; transactions = 1;` trong constructor; `monthlyFee()` gọi `this.withdraw(10)`), kết quả của đoạn mã sau là gì?',
    code: `BankAccount acc = new BankAccount(500);
acc.deposit(100);
acc.monthlyFee();
System.out.println(acc.balance + " / " + acc.transactions);`,
    options: ['590.0 / 2', '590.0 / 3', '600.0 / 3', '590.0 / 4'],
    correctIndex: 1,
    explanation: 'Khởi tạo: balance=500, transactions=1. `deposit(100)`: balance=600, transactions=2. `monthlyFee()` gọi `withdraw(10)`: balance=590, transactions=3.'
  },
  {
    id: 'c6-q9',
    chapter: 6,
    difficulty: 'basic',
    source: 'Lecture 6 – Slide 37',
    question: 'Để import TOÀN BỘ các lớp trong gói `java.util`, ta dùng cú pháp nào?',
    options: [
      'import java.util.all;',
      'import java.util.*;',
      'include java.util.*;',
      'using java.util;'
    ],
    correctIndex: 1,
    explanation: 'Dấu sao wildcard `*` (`import java.util.*;`) nhập tất cả các lớp thuộc gói `java.util`.'
  },
  {
    id: 'c6-q10',
    chapter: 6,
    difficulty: 'medium',
    source: 'Tutorial 6 – Activity 4',
    question: 'Trong bài tự cài lớp `List` mảng động (Tutorial 6 Activity 4) với mảng `int[] els`, khi gọi `add(int val)` ta phải làm gì?',
    options: [
      'Tăng trực tiếp `els.length++` rồi gán `els[size] = val`',
      'Tạo mảng mới dài hơn `els` 1 phần tử, sao chép toàn bộ phần tử cũ sang, gán `val` vào vị trí cuối rồi gán `els = newArr`',
      'Gọi `els.push(val)` có sẵn trên mảng Java',
      'Chỉ cần tăng biến `size++` mà không cấp phát lại mảng'
    ],
    correctIndex: 1,
    explanation: 'Mảng Java có kích thước cố định (`length` là hằng số không đổi được), nên phải tạo mảng mới kích thước `els.length + 1`, copy phần tử cũ, chèn cuối và thay thế tham chiếu `els`.'
  }
];
