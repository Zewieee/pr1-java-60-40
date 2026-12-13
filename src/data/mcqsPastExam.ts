import { McqQuestion } from '../types';

/**
 * Real HANU PR1 Past Exam questions imported & verified from user-provided PDF (pr1 midterm daaa.pdf)
 */
export const MCQS_PAST_EXAM: McqQuestion[] = [
  {
    id: 'pe-01',
    chapter: 4,
    difficulty: 'trap',
    source: 'HANU Past Exam – Q1',
    isPastExam: true,
    question: 'Which of these is most suitable to fill in the blank to print out odd elements?',
    code: `int[] numbers = new int[]{1, 2, 3, 4, 5};
// print out odd elements
for (int i = 0; i < numbers.length; i++) {
    if (______) {
        System.out.println(numbers[i]);
    }
}`,
    options: [
      'i % 2 == 0',
      'numbers[i] % 2 == 0',
      'numbers[i] % 2 == 1',
      'i % 2 != 0'
    ],
    correctIndex: 2,
    explanation: 'Đề yêu cầu in các PHẦN TỬ LẺ (odd elements) nên phải kiểm tra giá trị phần tử `numbers[i] % 2 == 1`, KHÔNG kiểm tra chỉ số `i` (`i % 2 != 0` chỉ kiểm tra vị trí lẻ!).',
    memoryTip: 'Odd element = numbers[i] % 2 == 1 (đừng nhầm sang chỉ số i!).'
  },
  {
    id: 'pe-02',
    chapter: 2,
    difficulty: 'trap',
    source: 'HANU Past Exam – Q2',
    isPastExam: true,
    question: 'What is the output of the following code?',
    code: `String s1 = "Hello";
String s2 = "Hello";
System.out.println(s1.equals(s2));
System.out.println(s1 == s2);`,
    options: ['false true', 'false false', 'true true', 'true false'],
    correctIndex: 2,
    explanation: 'Cả `s1` và `s2` đều gán trực tiếp String literal `"Hello"` nên Java dùng chung 1 vùng nhớ (String Pool) → cả `equals` lẫn `==` đều trả `true`! (Chỉ khi dùng `new String("Hello")` hoặc nhập từ `Scanner` thì `==` mới ra `false`).',
    memoryTip: '2 literal giống nhau ("Hello") → == là TRUE; có new String() hoặc Scanner → == là FALSE!'
  },
  {
    id: 'pe-03',
    chapter: 1,
    difficulty: 'basic',
    source: 'HANU Past Exam – Q3',
    isPastExam: true,
    question: 'Which component is used to compile, debug and execute Java programs?',
    options: ['JIT', 'JRE', 'JVM', 'JDK'],
    correctIndex: 3,
    explanation: '**JDK** (Java Development Kit) chứa đầy đủ trình biên dịch (`javac`), debugger và môi trường chạy (JRE + JVM).',
    memoryTip: 'JDK = Đầy đủ (Compile + Debug + Run); JRE = Runtime Environment; JVM = chạy bytecode.'
  },
  {
    id: 'pe-04',
    chapter: 1,
    difficulty: 'trap',
    source: 'HANU Past Exam – Q4',
    isPastExam: true,
    question: 'What is the output of the following code?',
    code: `int[] x = {120, 200, 016};
for (int j : x) System.out.print(j + " ");`,
    options: ['120 200 016', '120 200 16', '120 200 14', '80 128 10'],
    correctIndex: 2,
    explanation: 'Số nguyên bắt đầu bằng số `0` trong Java là **hệ bát phân (octal, cơ số 8)**: `016` = `1 × 8 + 6 = 14`! Đây là bẫy siêu kinh điển của đề thi HANU.',
    memoryTip: 'Số int có số 0 đứng đầu = hệ 8 (Octal): 016 = 1*8 + 6 = 14!'
  },
  {
    id: 'pe-05',
    chapter: 4,
    difficulty: 'basic',
    source: 'HANU Past Exam – Q5',
    isPastExam: true,
    question: 'We access data in an Array using ________.',
    options: ['Pointer', 'Index', 'Operator', 'Variable'],
    correctIndex: 1,
    explanation: 'Truy cập phần tử mảng qua chỉ số **Index** (bắt đầu từ 0: `arr[0]`, `arr[1]`...).',
    memoryTip: 'Array → truy cập bằng Index (0 đến length - 1).'
  },
  {
    id: 'pe-06',
    chapter: 4,
    difficulty: 'basic',
    source: 'HANU Past Exam – Q6',
    isPastExam: true,
    question: 'How many times is "Hello World" printed?',
    code: `int i = 0;
while (i < 5) {
    System.out.println("Hello World");
    ++i;
}`,
    options: ['Compilation error', '5', '6', '4'],
    correctIndex: 1,
    explanation: '`i` chạy qua 5 giá trị: `0, 1, 2, 3, 4` (khi `i == 5` thì `5 < 5` sai và dừng) → in đúng **5** lần.',
    memoryTip: '0 đến < N → chạy đúng N lần; 0 đến <= N → chạy N + 1 lần!'
  },
  {
    id: 'pe-07',
    chapter: 8,
    difficulty: 'medium',
    source: 'HANU Past Exam – Q7',
    isPastExam: true,
    question: 'What is the output of the following code?',
    code: `int arr1[] = {1, 2, 3};
int arr2[] = {1, 2, 3};
if (Arrays.equals(arr1, arr2))
    System.out.println("Same");
else
    System.out.println("Not same");`,
    options: ['Same', 'Not same', 'Compilation error', 'Runtime exception'],
    correctIndex: 0,
    explanation: '`Arrays.equals(arr1, arr2)` so sánh **nội dung từng phần tử** của 2 mảng nên trả về `true` → in `"Same"`. (Chú ý: nếu viết `arr1 == arr2` mới in `"Not same"`!).',
    memoryTip: 'Arrays.equals(a, b) so nội dung (Same); a == b so địa chỉ (Not same).'
  },
  {
    id: 'pe-08',
    chapter: 4,
    difficulty: 'trap',
    source: 'HANU Past Exam – Q8 & Set2 Q16',
    isPastExam: true,
    question: 'Which of these is most suitable to fill in the blank?',
    code: `int[] numbers = new int[]{1, 2, 3, 4, 5};
// print out array elements
for (int i = 0; i < _________; i++) {
    System.out.println(numbers[i]);
}`,
    options: ['numbers.size()', 'numbers.length()', 'numbers.length', '6'],
    correctIndex: 2,
    explanation: 'Độ dài mảng dùng thuộc tính `numbers.length` (KHÔNG có `()`). `length()` là của `String`, `size()` là của `ArrayList`/Collection.',
    memoryTip: 'Mảng: .length | String: .length() | ArrayList: .size()'
  },
  {
    id: 'pe-09',
    chapter: 4,
    difficulty: 'basic',
    source: 'HANU Past Exam – Q9',
    isPastExam: true,
    question: 'To declare an array in Java, define the variable type with:',
    options: ['< >', '( )', '[ ]', '{ }'],
    correctIndex: 2,
    explanation: 'Khai báo mảng dùng cặp ngoặc vuông `[ ]` (ví dụ `int[] a;` hoặc `String[] names;`). Ngoặc `< >` cho Generic Collection, `{ }` cho khối lệnh / khởi tạo giá trị.',
    memoryTip: 'Array = [ ] (ngoặc vuông) | Generic = < > | Block/Init = { }.'
  },
  {
    id: 'pe-10',
    chapter: 2,
    difficulty: 'trap',
    source: 'HANU Past Exam – Q10',
    isPastExam: true,
    question: 'Which of these is most suitable to fill in the blank?  ______ data = "true";',
    options: ['double', 'String', 'int', 'boolean'],
    correctIndex: 1,
    explanation: '`"true"` nằm trong **dấu ngoặc kép** nên nó là một chuỗi (`String`), KHÔNG phải giá trị `boolean` (`true` không ngoặc kép)!',
    memoryTip: 'Cứ có ngoặc kép "..." là String (kể cả "true" hay "123")!'
  },
  {
    id: 'pe-11',
    chapter: 2,
    difficulty: 'trap',
    source: 'HANU Past Exam – Q11',
    isPastExam: true,
    question: 'Which of these is most suitable to fill in the blank?',
    code: `if (score < 5) {
    return "Fail";
} else if (______) {
    return "Pass";
}`,
    options: [
      'score > 5',
      '5 <= score <= 10',
      '5 <= score && score <= 10',
      'score <= 10 && score > 10'
    ],
    correctIndex: 2,
    explanation: 'Java KHÔNG cho viết gộp bất đẳng thức kép `5 <= score <= 10` như toán học; phải tách thành hai điều kiện nối bằng `&&`: `5 <= score && score <= 10`.',
    memoryTip: 'Java cấm a <= x <= b → luôn tách thành a <= x && x <= b!'
  },
  {
    id: 'pe-12',
    chapter: 5,
    difficulty: 'basic',
    source: 'HANU Past Exam – Q12 & Set2 Q20',
    isPastExam: true,
    question: 'Which of these is the correct output of the code below?',
    code: `String state = "ON";
switch (state) {
    case "ON":
        System.out.println("Shut down");
        break;
    case "OFF":
        System.out.println("Start up");
        break;
}`,
    options: ['Start up', 'Shut down Start up', 'Shut down', 'Compilation error'],
    correctIndex: 2,
    explanation: '`state` bằng `"ON"` khớp `case "ON":` → in `"Shut down"` rồi gặp `break;` thoát ngay khỏi `switch`.',
    memoryTip: 'Nhớ nhìn kỹ có break; hay không — có break thì dừng ngay!'
  },
  {
    id: 'pe-13',
    chapter: 4,
    difficulty: 'medium',
    source: 'HANU Past Exam – Q13',
    isPastExam: true,
    question: 'What will be the output of the following Java code?',
    code: `int arr[][] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
int sum = 0;
for (int i = 0; i < 3; ++i)
    for (int j = 0; j < 3; ++j)
        sum = sum + arr[i][j];
System.out.print(sum / 5);`,
    options: ['10', '9', '11', '8'],
    correctIndex: 1,
    explanation: 'Tổng 9 số từ 1 đến 9 là `1+2+3+4+5+6+7+8+9 = 45`. Sau đó `sum / 5 = 45 / 5 = 9`.',
    memoryTip: 'Tổng 1..9 = 45 (mẹo: 9 * 10 / 2 = 45) → 45 / 5 = 9.'
  },
  {
    id: 'pe-14',
    chapter: 2,
    difficulty: 'basic',
    source: 'HANU Past Exam – Q14',
    isPastExam: true,
    question: 'Which of the following is NOT a decision control statement?',
    options: ['switch', 'do...while', 'if...else', 'if'],
    correctIndex: 1,
    explanation: '`if`, `if...else`, `switch` là câu lệnh rẽ nhánh (decision control); còn `do...while` là câu lệnh vòng lặp (loop).',
    memoryTip: 'Decision = if / if-else / switch | Loop = for / while / do-while.'
  },
  {
    id: 'pe-15',
    chapter: 2,
    difficulty: 'trap',
    source: 'HANU Past Exam – Q15',
    isPastExam: true,
    question: 'What is the output of the following code?',
    code: `String str = "I LOVE JAVA";
System.out.println(str.length());`,
    options: ['12', '10', '9', '11'],
    correctIndex: 3,
    explanation: '`length()` đếm CẢ dấu cách (space)! `"I LOVE JAVA"` gồm: `I`(1) + ` `(2) + `LOVE`(4) + ` `(1) + `JAVA`(4) = 1+1+4+1+4 = **11** ký tự.',
    memoryTip: 'Đếm length() phải ĐẾM CẢ DẤU CÁCH! "I LOVE JAVA" = 1+1+4+1+4 = 11.'
  },
  {
    id: 'pe-16',
    chapter: 7,
    difficulty: 'medium',
    source: 'HANU Past Exam – Q17 & Set2 Q2',
    isPastExam: true,
    question: 'What will be the output of the following Java code?',
    code: `StringBuilder sb = new StringBuilder("Quiz");
sb.reverse();
System.out.println(sb);`,
    options: ['StringBuilder@75b84c92', 'ziuQ', 'Quiz', 'QuizziuQ'],
    correctIndex: 1,
    explanation: '`sb.reverse()` đảo trực tiếp chuỗi bên trong `StringBuilder` (`"Quiz"` → `"ziuQ"`), và `println(sb)` tự gọi `sb.toString()` in ra `ziuQ`.',
    memoryTip: 'StringBuilder.reverse() sửa trực tiếp trên chính sb và có toString() in ra chữ!'
  },
  {
    id: 'pe-17',
    chapter: 4,
    difficulty: 'trap',
    source: 'HANU Past Exam – Q18 & Set2 Q4',
    isPastExam: true,
    question: 'True or False: "The while loop repeats a block of code UNTIL the condition is met."',
    options: [
      'True',
      'It depends on the condition',
      'False (It repeats WHILE the condition is true, not until)',
      'Only true for do...while loops'
    ],
    correctIndex: 2,
    explanation: 'Bẫy từ vựng tiếng Anh! Vòng `while` lặp **TRONG KHI (while / as long as)** điều kiện còn ĐÚNG — không phải lặp *cho đến khi (until)* điều kiện đạt (dừng khi điều kiện SAI!).',
    memoryTip: 'Thấy chữ "until the condition is met" với while → CHỌN FALSE ngay!'
  },
  {
    id: 'pe-18',
    chapter: 1,
    difficulty: 'medium',
    source: 'HANU Past Exam – Q19 & Set2 Q13',
    isPastExam: true,
    question: 'Which provides the runtime environment for Java bytecode to be executed? (Note: check HANU key)',
    options: ['JDK', 'JRE (Java Runtime Environment)', 'JAVAC', 'IDE'],
    correctIndex: 1,
    explanation: 'Theo đáp án đề giữa kỳ HANU Q19: **JRE** (Java Runtime Environment) cung cấp môi trường thực thi (chứa JVM + thư viện chuẩn). Lưu ý nếu đề hỏi thành phần *trực tiếp thực thi* bytecode hoặc không có JRE thì chọn **JVM**; hỏi *compile + debug + execute* thì chọn **JDK**.',
    memoryTip: 'Runtime environment = JRE (nếu đề chỉ hỏi thực thi bytecode = JVM; compile+debug+run = JDK).'
  },
  {
    id: 'pe-19',
    chapter: 2,
    difficulty: 'basic',
    source: 'HANU Past Exam – Q20',
    isPastExam: true,
    question: 'Select the correct statement about "=" and "==" in Java:',
    options: [
      '"==" operator is used for assignment. "=" operator is used for comparison',
      '"=" operator is used for assignment. "==" operator is used for comparison',
      'Both "=" and "==" can be used for assignment',
      'Both "=" and "==" can be used for comparison'
    ],
    correctIndex: 1,
    explanation: 'Một dấu `=` là phép gán (assignment); hai dấu `==` là phép so sánh bằng (comparison).',
    memoryTip: '1 dấu = là GÁN, 2 dấu == là SO SÁNH.'
  },
  {
    id: 'pe-20',
    chapter: 3,
    difficulty: 'trap',
    source: 'HANU Past Exam – Q21',
    isPastExam: true,
    question: 'Which of these is most suitable to fill in the blank?  ______ data = 1f;',
    options: ['String', 'double', 'void', 'int'],
    correctIndex: 1,
    explanation: '`1f` là hằng số `float`. Trong 4 đáp án KHÔNG có `float`, nhưng `float` tự động ép kiểu ngầm định (widening) sang `double` được → chọn **`double`**! (Nếu đáp án có `float` như Set 2 Q17 thì ưu tiên `float`).',
    memoryTip: '1f là float → gán được cho float VÀ double (nhỏ → lớn), KHÔNG gán được cho int/String!'
  },
  {
    id: 'pe-21',
    chapter: 2,
    difficulty: 'basic',
    source: 'HANU Past Exam – Q22 & Q23',
    isPastExam: true,
    question: 'Which of the following is an ILLEGAL `int` literal (and remember: String CANNOT use single quotes)?',
    options: ['1.0', '-2', '15', '0'],
    correctIndex: 0,
    explanation: '`1.0` có dấu thập phân nên là kiểu `double`, không hợp lệ làm `int` literal. (Đồng thời ghi nhớ Q22: `String` bắt buộc dùng nháy kép `"..."`, nháy đơn `\'...\'` chỉ dành cho `char`).',
    memoryTip: 'Có dấu chấm (1.0) → double (cấm gán int). Nháy đơn → char, nháy kép → String.'
  },
  {
    id: 'pe-22',
    chapter: 3,
    difficulty: 'trap',
    source: 'HANU Past Exam – Q25',
    isPastExam: true,
    question: 'Which of these is NOT suitable to fill in the blank?  ______ data = 1l;',
    options: ['float', 'double', 'int', 'long'],
    correctIndex: 2,
    explanation: '`1l` (chữ L thường) là hằng số kiểu `long` (64-bit). Trong Java, `long` tự mở rộng sang `long`, `float`, `double` được nhưng **KHÔNG** tự gán về `int` (32-bit) mà không ép kiểu tường minh!',
    memoryTip: '1l / 1L là long → cấm gán ngầm về int (nhưng gán vào float/double ĐƯỢC!).'
  },
  {
    id: 'pe-23',
    chapter: 5,
    difficulty: 'medium',
    source: 'HANU Past Exam – Q26',
    isPastExam: true,
    question: 'Which `switch` statement does the SAME task as `if (score == 9 || score == 10) { System.out.println("Excellent"); }`?',
    options: [
      'switch (score) { case 9 || 10: System.out.println("Excellent"); break; }',
      'switch (score) { case 9: case 10: System.out.println("Excellent"); break; }',
      'switch (score) { case 9: break; case 10: System.out.println("Excellent"); }',
      'switch (score) { case 9 && 10: System.out.println("Excellent"); break; }'
    ],
    correctIndex: 1,
    explanation: 'Java không cho viết `case 9 || 10:`. Phải tận dụng cơ chế fall-through viết `case 9:` (không break) rồi tới `case 10: System.out.println("Excellent"); break;`.',
    memoryTip: 'Gộp nhiều case trong switch: xếp chồng `case 9: case 10:` (không dùng || trong case!).'
  },
  {
    id: 'pe-24',
    chapter: 2,
    difficulty: 'trap',
    source: 'HANU Past Exam – Q27',
    isPastExam: true,
    question: 'What is the output of the following code?',
    code: `String str = "I LOVE JAVA";
System.out.println(str.charAt(4));`,
    options: ['L', 'O', 'E', 'V'],
    correctIndex: 3,
    explanation: 'Đếm chỉ số từ 0 (NHỚ ĐẾM CẢ DẤU CÁCH): `0:\'I\'`, `1:\' \'`, `2:\'L\'`, `3:\'O\'`, **`4:\'V\'`**, `5:\'E\'` → kết quả là **`V`**!',
    memoryTip: 'charAt luôn bắt đầu từ 0 và tính cả khoảng trắng: 0=I, 1=space, 2=L, 3=O, 4=V!'
  },
  {
    id: 'pe-25',
    chapter: 3,
    difficulty: 'trap',
    source: 'HANU Past Exam – Q28',
    isPastExam: true,
    question: 'What is the output of the following code?',
    code: `int x = 17, a, b;
a = x++;
b = ++x;
System.out.println("x=" + x + " a=" + a);
System.out.println("x=" + x + " b=" + b);`,
    options: [
      'x=19 a=17 (newline) x=19 b=19',
      'x=17 a=17 (newline) x=19 b=19',
      'x=18 a=17 (newline) x=19 b=18',
      'x=19 a=18 (newline) x=19 b=19'
    ],
    correctIndex: 0,
    explanation: '`a = x++` → `a = 17`, `x` lên `18`. Tiếp `b = ++x` → `x` lên `19` rồi `b = 19`. Khi in ra cả 2 dòng, `x` đã là `19` → `x=19 a=17` và `x=19 b=19`!',
    memoryTip: 'Cả 2 lệnh println nằm SAU cùng nên x ở dòng 1 CŨNG in giá trị cuối cùng là 19!'
  },
  {
    id: 'pe-26',
    chapter: 3,
    difficulty: 'trap',
    source: 'HANU Past Exam – Q30',
    isPastExam: true,
    question: 'Which of these is the correct output of the code below?',
    code: `int i = 5;
System.out.println(i++);`,
    options: ['Compilation error', '4', '5', '6'],
    correctIndex: 2,
    explanation: '`i++` (postfix) trả về giá trị CŨ `5` cho `println` in ra trước, sau đó mới tăng `i` lên `6`.',
    memoryTip: 'println(i++) in GIÁ TRỊ CŨ (5); println(++i) in GIÁ TRỊ MỚI (6).'
  },
  {
    id: 'pe-27',
    chapter: 2,
    difficulty: 'trap',
    source: 'HANU Past Exam – Set 2 Q1',
    isPastExam: true,
    question: 'What is the correct path of the `Scanner` class?',
    options: [
      'java.lang.Scanner',
      'java.util.Scanner',
      'java.until.Scanner',
      'java.io.Scanner'
    ],
    correctIndex: 1,
    explanation: 'Đường dẫn đúng là `java.util.Scanner`. Cẩn thận bẫy chính tả **`java.until.Scanner`** (thừa chữ `n`)!',
    memoryTip: 'util (utility) KHÔNG có chữ n — nhìn kỹ tránh bẫy java.until!'
  },
  {
    id: 'pe-28',
    chapter: 3,
    difficulty: 'trap',
    source: 'HANU Past Exam – Set 2 Q3',
    isPastExam: true,
    question: 'How many times is "Hello World" printed?',
    code: `for (int i = 0; i <= 5; i++) {
    System.out.println("Hello World");
}`,
    options: ['5', '6', '4', 'Compilation error'],
    correctIndex: 1,
    explanation: 'Có dấu bằng `<= 5`: `i` chạy qua `0, 1, 2, 3, 4, 5` → tổng cộng **6** lần!',
    memoryTip: 'i = 0; i <= 5 → đếm luôn cả 0 và 5 → 5 - 0 + 1 = 6 lần!'
  },
  {
    id: 'pe-29',
    chapter: 6,
    difficulty: 'trap',
    source: 'HANU Past Exam – Set 2 Q5',
    isPastExam: true,
    question: 'When you pass an array to a method in Java, the method receives ______ of the array.',
    options: ['A copy', 'The reference', 'The length', 'The first element'],
    correctIndex: 1,
    explanation: 'Mảng trong Java là kiểu tham chiếu (Reference type). Khi truyền mảng vào phương thức, phương thức nhận **tham chiếu (reference)** trỏ tới mảng gốc (nên sửa phần tử trong hàm sẽ làm thay đổi mảng gốc!).',
    memoryTip: 'Array & Object truyền vào hàm → nhận REFERENCE (địa chỉ), KHÔNG phải bản copy!'
  },
  {
    id: 'pe-30',
    chapter: 2,
    difficulty: 'trap',
    source: 'HANU Past Exam – Set 2 Q6',
    isPastExam: true,
    question: 'Which of these is suitable to fill in the blank to print uppercase?',
    code: `String name = "I love FIT";
System.out.println(______);`,
    options: [
      'name.toUpper()',
      'String.toUpper(name)',
      'String.toUpperCase(name)',
      'name.toUpperCase()'
    ],
    correctIndex: 3,
    explanation: '`toUpperCase()` là phương thức **non-static** của `String`, phải gọi trên đối tượng `name`: `name.toUpperCase()`.',
    memoryTip: 'Viết đầy đủ toUpperCase() / toLowerCase() và gọi trên biến chuỗi (non-static).'
  },
  {
    id: 'pe-31',
    chapter: 1,
    difficulty: 'basic',
    source: 'HANU Past Exam – Set 2 Q8',
    isPastExam: true,
    question: 'What is the extension of compiled Java code?',
    options: ['.class', '.bin', '.byte', '.java'],
    correctIndex: 0,
    explanation: 'Mã nguồn là `.java`, sau khi biên dịch bằng `javac` sinh ra tệp bytecode có đuôi **`.class`**.',
    memoryTip: 'Source = .java → javac → Compiled bytecode = .class.'
  },
  {
    id: 'pe-32',
    chapter: 3,
    difficulty: 'basic',
    source: 'HANU Past Exam – Set 2 Q10',
    isPastExam: true,
    question: 'Which automatic (implicit) type conversion is NOT possible in Java?',
    options: ['byte to int', 'short to int', 'long to int', 'int to long'],
    correctIndex: 2,
    explanation: 'Ép kiểu ngầm định chỉ đi từ nhỏ → lớn (`byte → short → int → long → float → double`). Chiều `long (64-bit) → int (32-bit)` bị thu hẹp nên KHÔNG tự động chuyển được.',
    memoryTip: 'Thang tự động: byte → short → int → long → float → double. Đi ngược lại phải ép (type)!'
  },
  {
    id: 'pe-33',
    chapter: 5,
    difficulty: 'basic',
    source: 'HANU Past Exam – Set 2 Q11',
    isPastExam: true,
    question: 'What is the value of `z` in `double z = Math.pow(2.0, 3.0);`?',
    options: ['9.0', '4.0', '2.0', '8.0'],
    correctIndex: 3,
    explanation: '`Math.pow(a, b)` tính `a^b` (trả về `double`) → `2.0^3.0 = 8.0`.',
    memoryTip: 'Math.pow(cơ_số, số_mũ) = cơ_số ^ số_mũ (luôn trả về double!).'
  },
  {
    id: 'pe-34',
    chapter: 4,
    difficulty: 'trap',
    source: 'HANU Past Exam – Set 2 Q12',
    isPastExam: true,
    question: 'What is the output of the following code?',
    code: `char arr[] = new char[5];
for (int i = 0; i < 5; i++) {
    arr[i] = 'i';
    System.out.print(arr[i]);
}`,
    options: ['ijklm', '12345', '01234', 'iiiii'],
    correctIndex: 3,
    explanation: '`' + "'i'" + '` có dấu nháy đơn là **ký tự chữ cái i**, KHÔNG phải biến đếm `i`! Vòng lặp chạy 5 lần gán và in đúng 5 chữ `i` → **`iiiii`**.',
    memoryTip: 'Thấy dấu nháy đơn \'i\' là chữ i cố định, không tăng theo biến i!'
  },
  {
    id: 'pe-35',
    chapter: 1,
    difficulty: 'trap',
    source: 'HANU Past Exam – Set 2 Q18',
    isPastExam: true,
    question: 'Which of these is NOT a primitive data type in Java?',
    options: ['int', 'boolean', 'void', 'double'],
    correctIndex: 2,
    explanation: '8 kiểu primitive là `boolean, byte, short, int, long, float, double, char`. **`void`** là từ khóa chỉ phương thức không trả về giá trị, KHÔNG phải kiểu primitive (và `String` cũng KHÔNG phải primitive!).',
    memoryTip: '8 primitive: boolean, char, byte, short, int, long, float, double (KHÔNG có void, KHÔNG có String!).'
  },
  {
    id: 'pe-36',
    chapter: 3,
    difficulty: 'trap',
    source: 'HANU Past Exam – Set 2 Q19',
    isPastExam: true,
    question: 'True or False: "We can leave a section of a `for` loop header empty (e.g., `for (; i < 10; )` or `for (;;)`)."',
    options: [
      'False — all 3 parts are mandatory',
      'True — any or all 3 parts can be omitted as long as the two semicolons remain',
      'False — only the update part can be empty',
      'Only allowed in while loops'
    ],
    correctIndex: 1,
    explanation: 'Cả 3 phần (init, condition, update) trong tiêu đề `for (...; ...; ...)` đều có thể để trống miễn giữ đúng 2 dấu chấm phẩy (`;`). Ví dụ `for (;;)` tạo vòng lặp vô hạn giống `while (true)`.',
    memoryTip: 'for (;;) hợp lệ 100% — chỉ bắt buộc giữ đủ 2 dấu chấm phẩy ; ;'
  }
];
