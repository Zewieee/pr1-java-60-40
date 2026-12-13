import { McqQuestion } from '../types';

export const MCQS_PART_1: McqQuestion[] = [
  // ==================== CHAPTER 1 (10 questions — English exam style + Vi explanations) ====================
  {
    id: 'c1-q1',
    chapter: 1,
    difficulty: 'basic',
    source: 'Lecture 1 – Slide 10',
    question: 'According to Lecture 1, which 3 components does an algorithm consist of?',
    options: [
      'Source code, compiler, and console output',
      'A set of simple steps, a flow of control, and a means of determining when to stop',
      'Variables, primitive types, and loops',
      'Keyboard input, hard disk storage, and GUI'
    ],
    correctIndex: 1,
    explanation: 'Lecture 1 Slide 10 định nghĩa thuật toán gồm 3 yếu tố: tập các bước đơn giản (simple steps), luồng điều khiển (flow of control), và cách xác định khi nào dừng (when to stop).',
    memoryTip: 'Algorithm = Steps + Flow of control + Stop condition.'
  },
  {
    id: 'c1-q2',
    chapter: 1,
    difficulty: 'basic',
    source: 'Lecture 1 – Slide 11 & 15',
    question: 'Which statement is TRUE about Java history and recommended LTS versions?',
    options: [
      'Java appeared in 1995 (invented by James Gosling); LTS versions include Java 8, 11, 17, 21',
      'Java appeared in 1991 (invented by Guido van Rossum); LTS versions are 7, 9, 13',
      'Java only runs on Windows and must be recompiled for each OS',
      'Java is strictly a procedural language, not OOP'
    ],
    correctIndex: 0,
    explanation: 'Java ra mắt năm 1995 do James Gosling sáng tạo ("Write once, run anywhere", OOP đa nền tảng). Các bản LTS: Java 8, 11, 17, 21.',
    memoryTip: 'Java = 1995 · James Gosling · WORA · LTS: 8, 11, 17, 21.'
  },
  {
    id: 'c1-q3',
    chapter: 1,
    difficulty: 'basic',
    source: 'Lecture 1 – Slide 21',
    question: 'A Java program compiles successfully without syntax errors, but crashes with an error when run. What type of error is this?',
    options: [
      'Syntax error',
      'Semantic error',
      'Unintended logic error (runs to completion with wrong answer)',
      'Linking error'
    ],
    correctIndex: 1,
    explanation: 'Lecture 1 Slide 21 phân loại 3 lỗi: Syntax (không biên dịch được), Semantic (biên dịch được nhưng báo lỗi lúc chạy), Logic/Unintended (chạy hết nhưng ra sai kết quả).',
    memoryTip: 'Syntax = lỗi compile | Semantic = lỗi lúc run | Logic = chạy xong nhưng sai đáp án.'
  },
  {
    id: 'c1-q4',
    chapter: 1,
    difficulty: 'basic',
    source: 'Lecture 1 – Slide 22–23',
    question: 'After running `javac HelloWorld.java`, which file is generated and how do you execute it from CMD?',
    options: [
      'HelloWorld.exe; run `HelloWorld.exe`',
      'HelloWorld.class; run `java HelloWorld`',
      'HelloWorld.class; run `java HelloWorld.class`',
      'HelloWorld.jar; run `javac HelloWorld`'
    ],
    correctIndex: 1,
    explanation: '`javac HelloWorld.java` tạo bytecode `HelloWorld.class`. Chạy bằng `java HelloWorld` (KHÔNG ghi đuôi `.class`!).',
    memoryTip: 'Compile có .java (`javac A.java`), Run KHÔNG có .class (`java A`).'
  },
  {
    id: 'c1-q5',
    chapter: 1,
    difficulty: 'medium',
    source: 'Lecture 1 – Slide 36',
    question: 'Which pair of (memory size, default value) is CORRECT for Java primitive types?',
    options: [
      'int: 64 bits, 0 | double: 32 bits, 0.0',
      'byte: 8 bits (-128..127), 0 | char: 16 bits, \\u0000',
      'boolean: 8 bits, true | long: 32 bits, 0',
      'float: 64 bits, 0.0 | short: 8 bits, 0'
    ],
    correctIndex: 1,
    explanation: '`byte` 8 bits (-128..127, default 0), `char` 16 bits UTF-16 (`\\u0000`). `int`/`float` = 32 bits; `long`/`double` = 64 bits; `boolean` = 1 bit (`false`).',
    memoryTip: 'byte(8) short(16) char(16) int/float(32) long/double(64) boolean(1, false).'
  },
  {
    id: 'c1-q6',
    chapter: 1,
    difficulty: 'trap',
    source: 'Lecture 1 – Slide 39',
    question: 'Which list contains ONLY valid Java identifiers?',
    options: [
      'my-age, _body, $address',
      '1000words, bin2dec, product_manager',
      '_body, bin2dec, $address, xtr3$$',
      'Hello world, _name, totalPrice'
    ],
    correctIndex: 2,
    explanation: 'Identifier chỉ chứa chữ, số, `_` và `$`, KHÔNG bắt đầu bằng chữ số, KHÔNG chứa `-` hay khoảng trắng.',
    memoryTip: 'Identifier cho phép: chữ + số + _ + $ | CẤM: số ở đầu, dấu -, dấu cách.'
  },
  {
    id: 'c1-q7',
    chapter: 1,
    difficulty: 'trap',
    source: 'Lecture 1 – Slide 58–62',
    question: 'What is the output of the following code?',
    code: `double a = 5 / 2;
double b = 5.0 / 2;
System.out.println(a + " - " + b);`,
    options: [
      '2.5 - 2.5',
      '2.0 - 2.5',
      '2 - 2.5',
      'Compilation error'
    ],
    correctIndex: 1,
    explanation: '`5 / 2` chia nguyên thành `2` rồi mới chuyển sang `double` thành `2.0`. Còn `5.0 / 2` là chia thực → `2.5`.',
    memoryTip: 'int / int luôn ra int trước, gán vào double chỉ thêm .0 (5/2 -> 2.0)!'
  },
  {
    id: 'c1-q8',
    chapter: 1,
    difficulty: 'medium',
    source: 'Lecture 1 – Slide 41–42',
    question: 'What are the values of `6 * 5 + 3` and `17 % 5` respectively?',
    options: ['48 and 3', '33 and 2', '33 and 3', '48 and 2'],
    correctIndex: 1,
    explanation: '`*` ưu tiên hơn `+` → `30 + 3 = 33`. `17 % 5` lấy số dư `17 = 3*5 + 2` → `2`.',
    memoryTip: '* / % luôn tính trước + -.'
  },
  {
    id: 'c1-q9',
    chapter: 1,
    difficulty: 'medium',
    source: 'Lecture 1 – Slide 64–66',
    question: 'Given `int a = 34932;` (seconds), which expression computes the remaining minutes (42)?',
    options: ['a / 60', 'a % 60', '(a % 3600) / 60', 'a / 3600 % 60'],
    correctIndex: 2,
    explanation: '`a % 3600 = 2532` giây lẻ sau khi trừ 9 giờ; chia nguyên 60 được `42` phút (hoặc `a / 60 % 60`).',
    memoryTip: 'Đổi giây: h = s/3600, m = (s%3600)/60, sec = s%60.'
  },
  {
    id: 'c1-q10',
    chapter: 1,
    difficulty: 'basic',
    source: 'Lecture 1 – Slide 67–68',
    question: 'Which syntax is used for a Javadoc comment in Java?',
    options: ['// comment', '/* comment */', '/** comment */', '# comment'],
    correctIndex: 2,
    explanation: 'Javadoc comment bắt đầu bằng `/**` và kết thúc bằng `*/`. Block comment thường là `/* ... */`.',
    memoryTip: 'Javadoc = 2 dấu sao /** ... */.'
  },

  // ==================== CHAPTER 2 (10 questions) ====================
  {
    id: 'c2-q1',
    chapter: 2,
    difficulty: 'trap',
    source: 'Tutorial 2 – Warm-up Reading',
    question: 'What happens when compiling the statement `float a = 1.65;` in Java?',
    options: [
      'Compiles fine and stores 1.65',
      'Compilation error (incompatible types) because 1.65 defaults to double',
      'Automatically rounds down to 1.0',
      'Runtime exception only'
    ],
    correctIndex: 1,
    explanation: 'Số thực mặc định là `double` (64-bit), không tự gán vào `float` (32-bit). Phải thêm hậu tố `f`: `float a = 1.65f;`.',
    memoryTip: 'Khai báo float bắt buộc có đuôi f (1.65f)!'
  },
  {
    id: 'c2-q2',
    chapter: 2,
    difficulty: 'medium',
    source: 'Lecture 2 – Slide 2–3',
    question: 'What is the output of the following code?',
    code: `char x = 65;
int y = x + 1;
System.out.println(x + " " + y);`,
    options: ['65 66', 'A 66', 'A B', 'Compilation error'],
    correctIndex: 1,
    explanation: '`char` lưu theo mã số (65 là `\'A\'`). Khi cộng `x + 1` cho ra `int` `66`.',
    memoryTip: 'ASCII: A = 65, a = 97 (cách nhau 32).'
  },
  {
    id: 'c2-q3',
    chapter: 2,
    difficulty: 'trap',
    source: 'Lecture 2 – Slide 8',
    question: 'What does `"Programming".substring(1, 4)` return?',
    options: ['"Prog"', '"rogr"', '"rog"', '"Pro"'],
    correctIndex: 2,
    explanation: '`substring(start, end)` lấy từ chỉ số `1` (`r`) đến `end - 1 = 3` (`g`), KHÔNG gồm vị trí `4` → `"rog"`.',
    memoryTip: 'substring(a, b) lấy [a, b-1] — độ dài chuỗi kết quả luôn bằng b - a!'
  },
  {
    id: 'c2-q4',
    chapter: 2,
    difficulty: 'medium',
    source: 'Lecture 2 – Slide 8',
    question: 'What is the output of the following code?',
    code: `String s = "Programming";
System.out.println(s.replace("m", "n").substring(0, 4));`,
    options: ['Prog', 'Progranning', 'Pron', 'rog'],
    correctIndex: 0,
    explanation: '`replace("m", "n")` trả về `"Progranning"`, sau đó `substring(0, 4)` lấy 4 ký tự đầu `0..3` là `"Prog"`.',
    memoryTip: 'substring(0, k) luôn lấy đúng k ký tự đầu tiên.'
  },
  {
    id: 'c2-q5',
    chapter: 2,
    difficulty: 'medium',
    source: 'Lecture 2 – Slide 12–15',
    question: 'Given `int a = 5, b = 6; boolean x = true, y = false;`, which boolean expression evaluates to `true`?',
    options: ['!(a == 5)', 'x && y', 'a == 6 || b == 6', 'a != 5 && b < 10'],
    correctIndex: 2,
    explanation: '`a == 6` (false) `||` `b == 6` (true) → `true`. Ba biểu thức còn lại đều `false`.',
    memoryTip: '&& cần CẢ 2 đúng; || chỉ cần 1 cái đúng.'
  },
  {
    id: 'c2-q6',
    chapter: 2,
    difficulty: 'basic',
    source: 'Lecture 2 – Slide 23',
    question: 'In a flowchart (as taught in PR1), what does the diamond shape represent?',
    options: ['Flowline', 'Processing steps', 'Decision (branching condition)', 'Program termination'],
    correctIndex: 2,
    explanation: 'Lecture 2 Slide 23: Mũi tên = Flowline, Hình chữ nhật = Steps, Hình thoi (diamond) = Decision.',
    memoryTip: 'Diamond (hình thoi) = Decision (if/else).'
  },
  {
    id: 'c2-q7',
    chapter: 2,
    difficulty: 'trap',
    source: 'Lecture 2 – Slide 40–42',
    question: 'Why should `password.equals("abc123")` be used instead of `password == "abc123"` when reading input via `Scanner`?',
    options: [
      'Java causes a syntax error if == is used with Strings',
      '== compares object references (memory addresses), not string contents; Scanner creates a new String object',
      '== only compares string lengths',
      'Scanner.nextLine() returns a char array'
    ],
    correctIndex: 1,
    explanation: 'Chuỗi đọc từ `Scanner` là đối tượng mới khác địa chỉ với literal `"abc123"` nên `==` trả `false`. Luôn dùng `.equals()` để so nội dung.',
    memoryTip: 'So nội dung String từ Scanner → BẮT BUỘC dùng .equals().'
  },
  {
    id: 'c2-q8',
    chapter: 2,
    difficulty: 'basic',
    source: 'Lecture 2 – Slide 30 & 34',
    question: 'Which package is automatically imported in every Java file, and which `Scanner` method reads only ONE word?',
    options: [
      'java.util.* and nextLine()',
      'java.lang.* and next()',
      'java.io.* and next()',
      'java.lang.* and nextLine()'
    ],
    correctIndex: 1,
    explanation: '`java.lang.*` tự động được import. `sc.next()` đọc 1 từ (dừng ở space); `sc.nextLine()` đọc cả dòng.',
    memoryTip: 'Tự import = java.lang.* | 1 từ = next() | Cả dòng = nextLine().'
  },
  {
    id: 'c2-q9',
    chapter: 2,
    difficulty: 'medium',
    source: 'Lecture 2 – Slide 27–28',
    question: 'In the grading chain below, what is printed when `double s = 8.0;`?',
    code: `if (s < 6) System.out.println("F");
else if (s < 7) System.out.println("D");
else if (s < 8) System.out.println("C");
else if (s < 9) System.out.println("B");
else System.out.println("A");`,
    options: ['C', 'B', 'A', 'Both B and A'],
    correctIndex: 1,
    explanation: '`8.0 < 8` là `false` → sang nhánh kế `8.0 < 9` là `true` → in `"B"` rồi thoát cả chuỗi.',
    memoryTip: 'if-else if chỉ chạy đúng 1 nhánh đầu tiên thỏa điều kiện.'
  },
  {
    id: 'c2-q10',
    chapter: 2,
    difficulty: 'medium',
    source: 'Tutorial 2 – Activity 4',
    question: 'According to the leap year rules, which of the following years is NOT a leap year?',
    options: ['1600', '2000', '2012', '1700'],
    correctIndex: 3,
    explanation: '`1700` chia hết cho 100 nhưng KHÔNG chia hết cho 400 nên không phải năm nhuận (`1600`, `2000` chia hết 400; `2012` chia hết 4 không chia hết 100).',
    memoryTip: 'Năm tròn thế kỷ (1700, 1800, 1900) phải chia hết 400 mới nhuận!'
  },

  // ==================== CHAPTER 3 (10 questions) ====================
  {
    id: 'c3-q1',
    chapter: 3,
    difficulty: 'basic',
    source: 'Lecture 3 – Slide 4–5',
    question: 'Which statement performs a valid AUTOMATIC (implicit) type conversion without explicit casting?',
    options: [
      'double d = 2.1; float f = d;',
      'long a = 15; int b = a;',
      'float f = 2.1f; double d = f;',
      'double d = 9.9; int n = d;'
    ],
    correctIndex: 2,
    explanation: '`float` (32-bit) → `double` (64-bit) là mở rộng tự động nên không cần ép kiểu.',
    memoryTip: 'Nhỏ → lớn = tự động; lớn → nhỏ = bắt buộc (type).'
  },
  {
    id: 'c3-q2',
    chapter: 3,
    difficulty: 'basic',
    source: 'Lecture 3 – Slide 6–8',
    question: 'How do you convert `String s = "20";` into an `int`?',
    options: [
      'int n = (int) s;',
      'int n = Integer.parseInt(s);',
      'int n = String.toInt(s);',
      'int n = s.intValue();'
    ],
    correctIndex: 1,
    explanation: 'Dùng `Integer.parseInt(s)` (tương tự `Double.parseDouble`, `Float.parseFloat`, `Long.parseLong`). Không được ép `(int) s`.',
    memoryTip: 'String → số: Wrapper.parseType(s) (Integer.parseInt, Double.parseDouble).'
  },
  {
    id: 'c3-q3',
    chapter: 3,
    difficulty: 'trap',
    source: 'Lecture 3 – Slide 12',
    question: 'What is the output of the following code?',
    code: `int a = 5;
int b = a++;
int c = ++a;
System.out.println(a + " " + b + " " + c);`,
    options: ['7 5 7', '7 6 7', '6 5 6', '7 5 6'],
    correctIndex: 0,
    explanation: '`b = a++` → `b = 5`, `a = 6`. Tiếp `c = ++a` → `a = 7`, `c = 7`. Kết quả: `7 5 7`.',
    memoryTip: 'a++ dùng trước tăng sau; ++a tăng trước dùng sau.'
  },
  {
    id: 'c3-q4',
    chapter: 3,
    difficulty: 'basic',
    source: 'Lecture 3 – Slide 10',
    question: 'What is the correct operator precedence order from HIGHEST to LOWEST?',
    options: [
      'Binary +, -  >  *, /, %  >  Unary +, -, !, ++, --',
      '*, /, %  >  Binary +, -  >  Unary +, -, !, ++, --',
      'Unary +, -, !, ++, --  >  Binary *, /, %  >  Binary +, -',
      'All operators share equal precedence left-to-right'
    ],
    correctIndex: 2,
    explanation: 'Lecture 3 Slide 10: (1) Toán tử một ngôi `+, -, !, ++, --` → (2) `*, /, %` → (3) `+, -`.',
    memoryTip: 'Ưu tiên: Ngoặc () > Một ngôi (!, ++, --) > * / % > + -.'
  },
  {
    id: 'c3-q5',
    chapter: 3,
    difficulty: 'basic',
    source: 'Lecture 3 – Slide 14 & 17',
    question: 'Which named constant declaration follows BOTH valid Java syntax and Java naming conventions?',
    options: [
      'public static final double PI = 3.14159;',
      'public const double pi = 3.14159;',
      'public static final double maxHeight = 100;',
      'final var Max_Height = 100;'
    ],
    correctIndex: 0,
    explanation: 'Java dùng từ khóa `final` (không có `const`) và hằng số viết IN HOA cách bằng `_`.',
    memoryTip: 'Constant = final + UPPER_SNAKE_CASE.'
  },
  {
    id: 'c3-q6',
    chapter: 3,
    difficulty: 'trap',
    source: 'Lecture 3 – Slide 21',
    question: 'What is the output of the following code?',
    code: `String s1 = "Welcome to FIT";
System.out.print(s1.indexOf("come") + " ");
System.out.print(s1.indexOf("fit") + " ");
System.out.println(s1.indexOf("Wel"));`,
    options: ['3 11 0', '4 -1 1', '3 -1 0', '3 -1 1'],
    correctIndex: 2,
    explanation: '`"come"` ở vị trí 3; `"fit"` (chữ thường) không khớp `"FIT"` → `-1`; `"Wel"` ở vị trí `0`.',
    memoryTip: 'indexOf phân biệt hoa thường; không thấy luôn trả -1!'
  },
  {
    id: 'c3-q7',
    chapter: 3,
    difficulty: 'medium',
    source: 'Lecture 3 – Slide 23',
    question: 'Given `String s1 = "Apple"; String s3 = "Cars";`, what do `s1.compareTo(s3)` and `s3.compareTo(s1)` return?',
    options: ['-2 and 2', '2 and -2', '-1 and 1', 'false and true'],
    correctIndex: 0,
    explanation: 'So ký tự khác nhau đầu tiên: `\'A\'(65) - \'C\'(67) = -2`, và `\'C\' - \'A\' = 2`.',
    memoryTip: 'compareTo trả hiệu mã ký tự khác nhau đầu tiên (0 nếu bằng nhau).'
  },
  {
    id: 'c3-q8',
    chapter: 3,
    difficulty: 'medium',
    source: 'Lecture 3 – Slide 19',
    question: 'What is printed by `System.out.println("C:\\\\Temp\\\\Secret.txt");`?',
    options: [
      'C:\\\\Temp\\\\Secret.txt',
      'C:\\Temp\\Secret.txt',
      'C:TempSecret.txt',
      'Compilation error'
    ],
    correctIndex: 1,
    explanation: 'Mỗi cặp `\\\\` escape thành đúng một dấu `\\` khi in ra.',
    memoryTip: 'Muốn in 1 dấu \\ phải gõ 2 dấu \\\\.'
  },
  {
    id: 'c3-q9',
    chapter: 3,
    difficulty: 'basic',
    source: 'Lecture 3 – Slide 25–26',
    question: 'Which statement accurately contrasts Primitive vs. Abstract data types in Java?',
    options: [
      'String is primitive whereas int is abstract',
      'Primitive types map directly to machine values; Abstract data types hide internal representation behind a public API (classes)',
      'Primitive types expose methods via dot (.), whereas Abstract types do not',
      'There is no difference in Java'
    ],
    correctIndex: 1,
    explanation: 'Slide 26: Primitive ánh xạ trực tiếp giá trị máy; Abstract data type ẩn biểu diễn nội bộ và chỉ mở public API thông qua class (`String`, `Scanner`...).',
    memoryTip: 'Abstract = Class (String, Scanner), gọi method qua dấu chấm (.).'
  },
  {
    id: 'c3-q10',
    chapter: 3,
    difficulty: 'trap',
    source: 'Lecture 3 – Slide 35',
    question: 'What value of `t` is printed on the last line?',
    code: `int t;
int x = 3;
for (t = 0; t < 16; t = t + 3) {
    x = x * 3;
}
System.out.println(t);`,
    options: ['15', '16', '18', '12'],
    correctIndex: 2,
    explanation: '`t` chạy `0, 3, 6, 9, 12, 15`. Sau lượt `t=15`, lệnh cập nhật tăng `t = 18`, kiểm tra `18 < 16` sai mới thoát → in `18`!',
    memoryTip: 'Biến đếm sau vòng for luôn là giá trị ĐẦU TIÊN làm điều kiện sai (15 + 3 = 18).'
  },

  // ==================== CHAPTER 4 (10 questions) ====================
  {
    id: 'c4-q1',
    chapter: 4,
    difficulty: 'basic',
    source: 'Lecture 4 – Slide 4–5',
    question: 'After executing the two statements below, what are the values of `a[0]` and `names[0]`?',
    code: `int[] a = new int[10];
String[] names = new String[3];`,
    options: ['0 and ""', '0 and null', 'null and null', 'Random garbage values'],
    correctIndex: 1,
    explanation: 'Mảng số (`int`, `double`) mặc định là `0`; mảng kiểu đối tượng (`String`, Object) mặc định là `null`.',
    memoryTip: 'Mảng new: số = 0, boolean = false, Object/String = null.'
  },
  {
    id: 'c4-q2',
    chapter: 4,
    difficulty: 'trap',
    source: 'Lecture 4 – Slide 7',
    question: 'Which expression correctly gets the number of elements in an array `int[] a`?',
    options: ['a.length()', 'a.size()', 'a.length', 'length(a)'],
    correctIndex: 2,
    explanation: 'Mảng dùng thuộc tính `a.length` (không ngoặc đơn).',
    memoryTip: 'Array = .length | String = .length() | Collection = .size().'
  },
  {
    id: 'c4-q3',
    chapter: 4,
    difficulty: 'medium',
    source: 'Lecture 4 – Slide 10–11',
    question: 'Given `int[][] counts = new int[8][3];`, what are `counts.length` and `counts[0].length`?',
    options: ['3 and 8', '8 and 3', '24 and 3', '8 and 24'],
    correctIndex: 1,
    explanation: '`counts.length` là số hàng (`8`), `counts[0].length` là số cột của hàng 0 (`3`).',
    memoryTip: 'Mảng 2D [hàng][cột]: a.length = hàng, a[i].length = cột.'
  },
  {
    id: 'c4-q4',
    chapter: 4,
    difficulty: 'trap',
    source: 'Lecture 4 – Slide 15–17',
    question: 'How many lines are printed by the nested loop below?',
    code: `for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 4; j++) {
        if (j == 2) break;
        System.out.println(i + "," + j);
    }
}`,
    options: ['2 lines', '6 lines', '12 lines', '3 lines'],
    correctIndex: 1,
    explanation: '`break` chỉ thoát vòng `j` bên trong. Với mỗi `i` (`0,1,2`), `j` in 2 dòng (`0,1`) rồi dừng ở `j==2` → `3 × 2 = 6` dòng.',
    memoryTip: 'break chỉ phá vỡ đúng 1 vòng lặp trực tiếp chứa nó!'
  },
  {
    id: 'c4-q5',
    chapter: 4,
    difficulty: 'medium',
    source: 'Lecture 4 – Slide 19',
    question: 'What is the output of the following code?',
    code: `int n = 1, e = 0;
while (n < 10) {
    n = n * 2;
    e++;
}
System.out.println("2^" + e + " = " + n);`,
    options: ['2^3 = 8', '2^4 = 16', '2^5 = 32', '2^3 = 16'],
    correctIndex: 1,
    explanation: 'n=2(e=1) → 4(2) → 8(3) → (vẫn 8<10) → 16(4) → dừng. In `2^4 = 16`.',
    memoryTip: 'Khi n=8 vẫn < 10 nên chạy thêm 1 vòng nữa thành 16!'
  },
  {
    id: 'c4-q6',
    chapter: 4,
    difficulty: 'basic',
    source: 'Lecture 4 – Slide 18 & 22',
    question: 'What is the key difference between a `while` loop and a `do...while` loop?',
    options: [
      'while always runs at least once; do...while may run 0 times',
      'do...while always executes at least once (post-tested); while may execute 0 times (pre-tested)',
      'do...while cannot use break or continue',
      'while only works with int counters'
    ],
    correctIndex: 1,
    explanation: '`while` kiểm tra trước (≥ 0 lần); `do...while` chạy thân trước rồi kiểm tra sau (≥ 1 lần, cuối có dấu `;`).',
    memoryTip: 'do...while = làm trước hỏi sau (tối thiểu 1 lần, nhớ dấu ; cuối!).'
  },
  {
    id: 'c4-q7',
    chapter: 4,
    difficulty: 'trap',
    source: 'Lecture 4 – Slide 26',
    question: 'What is the output of the following code?',
    code: `int n = 0;
while (n < 3) {
    n++;
    System.out.print(n + " ");
    if (n == 2) continue;
    System.out.print("hi ");
}`,
    options: ['1 hi 2 hi 3 hi', '1 hi 2 3 hi', '1 hi', '1 2 3 hi'],
    correctIndex: 1,
    explanation: 'Khi `n == 2`, in `2 `, gặp `continue` nhảy qua `hi ` và lặp tiếp `n = 3` → `1 hi 2 3 hi`.',
    memoryTip: 'continue = bỏ qua phần dưới của lượt hiện tại, KHÔNG thoát vòng lặp!'
  },
  {
    id: 'c4-q8',
    chapter: 4,
    difficulty: 'trap',
    source: 'Lecture 4 – Slide 34',
    question: 'What happens when executing the following code?',
    code: `int n = 1;
while (n < 10);
{
    System.out.println(n);
    n++;
}`,
    options: [
      'Prints numbers 1 through 9',
      'Prints only 1',
      'Infinite loop (hangs and prints nothing)',
      'Syntax compilation error'
    ],
    correctIndex: 2,
    explanation: 'Dấu `;` ngay sau `while (n < 10);` tạo thân vòng rỗng nên `n` mãi bằng `1` → lặp vô hạn không bao giờ chạy xuống khối `{ }`!',
    memoryTip: 'Thấy dấu ; ngay sau while(...); → LẶP VÔ HẠN (infinite loop)!'
  },
  {
    id: 'c4-q9',
    chapter: 4,
    difficulty: 'medium',
    source: 'Lecture 4 – Slide 29',
    question: 'Why is repeated string concatenation (`s2 = s2 + ch;`) inside a loop considered inefficient?',
    options: [
      '+ cannot concatenate a char to a String',
      'Each concatenation creates a brand-new String object, which is computationally expensive',
      'Loops cannot index into Strings',
      'Strings are capped at 256 characters'
    ],
    correctIndex: 1,
    explanation: 'Mỗi lần cộng tạo 1 đối tượng `String` mới trên bộ nhớ, tốn CPU & RAM (nên Ch 7 dùng `StringBuilder`).',
    memoryTip: 'Cộng String trong loop tạo nhiều object → chậm → dùng StringBuilder!'
  },
  {
    id: 'c4-q10',
    chapter: 4,
    difficulty: 'medium',
    source: 'Lecture 4 – Slide 35–37',
    question: 'Which statement is TRUE regarding `for` loop comma syntax and Newton\'s square root approximation?',
    options: [
      'A for loop can initialize only 1 variable',
      'A for loop allows multiple comma-separated init/update statements; Newton\'s method updates `s = (s + n / s) / 2` until `prev_s == s`',
      'Newton\'s method always runs exactly 10 iterations',
      'Newton\'s method requires calling Math.sqrt()'
    ],
    correctIndex: 1,
    explanation: 'Slide 35: `for (n = 1, product = 1; ...)` hợp lệ. Slide 37: Newton lặp `s = (s + n / s) / 2` cho đến khi `prev_s == s`.',
    memoryTip: 'Newton sqrt: s = (s + n / s) / 2 lặp do-while tới khi không đổi.'
  },

  // ==================== CHAPTER 5 (10 questions) ====================
  {
    id: 'c5-q1',
    chapter: 5,
    difficulty: 'trap',
    source: 'Lecture 5 – Slide 10–13',
    question: 'What is the output of this `switch` statement WITHOUT `break` statements?',
    code: `int n = 2;
switch (n) {
    case 1: System.out.print("1st ");
    case 2: System.out.print("2nd ");
    case 3: System.out.print("3rd ");
    default: System.out.print(n + "th");
}`,
    options: ['2nd', '1st 2nd 3rd 2th', '2nd 3rd 2th', '2nd 3rd'],
    correctIndex: 2,
    explanation: '`case 2` khớp và bật công tắc, từ đó mọi lệnh phía sau (`case 3` và `default`) đều chạy xuyên suốt vì thiếu `break` → `2nd 3rd 2th`.',
    memoryTip: 'switch thiếu break = fall-through (chạy tuốt từ case khớp xuống hết default!).'
  },
  {
    id: 'c5-q2',
    chapter: 5,
    difficulty: 'medium',
    source: 'Lecture 5 – Slide 38',
    question: 'In Lecture 5\'s `isVowel(char c)` example, which characters are treated as vowels?',
    options: ['a, e, i, o, u', 'a, e, i, o, u, y', 'a, e, i, o, u, w, y', 'Uppercase A, E, I, O, U only'],
    correctIndex: 1,
    explanation: 'Slide 38–39 định nghĩa rõ nguyên âm gồm 6 chữ: `a, e, i, o, u, y`.',
    memoryTip: 'Slide HANU tính cả chữ y trong isVowel: a, e, i, o, u, y.'
  },
  {
    id: 'c5-q3',
    chapter: 5,
    difficulty: 'trap',
    source: 'Lecture 5 – Slide 26–28',
    question: 'Which method invocation is INCORRECT (misusing static vs. non-static)?',
    options: [
      'double r = Math.sqrt(16);',
      'int n = Integer.parseInt("42");',
      'int x = Scanner.nextInt();',
      'char c = "Hello".charAt(0);'
    ],
    correctIndex: 2,
    explanation: '`nextInt()` là non-static method, phải gọi trên instance `sc.nextInt()`, không gọi qua tên lớp `Scanner.nextInt()`.',
    memoryTip: 'Math/Integer = static (gọi tên Lớp); Scanner/String = non-static (gọi tên biến).'
  },
  {
    id: 'c5-q4',
    chapter: 5,
    difficulty: 'medium',
    source: 'Lecture 5 – Slide 28',
    question: 'Inside the `main` method (which is `static`), which methods of the same class can be called directly by name without creating an object?',
    options: [
      'Both static and non-static methods',
      'Only other static methods',
      'Only non-static methods',
      'No other methods'
    ],
    correctIndex: 1,
    explanation: 'Trong ngữ cảnh `static` (`main`), chỉ gọi trực tiếp được các thành viên `static` khác cùng lớp.',
    memoryTip: 'static chỉ gọi trực tiếp được static!'
  },
  {
    id: 'c5-q5',
    chapter: 5,
    difficulty: 'trap',
    source: 'Lecture 5 – Slide 32–33',
    question: 'Which statement is TRUE about the `return` statement inside a `void` method?',
    options: [
      'The keyword return is completely forbidden in void methods',
      'A void method cannot return a value, but may use an empty `return;` to exit early; code after return causes an unreachable statement error',
      'A void method must end with `return null;`',
      'Statements placed after `return;` still run before exiting'
    ],
    correctIndex: 1,
    explanation: 'Hàm `void` được viết `return;` rỗng để kết thúc sớm; lệnh đứng ngay sau `return` cùng luồng sẽ bị lỗi biên dịch unreachable.',
    memoryTip: 'void + `return;` rỗng = HỢP LỆ | lệnh sau return = lỗi unreachable.'
  },
  {
    id: 'c5-q6',
    chapter: 5,
    difficulty: 'medium',
    source: 'Lecture 5 – Slide 34',
    question: 'What value does `gcd(12, 18)` return?',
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
    explanation: 'Thuật toán Euclid tìm ước chung lớn nhất: `(12,18) → (18,12) → (12,6) → (6,0)` → trả về `6`.',
    memoryTip: 'gcd = Ước chung lớn nhất: ƯCLN(12, 18) = 6.'
  },
  {
    id: 'c5-q7',
    chapter: 5,
    difficulty: 'medium',
    source: 'Lecture 5 – Slide 41–42',
    question: 'Using ASCII codes (`\'A\' = 65`, `\'a\' = 97`), which expression converts an uppercase `char c` to lowercase?',
    options: ['(char) (c - 32)', '(char) (c + 32)', '(char) (c + 26)', '(int) (c + 32)'],
    correctIndex: 1,
    explanation: 'Chữ thường có mã ASCII lớn hơn chữ hoa đúng `32` (`97 - 65`) → `(char)(c + 32)`.',
    memoryTip: 'Hoa → thường: + 32 | Thường → hoa: - 32 (nhớ ép (char)).'
  },
  {
    id: 'c5-q8',
    chapter: 5,
    difficulty: 'basic',
    source: 'Lecture 5 – Slide 40',
    question: 'In Lecture 5\'s custom `sqrt(double x)` method, what does it return if `x < 0`?',
    options: ['-1', '0', 'Double.NaN', 'null'],
    correctIndex: 2,
    explanation: 'Slide 40: nếu `x < 0`, in thông báo lỗi và `return Double.NaN;` (Not a Number).',
    memoryTip: 'sqrt số âm → Double.NaN.'
  },
  {
    id: 'c5-q9',
    chapter: 5,
    difficulty: 'medium',
    source: 'Tutorial 5 – Activity 1',
    question: 'What is the binary representation of decimal integer `75`?',
    options: ['1101001', '1001011', '1010011', '1001101'],
    correctIndex: 1,
    explanation: '`75 = 64 + 8 + 2 + 1 = 1001011` (khớp bảng chia 2 ở Tutorial 5).',
    memoryTip: 'Chia 2 lấy dư liên tiếp rồi đọc phần dư từ DƯỚI LÊN (phải sang trái).'
  },
  {
    id: 'c5-q10',
    chapter: 5,
    difficulty: 'medium',
    source: 'Tutorial 5 – Activity 2',
    question: 'After calling `shiftArrayLeft` (rotate left by 1) on `{10, 20, 30, 40}`, what is the resulting array?',
    options: ['{40, 10, 20, 30}', '{20, 30, 40, 10}', '{40, 30, 20, 10}', '{20, 30, 40, 0}'],
    correctIndex: 1,
    explanation: 'Phần tử đầu (`10`) đưa ra cuối, các phần tử còn lại dịch trái 1 ô → `{20, 30, 40, 10}`.',
    memoryTip: 'Shift left: lưu arr[0], kéo i=i+1, đặt arr[0] vào cuối.'
  },

  // ==================== CHAPTER 6 (10 questions) ====================
  {
    id: 'c6-q1',
    chapter: 6,
    difficulty: 'basic',
    source: 'Lecture 6 – Slide 4 & 14',
    question: 'Which statement is TRUE about Classes, Objects, and `main` in Java?',
    options: [
      'Object and Instance mean completely different things in Java',
      'Object = Instance; `main` belongs to the static context and is separate from non-static fields/methods even when inside the same class',
      'A class cannot have an array of its own type as a field',
      'A `public class Baby` can be saved in `MyBaby.java`'
    ],
    correctIndex: 1,
    explanation: 'Slide 4 & 14: Object = Instance; file tên phải trùng public class (`Baby.java`); `main` là static context.',
    memoryTip: 'public class Name ⇔ file Name.java; Object = Instance.'
  },
  {
    id: 'c6-q2',
    chapter: 6,
    difficulty: 'trap',
    source: 'Lecture 6 – Slide 18–19',
    question: 'Which statement about Java Constructors is FALSE?',
    options: [
      'A constructor name must match the class name',
      'A constructor has NO return type (not even void)',
      'A constructor MUST declare `void` as its return type',
      'A class can have more than one constructor'
    ],
    correctIndex: 2,
    explanation: 'Constructor TUYỆT ĐỐI không có kiểu trả về; thêm `void` biến nó thành method thường!',
    memoryTip: 'Constructor = trùng tên Class + KHÔNG CÓ kiểu trả về (cấm viết void!).'
  },
  {
    id: 'c6-q3',
    chapter: 6,
    difficulty: 'basic',
    source: 'Lecture 6 – Slide 17',
    question: 'Direct field access from another class (`myBaby.name = "Alex";`) does NOT work when the field is declared:',
    options: ['public', 'default (same package)', 'private', 'static public'],
    correctIndex: 2,
    explanation: 'Truy cập trực tiếp chỉ hoạt động với `public` hoặc `default` (cùng package), KHÔNG dùng được với `private`.',
    memoryTip: 'private = chỉ dùng bên trong chính class đó.'
  },
  {
    id: 'c6-q4',
    chapter: 6,
    difficulty: 'trap',
    source: 'Lecture 6 – Slide 28–31',
    question: 'What is the output of the following code?',
    code: `Baby b1 = new Baby("Timmy", true);
Baby b2 = new Baby("Mary", false);
b1 = b2;
b1.name = "Alex";
System.out.println(b2.name);`,
    options: ['Mary', 'Timmy', 'Alex', 'null'],
    correctIndex: 2,
    explanation: '`b1 = b2` sao chép địa chỉ tham chiếu → cả hai cùng trỏ 1 object → đổi `b1.name` làm `b2.name` cũng thành `"Alex"`.',
    memoryTip: 'Gán object `b1 = b2` = 2 biến trỏ chung 1 đối tượng (sửa 1 là sửa cả 2!).'
  },
  {
    id: 'c6-q5',
    chapter: 6,
    difficulty: 'trap',
    source: 'Lecture 6 – Slide 28–29',
    question: 'Given `Baby t1 = new Baby("Timmy", true); Baby t2 = new Baby("Timmy", true);`, what is `t1 == t2`?',
    options: [
      'true because both have the same field values',
      'false because == compares references (memory addresses) and each `new` creates a separate object',
      'Compilation error',
      'true only if name is final'
    ],
    correctIndex: 1,
    explanation: 'Mỗi từ khóa `new` cấp phát vùng nhớ riêng biệt → `t1 == t2` so địa chỉ nên trả `false`.',
    memoryTip: '2 lần gọi `new` → 2 địa chỉ khác nhau → `==` luôn FALSE.'
  },
  {
    id: 'c6-q6',
    chapter: 6,
    difficulty: 'medium',
    source: 'Lecture 6 – Slide 32–33',
    question: 'Class `Baby` has `static int babiesMade = 0;` and increments `babiesMade++` inside its constructor. After creating 3 `Baby` instances, what is `Baby.babiesMade`?',
    options: ['0', '1', '3', 'Compilation error'],
    correctIndex: 2,
    explanation: 'Trường `static` thuộc về cả class và dùng chung cho mọi đối tượng → tạo 3 instance thì tăng 3 lần thành `3`.',
    memoryTip: 'static field = biến dùng chung toàn class (đếm số object tạo ra).'
  },
  {
    id: 'c6-q7',
    chapter: 6,
    difficulty: 'basic',
    source: 'Lecture 6 – Slide 35–36',
    question: 'What does the `this` keyword refer to inside a constructor or non-static method?',
    options: [
      'The superclass',
      'The current instance (object) on which the method/constructor is invoked',
      'A newly created copy of the object',
      'The static context'
    ],
    correctIndex: 1,
    explanation: '`this` trỏ đến đối tượng hiện tại (current instance), giúp phân biệt thuộc tính với tham số trùng tên.',
    memoryTip: 'this = chính đối tượng đang gọi hàm này.'
  },
  {
    id: 'c6-q8',
    chapter: 6,
    difficulty: 'medium',
    source: 'Lecture 6 – Slide 34 & Tutorial 6',
    question: 'Using `BankAccount` from Lecture 6 (`transactions = 1` in constructor; `monthlyFee()` calls `this.withdraw(10)`), what is printed?',
    code: `BankAccount acc = new BankAccount(500);
acc.deposit(100);
acc.monthlyFee();
System.out.println(acc.balance + " / " + acc.transactions);`,
    options: ['590.0 / 2', '590.0 / 3', '600.0 / 3', '590.0 / 4'],
    correctIndex: 1,
    explanation: 'Khởi tạo: 500 (tx=1) → deposit(100): 600 (tx=2) → monthlyFee() gọi withdraw(10): 590 (tx=3).',
    memoryTip: 'Constructor BankAccount khởi tạo sẵn transactions = 1 (đừng đếm từ 0!).'
  },
  {
    id: 'c6-q9',
    chapter: 6,
    difficulty: 'basic',
    source: 'Lecture 6 – Slide 37',
    question: 'Which wildcard statement imports ALL classes from the `java.util` package?',
    options: ['import java.util.all;', 'import java.util.*;', 'include java.util.*;', 'using java.util;'],
    correctIndex: 1,
    explanation: 'Wildcard `*`: `import java.util.*;`.',
    memoryTip: 'Import tất cả trong package = dấu sao `.*`.'
  },
  {
    id: 'c6-q10',
    chapter: 6,
    difficulty: 'medium',
    source: 'Tutorial 6 – Activity 4',
    question: 'In Tutorial 6\'s custom dynamic `List` backed by `int[] els`, how must `add(int val)` grow the array?',
    options: [
      'Increment `els.length++` directly',
      'Allocate a new array of length `els.length + 1`, copy all existing elements, place `val` at the end, and assign `els = newArr`',
      'Call `els.push(val)`',
      'Only increment `size++`'
    ],
    correctIndex: 1,
    explanation: 'Mảng Java có kích thước cố định nên phải cấp mảng mới lớn hơn 1 phần tử, copy dữ liệu cũ sang rồi thay thế tham chiếu `els`.',
    memoryTip: 'Mảng Java cố định size → muốn thêm/xóa phải `new` mảng mới rồi copy sang.'
  }
];
