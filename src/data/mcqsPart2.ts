import { McqQuestion } from '../types';

export const MCQS_PART_2: McqQuestion[] = [
  // ==================== CHAPTER 7 (10 questions) ====================
  {
    id: 'c7-q1',
    chapter: 7,
    difficulty: 'basic',
    source: 'Lecture 7 – Slide 7–10 & 18',
    question: 'Which statement is TRUE about Java Exceptions?',
    options: [
      'Any exception always terminates the program immediately',
      'An uncaught exception stops the program, whereas a caught exception (try...catch) lets the program recover and continue',
      'Programmers cannot create or throw their own Exception objects',
      'The catch block always executes even when no exception is thrown'
    ],
    correctIndex: 1,
    explanation: 'Uncaught Exception làm dừng chương trình; bắt bằng `try...catch` giúp chạy phương án dự phòng ("Plan B") và tiếp tục chạy.',
    memoryTip: 'Uncaught = crash | Caught (try-catch) = xử lý tiếp được.'
  },
  {
    id: 'c7-q2',
    chapter: 7,
    difficulty: 'trap',
    source: 'Lecture 7 – Slide 12–13',
    question: 'In a `while (!gotIt)` loop reading `sc.nextInt()` inside `try...catch`, what happens if you OMIT `sc.nextLine();` inside `catch` and the user enters `"abc"`?',
    options: [
      'Java automatically converts "abc" to 0 and exits the loop',
      'An infinite loop occurs because "abc" stays in the input buffer and keeps throwing InputMismatchException forever',
      'Compilation error: missing sc.nextLine()',
      'The loop pauses normally and waits for a new number'
    ],
    correctIndex: 1,
    explanation: 'Token lỗi `"abc"` vẫn kẹt trong bộ đệm nhập; thiếu `sc.nextLine()` để xả buffer sẽ gây vòng lặp vô hạn!',
    memoryTip: 'catch lỗi Scanner trong vòng lặp → BẮT BUỘC có `sc.nextLine();` để xả buffer!'
  },
  {
    id: 'c7-q3',
    chapter: 7,
    difficulty: 'basic',
    source: 'Lecture 7 – Slide 16–17',
    question: 'Which statement correctly throws a new Exception with the message `"Negative number"`?',
    options: [
      'throws Exception("Negative number");',
      'throw new Exception("Negative number");',
      'raise new Exception("Negative number");',
      'catch new Exception("Negative number");'
    ],
    correctIndex: 1,
    explanation: 'Dùng `throw new Exception("...");` (số ít `throw` trong thân hàm; `throws` chỉ dùng ở tiêu đề hàm).',
    memoryTip: 'Ném lỗi trong hàm = `throw new ...` (không s) | Khai báo đầu hàm = `throws` (có s).'
  },
  {
    id: 'c7-q4',
    chapter: 7,
    difficulty: 'trap',
    source: 'Lecture 7 – Slide 21–22',
    question: 'Which pair of method declarations in the same class is INVALID method overloading?',
    options: [
      'public static long abs(long x)  and  public static float abs(float x)',
      'public int sum(int a, int b)  and  public int sum(int a, int b, int c)',
      'public double add(int a, int b)  and  public int add(int x, int y)',
      'public MyClass()  and  public MyClass(int a1, double a3)'
    ],
    correctIndex: 2,
    explanation: 'Method signature = Tên + Kiểu các tham số (KHÔNG tính kiểu trả về). Cả hai đều là `add(int, int)` nên trùng signature → lỗi biên dịch!',
    memoryTip: 'Overloading: CÙNG tên, KHÁC tham số. Chỉ khác return type = LỖI!'
  },
  {
    id: 'c7-q5',
    chapter: 7,
    difficulty: 'trap',
    source: 'Lecture 7 – Slide 23',
    question: 'A class defines ONLY `abs(long x)` and `abs(float x)`. What happens when calling `abs(10)` (int) and `abs(3.14)` (double)?',
    options: [
      'Both call abs(float)',
      'abs(10) binds to abs(long) via automatic widening; abs(3.14) causes a compilation error (no suitable method)',
      'abs(10) fails to compile; abs(3.14) calls abs(float)',
      'Both fail to compile'
    ],
    correctIndex: 1,
    explanation: '`int` tự mở rộng thành `long` nên `abs(10)` gọi `abs(long)`. Còn `double` lớn hơn cả `long` và `float` nên không tìm thấy overload hợp lệ.',
    memoryTip: 'Overload binding cho phép widening (int→long), KHÔNG cho narrowing (double→float).'
  },
  {
    id: 'c7-q6',
    chapter: 7,
    difficulty: 'trap',
    source: 'Lecture 7 – Slide 38–40',
    question: 'Which snippet compiles WITHOUT a variable scope (`cannot find symbol`) error?',
    options: [
      'for (int i = 0; i < 5; i++) {} System.out.println(i);',
      'if (true) { int score = 1; } else { int score = 0; } System.out.println(score);',
      'int a = 1; { int n = 20; a = a + n; } System.out.println(a);',
      'int a = 1; { int n = 20; a = a + n; } System.out.println(n);'
    ],
    correctIndex: 2,
    explanation: '`a` khai báo bên ngoài `{ }` nên truy cập được sau khối. Các biến `i`, `score`, `n` đều có block scope nên ra ngoài `{ }` là lỗi biên dịch.',
    memoryTip: 'Biến khai báo trong { ... } chết ngay khi gặp dấu } đóng!'
  },
  {
    id: 'c7-q7',
    chapter: 7,
    difficulty: 'basic',
    source: 'Lecture 7 – Slide 28–32',
    question: 'What are the 3 levels of variable scope in Java (as taught in Lecture 7)?',
    options: [
      'Public scope, Private scope, Default scope',
      'Class (global) scope, Method (local) scope, Block scope',
      'File scope, Package scope, Project scope',
      'Primitive scope, Reference scope, Static scope'
    ],
    correctIndex: 1,
    explanation: '3 cấp độ: Class (global) scope → Method (local) scope → Block scope.',
    memoryTip: '3 tầng Scope: Class > Method > Block.'
  },
  {
    id: 'c7-q8',
    chapter: 7,
    difficulty: 'medium',
    source: 'Lecture 7 – Slide 41–42',
    question: 'What is the output of the following `StringBuilder` code?',
    code: `StringBuilder sb = new StringBuilder("Hello");
sb.delete(1, 3);
sb.append("!");
sb.reverse();
System.out.println(sb.toString());`,
    options: ['!olH', '!oH', '!olleH', 'Hlo!'],
    correctIndex: 0,
    explanation: '`"Hello"` → `delete(1, 3)` xóa index 1 (`e`) và 2 (`l`, không gồm 3) còn `"Hlo"` → `append("!")` thành `"Hlo!"` → `reverse()` thành `"!olH"`.',
    memoryTip: 'delete(start, end) cũng KHÔNG gồm end giống hệt substring(start, end)!'
  },
  {
    id: 'c7-q9',
    chapter: 7,
    difficulty: 'medium',
    source: 'Lecture 7 – Slide 31–32',
    question: 'Where can a non-static (instance) global variable declared in a class be accessed directly by name?',
    options: [
      'Inside both static (including main) and non-static methods',
      'ONLY inside non-static methods (cannot be accessed directly from main or static methods)',
      'Only inside for loops',
      'Only from other classes'
    ],
    correctIndex: 1,
    explanation: 'Biến `static` dùng được ở cả static & non-static; biến non-static CHỈ dùng trực tiếp được trong non-static method.',
    memoryTip: 'static method (main) KHÔNG thấy biến non-static của class!'
  },
  {
    id: 'c7-q10',
    chapter: 7,
    difficulty: 'medium',
    source: 'Tutorial 7 – Activity 3',
    question: 'What is the correct base case to prevent infinite recursion in `reverse(String s)`?',
    code: `public static String reverse(String s) {
    if (/* base case */) return s;
    return reverse(s.substring(1)) + s.charAt(0);
}`,
    options: ['s.length() > 1', 's.length() <= 1', 's.length() == 2', 's != null'],
    correctIndex: 1,
    explanation: 'Chuỗi rỗng (`0`) hoặc 1 ký tự (`1`) đảo ngược là chính nó → điều kiện dừng `s.length() <= 1`.',
    memoryTip: 'Đệ quy đảo chuỗi: dừng khi length() <= 1, trả reverse(substring(1)) + charAt(0).'
  },

  // ==================== CHAPTER 8 (10 questions) ====================
  {
    id: 'c8-q1',
    chapter: 8,
    difficulty: 'trap',
    source: 'Lecture 8 – Slide 7 & 14',
    question: 'Which `ArrayList` declaration is VALID in Java?',
    options: [
      'ArrayList<int> nums = new ArrayList<int>();',
      'ArrayList<double> scores = new ArrayList<>();',
      'ArrayList<Integer> nums = new ArrayList<>();',
      'ArrayList<char> chars = new ArrayList<char>();'
    ],
    correctIndex: 2,
    explanation: 'Collection cấm kiểu primitive (`int`, `double`, `char`) → phải dùng Wrapper Class (`Integer`, `Double`, `Character`).',
    memoryTip: 'Trong ngoặc nhọn <...> luôn viết hoa chữ đầu (Wrapper: Integer, Double, Character)!'
  },
  {
    id: 'c8-q2',
    chapter: 8,
    difficulty: 'trap',
    source: 'Lecture 8 – Slide 13',
    question: 'How do you create an INDEPENDENT copy (a new object) of `ArrayList<String> list1`?',
    options: [
      'ArrayList<String> list2 = list1;',
      'ArrayList<String> list2 = new ArrayList<>(list1);',
      'ArrayList<String> list2 = ArrayList.copy(list1);',
      'list2 == list1;'
    ],
    correctIndex: 1,
    explanation: '`list2 = list1` chỉ sao chép tham chiếu. Muốn bản sao độc lập phải dùng `new ArrayList<>(list1)`.',
    memoryTip: 'Copy thật ArrayList = `new ArrayList<>(list1)`.'
  },
  {
    id: 'c8-q3',
    chapter: 8,
    difficulty: 'medium',
    source: 'Lecture 8 – Slide 15 & 19',
    question: 'What is the main advantage of `LinkedList` over `ArrayList` highlighted in Lecture 8?',
    options: [
      'It disallows duplicate elements',
      'It automatically sorts elements in ascending order',
      'Fast insertion/removal at the front (`addFirst`) or middle because it uses linked nodes without shifting elements',
      'It can store primitive int directly without Wrapper classes'
    ],
    correctIndex: 2,
    explanation: '`LinkedList` lưu bằng các node liên kết nên `addFirst()`, `add(i, el)`, `remove(i)` không cần dịch chuyển mảng như `ArrayList`.',
    memoryTip: 'ArrayList = mảng động (get nhanh); LinkedList = node (addFirst / chèn xóa giữa nhanh).'
  },
  {
    id: 'c8-q4',
    chapter: 8,
    difficulty: 'medium',
    source: 'Lecture 8 – Slide 20–23',
    question: 'What is the output of the following `TreeSet` code?',
    code: `TreeSet<Integer> ts = new TreeSet<>();
ts.add(5); ts.add(1); ts.add(3); ts.add(1);
System.out.println(ts);`,
    options: ['[5, 1, 3, 1]', '[5, 1, 3]', '[1, 3, 5]', '[1, 1, 3, 5]'],
    correctIndex: 2,
    explanation: '`Set` bỏ phần tử trùng (`1` giữ 1 lần), và `TreeSet` tự sắp xếp tăng dần → `[1, 3, 5]`.',
    memoryTip: 'Set = KHÔNG trùng | Tree... = TỰ SẮP TĂNG DẦN.'
  },
  {
    id: 'c8-q5',
    chapter: 8,
    difficulty: 'trap',
    source: 'Lecture 8 – Slide 24–30',
    question: 'What is the output of the following `Stack` and `Queue` code?',
    code: `Stack<String> s = new Stack<>();
s.push("A"); s.push("B"); s.push("C");
Queue<String> q = new LinkedList<>();
q.add("A"); q.add("B"); q.add("C");
System.out.println(s.peek() + s.pop() + " - " + q.remove() + q.peek());`,
    options: ['CB - AB', 'CC - AB', 'AA - CC', 'CC - AA'],
    correctIndex: 1,
    explanation: 'Stack (LIFO): `peek()` xem `"C"` (không xóa) + `pop()` lấy `"C"` → `"CC"`. Queue (FIFO): `remove()` lấy `"A"` + `peek()` xem `"B"` → `"AB"`.',
    memoryTip: 'Stack = LIFO (vào sau ra trước), Queue = FIFO (vào trước ra trước), peek() KHÔNG XÓA!'
  },
  {
    id: 'c8-q6',
    chapter: 8,
    difficulty: 'medium',
    source: 'Lecture 8 – Slide 32–35',
    question: 'What is the output of the following `HashMap` code?',
    code: `HashMap<String, Integer> m = new HashMap<>();
m.put("A", 1);
m.put("B", 2);
m.put("A", 5);
System.out.println(m.size() + " " + m.get("A"));`,
    options: ['3 1', '3 5', '2 1', '2 5'],
    correctIndex: 3,
    explanation: 'Key trong Map là duy nhất; `m.put("A", 5)` ghi đè giá trị của `"A"` thành `5` nên `size()` vẫn là `2`.',
    memoryTip: 'HashMap trùng key → GHI ĐÈ value mới, KHÔNG tăng size.'
  },
  {
    id: 'c8-q7',
    chapter: 8,
    difficulty: 'trap',
    source: 'Lecture 8 – Slide 43',
    question: 'What is printed for `suits[0]`?',
    code: `String[] suits = {"Hearts", "Diamonds", "Clubs", "Spades"};
List<String> list2 = Arrays.asList(suits);
list2.set(0, "AAA");
System.out.println(suits[0]);`,
    options: ['Hearts', 'AAA', 'null', 'UnsupportedOperationException'],
    correctIndex: 1,
    explanation: '`Arrays.asList(suits)` tạo một **view** nối thẳng vào mảng gốc `suits` → sửa `list2.set(0, "AAA")` làm `suits[0]` cũng thành `"AAA"`.',
    memoryTip: 'Arrays.asList(arr) = VIEW gắn vào mảng gốc (sửa 1 đổi cả 2!).'
  },
  {
    id: 'c8-q8',
    chapter: 8,
    difficulty: 'basic',
    source: 'Lecture 8 – Slide 40',
    question: 'What is the difference between `source.toArray()` and `source.toArray(new String[0])` on a `LinkedList<String>`?',
    options: [
      'toArray() returns Object[], whereas toArray(new String[0]) returns String[]',
      'toArray() empties the list, whereas toArray(new String[0]) keeps it intact',
      'toArray(new String[0]) always returns an empty array of length 0',
      'No difference'
    ],
    correctIndex: 0,
    explanation: '`toArray()` trả mảng `Object[]`, còn `toArray(T[] a)` trả đúng kiểu `T[]` (`String[]`).',
    memoryTip: 'toArray() → Object[] | toArray(new String[0]) → String[].'
  },
  {
    id: 'c8-q9',
    chapter: 8,
    difficulty: 'basic',
    source: 'Lecture 8 – Slide 46–49',
    question: 'Which static method on an `enum` (e.g., `Weekday`) returns an array of all its constants?',
    options: ['Weekday.all()', 'Weekday.values()', 'Weekday.toArray()', 'Weekday.constants()'],
    correctIndex: 1,
    explanation: '`Weekday.values()` trả về `Weekday[]` gồm mọi hằng số trong enum.',
    memoryTip: 'Duyệt toàn bộ enum = EnumName.values().'
  },
  {
    id: 'c8-q10',
    chapter: 8,
    difficulty: 'basic',
    source: 'Lecture 8 – Slide 50–51',
    question: 'What does `import static Weekday.*;` allow you to do?',
    options: [
      'Turn every method in your class into static',
      'Use enum constants like `MON` directly without prefixing `Weekday.MON`',
      'Copy Weekday.java into the current folder',
      'Force all variables to be constants'
    ],
    correctIndex: 1,
    explanation: 'Static import cho phép viết trực tiếp `MON` thay vì `Weekday.MON`.',
    memoryTip: 'import static = bỏ được tên Class phía trước hằng/hàm static.'
  },

  // ==================== CHAPTER 9 (10 questions) ====================
  {
    id: 'c9-q1',
    chapter: 9,
    difficulty: 'basic',
    source: 'Lecture 9 – Slide 5',
    question: 'What are the 3 qualities of a "good algorithm" according to Lecture 9?',
    options: [
      'Fast, Short, Object-Oriented',
      'Unambiguous, Executable, Terminating',
      'Compilable, Graphic, Recursive',
      'Static, Public, Final'
    ],
    correctIndex: 1,
    explanation: '3 tính chất bắt buộc: **Unambiguous** (rõ ràng), **Executable** (thực thi được), **Terminating** (dừng được).',
    memoryTip: 'Good algorithm = U-E-T (Unambiguous, Executable, Terminating).'
  },
  {
    id: 'c9-q2',
    chapter: 9,
    difficulty: 'basic',
    source: 'Lecture 9 – Slide 10–12',
    question: 'Which statement about Pseudo-code is FALSE?',
    options: [
      'Pseudo-code is cross-language and can be translated into almost any programming language',
      'Pseudo-code is faster to write than real code or flowcharts',
      'Pseudo-code can be compiled and executed directly by javac',
      'There is no single strict standard for pseudo-code'
    ],
    correctIndex: 2,
    explanation: 'Mã giả (pseudo-code) KHÔNG thể biên dịch hay thực thi trên máy tính.',
    memoryTip: 'Pseudocode = KHÔNG compile/run được, chỉ để con người đọc.'
  },
  {
    id: 'c9-q3',
    chapter: 9,
    difficulty: 'basic',
    source: 'Lecture 9 – Slide 21',
    question: 'What are the two primary causes of program delay (lag) listed in Lecture 9?',
    options: [
      'I/O time (disk, memory, screen, keyboard, network) and CPU time (calculation, assignment)',
      'Long variable names and too many comments',
      'Extra curly braces and whitespace',
      'Keyboard typing speed only'
    ],
    correctIndex: 0,
    explanation: 'Lag do **I/O time** và **CPU time**; còn tốn RAM do biến, mảng, object, method calls.',
    memoryTip: 'Delay = I/O time + CPU time.'
  },
  {
    id: 'c9-q4',
    chapter: 9,
    difficulty: 'basic',
    source: 'Lecture 9 – Slide 22–23',
    question: 'Which statement accurately describes Brute-force (Linear) Search?',
    options: [
      'Requires the list to be sorted first',
      'Checks items one by one; very slow but guaranteed to find the target even on unsorted lists, returning -1 if not found',
      'Takes approximately log2(N) steps',
      'Returns 0 when the target is not found'
    ],
    correctIndex: 1,
    explanation: 'Brute-force duyệt tuần tự từng phần tử, dùng được trên mảng lộn xộn, trả `-1` nếu không thấy.',
    memoryTip: 'Linear/Brute-force = chậm, chạy được mảng CHƯA sắp, không thấy trả -1.'
  },
  {
    id: 'c9-q5',
    chapter: 9,
    difficulty: 'medium',
    source: 'Lecture 9 – Slide 28–31',
    question: 'Applying ascending Selection Sort to `{53, 65, 57, 19, 91, 89}`, what is the array state after the 1st pass?',
    options: [
      '{19, 53, 57, 65, 91, 89}',
      '{19, 65, 57, 53, 91, 89}',
      '{53, 19, 57, 65, 89, 91}',
      '{19, 53, 65, 57, 91, 89}'
    ],
    correctIndex: 1,
    explanation: 'Lượt 1 tìm min = `19` (vị trí 3) rồi hoán đổi với phần tử đầu `53` → `{19, 65, 57, 53, 91, 89}`.',
    memoryTip: 'Selection sort lượt i: tìm số NHỎ NHẤT đoạn còn lại → đổi chỗ với a[i].'
  },
  {
    id: 'c9-q6',
    chapter: 9,
    difficulty: 'medium',
    source: 'Lecture 9 – Slide 31–32',
    question: 'Continuing Selection Sort from `{19, 65, 57, 53, 91, 89}`, what is the array state after the 2nd pass?',
    options: [
      '{19, 53, 57, 65, 91, 89}',
      '{19, 57, 65, 53, 91, 89}',
      '{19, 53, 65, 57, 91, 89}',
      '{19, 53, 57, 65, 89, 91}'
    ],
    correctIndex: 0,
    explanation: 'Trong đoạn còn lại `{65, 57, 53, 91, 89}`, min là `53` → đổi chỗ với `65` → `{19, 53, 57, 65, 91, 89}`.',
    memoryTip: 'Chỉ hoán đổi ĐÚNG 1 cặp ở cuối mỗi lượt!'
  },
  {
    id: 'c9-q7',
    chapter: 9,
    difficulty: 'trap',
    source: 'Lecture 9 – Slide 36',
    question: 'What is a MANDATORY prerequisite for Binary Search to work correctly?',
    options: [
      'The array length must be a power of 2',
      'All elements must be positive',
      'The list/array must be SORTED',
      'The list must be stored in a LinkedList'
    ],
    correctIndex: 2,
    explanation: 'Binary Search BẮT BUỘC danh sách phải đã được sắp xếp (sorted).',
    memoryTip: 'Binary Search = BẮT BUỘC ĐÃ SẮP XẾP (sorted)!'
  },
  {
    id: 'c9-q8',
    chapter: 9,
    difficulty: 'medium',
    source: 'Lecture 9 – Slide 37–39',
    question: 'Approximately how many steps does Binary Search take to search a sorted list of `N = 1024` elements?',
    options: ['~10 steps (log2(1024) = 10)', '~512 steps (N / 2)', '~1024 steps (N)', '~100 steps'],
    correctIndex: 0,
    explanation: 'Mỗi bước chia đôi phạm vi tìm kiếm → tốn khoảng `log2(N)`. Vì `2^10 = 1024` nên chỉ mất ~10 bước!',
    memoryTip: 'Binary search = log2(N) bước (1024 → 10 bước!).'
  },
  {
    id: 'c9-q9',
    chapter: 9,
    difficulty: 'trap',
    source: 'Lecture 9 – Slide 37 & Tutorial 9',
    question: 'In ascending `binarySearch(a, k, low, high)`, if `a[mid] > k`, which recursive call is made next?',
    options: [
      'binarySearch(a, k, mid + 1, high)',
      'binarySearch(a, k, low, mid - 1)',
      'binarySearch(a, k, low, mid)',
      'return -1 immediately'
    ],
    correctIndex: 1,
    explanation: 'Nếu phần tử giữa `a[mid]` LỚN HƠN `k` → `k` phải nằm ở nửa TRÁI → tìm trong `[low, mid - 1]`.',
    memoryTip: 'a[mid] > k → sang TRÁI (low, mid-1) | a[mid] < k → sang PHẢI (mid+1, high).'
  },
  {
    id: 'c9-q10',
    chapter: 9,
    difficulty: 'medium',
    source: 'Tutorial 9 – Activity 3',
    question: 'In `Intersect(A, B)` (Tutorial 9), why do we check `If |A| > |B| Then Swap(A, B)` before iterating `For every x in A`?',
    options: [
      'Because set intersection is not commutative',
      'To iterate over the smaller set and minimize the number of lookup checks',
      'Because Java forbids iterating a larger Set',
      'To remove duplicates from B'
    ],
    correctIndex: 1,
    explanation: 'Đổi chỗ để duyệt tập ít phần tử hơn nhằm giảm số lần kiểm tra `b.contains(x)`.',
    memoryTip: 'Giao 2 tập: luôn duyệt tập NHỎ hơn, tra `.contains()` trong tập LỚN hơn.'
  },

  // ==================== CHAPTER 10 (10 questions) ====================
  {
    id: 'c10-q1',
    chapter: 10,
    difficulty: 'basic',
    source: 'Lecture 10 – Slide 4',
    question: 'Which memory classification is CORRECT according to Lecture 10?',
    options: [
      'RAM is non-volatile; SSD is volatile',
      'RAM is volatile (lost when the process terminates); HDD/SSD/USB are non-volatile',
      'Program variables are stored directly on the SSD',
      'A running program is called a binary file'
    ],
    correctIndex: 1,
    explanation: 'RAM là bộ nhớ bay hơi (volatile — mất khi tắt process); HDD/SSD/USB là không bay hơi (non-volatile).',
    memoryTip: 'RAM = volatile (tắt là mất) | Disk/File = non-volatile (lưu lâu dài).'
  },
  {
    id: 'c10-q2',
    chapter: 10,
    difficulty: 'trap',
    source: 'Lecture 10 – Slide 5 & 15',
    question: 'What is `java.io.File` NOT capable of doing?',
    options: [
      'Creating, deleting, renaming, or moving files and directories',
      'Checking `exists()`, `isFile()`, `isDirectory()`, or getting `length()`',
      'Reading a file\'s content or writing content to a file',
      'Getting the absolute path (`getAbsolutePath()`)'
    ],
    correctIndex: 2,
    explanation: '`java.io.File` chỉ lưu đường dẫn & metadata; KHÔNG đọc hay ghi nội dung file!',
    memoryTip: 'File chỉ cầm "địa chỉ/thông tin" — đọc dùng Scanner/BufferedReader, ghi dùng PrintWriter/BufferedWriter!'
  },
  {
    id: 'c10-q3',
    chapter: 10,
    difficulty: 'basic',
    source: 'Lecture 10 – Slide 6',
    question: 'When creating `new File("hello.txt")` with a relative path, where is it resolved by default?',
    options: [
      'C:\\Windows\\System32',
      'The program\'s working directory (usually the project root folder)',
      'The user Desktop',
      'Compilation error: absolute paths are required'
    ],
    correctIndex: 1,
    explanation: 'Đường dẫn tương đối lấy thư mục làm việc hiện tại (working directory = project root) làm mốc.',
    memoryTip: 'Relative path = tính từ project root (working directory).'
  },
  {
    id: 'c10-q4',
    chapter: 10,
    difficulty: 'medium',
    source: 'Lecture 10 – Slide 5, 7–9',
    question: 'How does exception handling differ between `f.createNewFile()` and `f.mkdir()`?',
    options: [
      'Neither throws any exception',
      'createNewFile() throws checked IOException (must be caught/declared); mkdir() throws unchecked SecurityException (not compulsory to catch) and returns false on failure',
      'mkdir() must be wrapped in try-catch, createNewFile() does not',
      'Both return void'
    ],
    correctIndex: 1,
    explanation: '`createNewFile()` bắt buộc xử lý `IOException`; `mkdir()` trả `boolean` và không bắt buộc catch.',
    memoryTip: 'createNewFile() → bắt buộc try-catch IOException | mkdir() → không bắt buộc catch.'
  },
  {
    id: 'c10-q5',
    chapter: 10,
    difficulty: 'basic',
    source: 'Lecture 10 – Slide 12–14',
    question: 'Which `java.io.File` method is used for BOTH renaming AND moving a file?',
    options: ['moveTo(File dest)', 'renameTo(File dest)', 'copyTo(File dest)', 'changePath(String p)'],
    correctIndex: 1,
    explanation: '`src.renameTo(dest)` dùng để vừa đổi tên vừa di chuyển file sang thư mục khác.',
    memoryTip: 'Đổi tên HOẶC di chuyển file = `src.renameTo(dest)`.'
  },
  {
    id: 'c10-q6',
    chapter: 10,
    difficulty: 'trap',
    source: 'Lecture 10 – Slide 17',
    question: 'File `data.txt` has lines: `15`, `16`, `FIT-PR1`, `2.4`. What must go at `/* ??? */` so `s` correctly reads `"FIT-PR1"`?',
    code: `int a = sc.nextInt();
int b = sc.nextInt();
/* ??? */
String s = sc.nextLine();`,
    options: [
      'Nothing needed',
      'sc.nextLine(); // clears the leftover newline character',
      'sc.flush();',
      'sc.reset();'
    ],
    correctIndex: 1,
    explanation: '`nextInt()` bỏ lại ký tự `\\n` trong buffer; phải gọi thêm `sc.nextLine();` để xóa `\\n` trước khi đọc chuỗi `"FIT-PR1"`.',
    memoryTip: 'nextInt()/nextDouble() xong muốn gọi nextLine() → CHÈN thêm 1 dòng sc.nextLine(); ở giữa!'
  },
  {
    id: 'c10-q7',
    chapter: 10,
    difficulty: 'basic',
    source: 'Lecture 10 – Slide 19–20',
    question: 'Which `Scanner` method returns `true` if there is another line available to read?',
    options: ['isNextLine()', 'hasNextLine()', 'hasLine()', 'canReadLine()'],
    correctIndex: 1,
    explanation: '`sc.hasNextLine()` kiểm tra còn dòng kế tiếp trong buffer hay không.',
    memoryTip: 'Scanner kiểm tra còn dữ liệu = `hasNext...()`.'
  },
  {
    id: 'c10-q8',
    chapter: 10,
    difficulty: 'trap',
    source: 'Lecture 10 – Slide 21',
    question: 'What happens if you execute `PrintWriter out = new PrintWriter("data.txt");` when `data.txt` ALREADY exists with content?',
    options: [
      'New content is appended to the end',
      'All existing content in data.txt is ERASED (overwritten)',
      'Throws FileAlreadyExistsException',
      'Creates data(1).txt automatically'
    ],
    correctIndex: 1,
    explanation: 'Lecture 10 Slide 21: `new PrintWriter("data.txt")` XÓA SẠCH nội dung cũ ngay khi mở!',
    memoryTip: 'PrintWriter("file") mặc định XÓA SẠCH file cũ! Muốn ghi nối phải bọc FileWriter(f, true).'
  },
  {
    id: 'c10-q9',
    chapter: 10,
    difficulty: 'trap',
    source: 'Lecture 10 – Slide 23',
    question: 'Why MUST you call `pw.close()` (or `pw.flush()`) after writing with `PrintWriter`?',
    options: [
      'To flush buffered text to the actual file and release resources; without it, text may not be written to disk',
      'Omitting close() causes a compilation error',
      'To encrypt the file into binary',
      'To delete temporary files'
    ],
    correctIndex: 0,
    explanation: 'Không gọi `flush()`/`close()`, dữ liệu kẹt trong buffer nên file kết quả có thể bị trống!',
    memoryTip: 'Ghi file xong QUÊN close() = file trống trơn!'
  },
  {
    id: 'c10-q10',
    chapter: 10,
    difficulty: 'basic',
    source: 'Lecture 10 – Slide 21 & 24',
    question: 'Which checked exception can `new PrintWriter("info.txt")` throw?',
    options: [
      'ArithmeticException',
      'FileNotFoundException',
      'ArrayIndexOutOfBoundsException',
      'InputMismatchException'
    ],
    correctIndex: 1,
    explanation: 'Khởi tạo `PrintWriter` hoặc `Scanner(new File(...))` có thể ném `FileNotFoundException`.',
    memoryTip: 'Mở file (Scanner / PrintWriter / FileInputStream) → FileNotFoundException.'
  },

  // ==================== CHAPTER 11 (10 questions) ====================
  {
    id: 'c11-q1',
    chapter: 11,
    difficulty: 'basic',
    source: 'Lecture 11 – Slide 4 & 10',
    question: 'What is the difference between `System.out.format()` and `String.format()`?',
    options: [
      'System.out.format() prints directly to console (same as printf), whereas String.format() returns the formatted String without printing',
      'String.format() does not support %d or %f',
      'System.out.format() writes to a file',
      'Both return void'
    ],
    correctIndex: 0,
    explanation: '`System.out.format()` in thẳng ra màn hình (giống `printf`), còn `String.format()` trả về một đối tượng `String`.',
    memoryTip: 'System.out.format = printf (in ra) | String.format = trả về String.'
  },
  {
    id: 'c11-q2',
    chapter: 11,
    difficulty: 'trap',
    source: 'Lecture 11 – Slide 6–7',
    question: 'What exact string does `String.format("%05d|%-5d", 15, 15)` produce?',
    options: ['"00015|   15"', '"00015|15   "', '"   15|15000"', '"15000|15   "'],
    correctIndex: 1,
    explanation: '`%05d` đệm số `0` đủ 5 chữ số (`00015`); `%-5d` dấu trừ `-` căn lề TRÁI (`15   `).',
    memoryTip: 'Số 0 = đệm số 0 | Dấu - = căn TRÁI | Không dấu = căn PHẢI.'
  },
  {
    id: 'c11-q3',
    chapter: 11,
    difficulty: 'trap',
    source: 'Lecture 11 – Slide 8',
    question: 'What exact string does `String.format("%9.2s", "abc")` produce?',
    options: [
      '"      abc" (6 spaces + abc)',
      '"       ab" (7 spaces + ab)',
      '"ab       " (ab + 7 spaces)',
      '"       bc" (7 spaces + bc)'
    ],
    correctIndex: 1,
    explanation: '`.2s` cắt chuỗi chỉ giữ tối đa **2 ký tự đầu** (`"ab"`), rộng 9 căn phải → 7 dấu cách + `"ab"`.',
    memoryTip: '%.ks với String = CẮT ngắn còn tối đa k ký tự đầu!'
  },
  {
    id: 'c11-q4',
    chapter: 11,
    difficulty: 'medium',
    source: 'Lecture 11 – Slide 5 & 9',
    question: 'What is the output of `System.out.format("%2$S %1$s", "FIT", "hanu");`?',
    options: ['FIT hanu', 'HANU FIT', 'hanu FIT', 'FIT HANU'],
    correctIndex: 1,
    explanation: '`%2$S` lấy đối số thứ 2 (`"hanu"`) và đổi IN HOA (`%S`) → `"HANU"`; `%1$s` lấy đối số 1 → `"FIT"`.',
    memoryTip: 'n$ chọn đối số thứ n (bắt đầu từ 1); %S (hoa) = viết IN HOA cả chuỗi!'
  },
  {
    id: 'c11-q5',
    chapter: 11,
    difficulty: 'medium',
    source: 'Lecture 11 – Slide 7',
    question: 'By default, how many digits after the decimal point does `System.out.format("%f", 1.5)` print?',
    options: ['1 (1.5)', '2 (1.50)', '6 (1.500000)', '4 (1.5000)'],
    correctIndex: 2,
    explanation: 'Mặc định `%f` in đúng **6 chữ số** sau dấu phẩy thập phân (`1.500000`).',
    memoryTip: '%f không ghi .n → mặc định luôn 6 số lẻ!'
  },
  {
    id: 'c11-q6',
    chapter: 11,
    difficulty: 'basic',
    source: 'Lecture 11 – Slide 16–17',
    question: 'What does `BufferedReader.readLine()` return at the end of a file (EOF), and why use it over `Scanner`?',
    options: [
      'Returns ""; slower than Scanner',
      'Returns null; performs better than Scanner on large text files',
      'Returns -1; reads binary files only',
      'Throws EOFException'
    ],
    correctIndex: 1,
    explanation: '`readLine()` trả về `null` khi chạm cuối file và có hiệu năng tốt hơn `Scanner` với file lớn.',
    memoryTip: 'BufferedReader: readLine() == null là hết file, nhanh hơn Scanner cho file lớn.'
  },
  {
    id: 'c11-q7',
    chapter: 11,
    difficulty: 'trap',
    source: 'Lecture 11 – Slide 21',
    question: 'How do you open `"data.txt"` to APPEND text without erasing existing content?',
    options: [
      'PrintWriter pw = new PrintWriter("data.txt", true);',
      'FileWriter fw = new FileWriter("data.txt", true); PrintWriter pw = new PrintWriter(fw);',
      'File f = new File("data.txt", true);',
      'BufferedWriter bw = new BufferedWriter("data.txt", true);'
    ],
    correctIndex: 1,
    explanation: 'Truyền tham số thứ 2 là `true` vào **`new FileWriter("data.txt", true)`**, rồi bọc `PrintWriter` hoặc `BufferedWriter`.',
    memoryTip: 'Append = `new FileWriter("file", true)` (KHÔNG phải PrintWriter("file", true)!).'
  },
  {
    id: 'c11-q8',
    chapter: 11,
    difficulty: 'basic',
    source: 'Lecture 11 – Slide 22–23',
    question: 'What is Data Serialization and one limitation mentioned in Lecture 11?',
    options: [
      'Converting text to uppercase; works for Strings only',
      'Converting an object into a sequence of bytes; limitation: less control over file format and must be deserialized using the SAME programming language',
      'Compressing text by 50%; readable in Python and C',
      'Works only on int arrays'
    ],
    correctIndex: 1,
    explanation: 'Serialization biến đối tượng thành mảng byte; hạn chế: không kiểm soát chi tiết cấu trúc file và phải deserialize bằng CÙNG ngôn ngữ lập trình.',
    memoryTip: 'Serialization: Object ↔ Bytes (phải cùng ngôn ngữ mới đọc lại được!).'
  },
  {
    id: 'c11-q9',
    chapter: 11,
    difficulty: 'trap',
    source: 'Lecture 11 – Slide 29 & 31',
    question: 'Which statement correctly deserializes a `String[]` from an `ObjectInputStream ois`?',
    options: [
      'String[] names = ois.readObject();',
      'String[] names = (String[]) ois.readObject();',
      'String[] names = ois.readStringArray();',
      'String[] names = ois.readLine();'
    ],
    correctIndex: 1,
    explanation: '`ois.readObject()` luôn trả về `Object` nên BẮT BUỘC ép kiểu tường minh `(String[])`.',
    memoryTip: 'readObject() trả về Object → LUÔN PHẢI ÉP KIỂU `(Type) ois.readObject()`!'
  },
  {
    id: 'c11-q10',
    chapter: 11,
    difficulty: 'basic',
    source: 'Lecture 11 – Slide 24–28',
    question: 'Which pair of stream classes is used to serialize (write) and deserialize (read) Java objects?',
    options: [
      'FileWriter + PrintWriter  and  FileReader + BufferedReader',
      'FileOutputStream + ObjectOutputStream  and  FileInputStream + ObjectInputStream',
      'File + Scanner  and  File + StringBuilder',
      'BufferedWriter + Scanner  and  BufferedReader + PrintWriter'
    ],
    correctIndex: 1,
    explanation: 'Ghi object: `FileOutputStream` + `ObjectOutputStream`; đọc object: `FileInputStream` + `ObjectInputStream`.',
    memoryTip: 'Byte/Object I/O luôn có đuôi `Stream` (OutputStream / InputStream)!'
  },

  // ==================== CHAPTER 12 (10 questions) ====================
  {
    id: 'c12-q1',
    chapter: 12,
    difficulty: 'basic',
    source: 'Lecture 12 – Slide 2–3',
    question: 'How many pixels are in a `1920 x 1080` screen, and what color does RGB `(1.0, 0.5, 0)` represent?',
    options: [
      '3,000 pixels and purple',
      '2,073,600 pixels and orange',
      '2,073,600 pixels and black',
      '1,080,000 pixels and pure red'
    ],
    correctIndex: 1,
    explanation: '`1920 × 1080 = 2,073,600` pixels; `(0,0,0)` đen, `(1.0,0,0)` đỏ thuần, `(1.0, 0.5, 0)` cam.',
    memoryTip: 'RGB: (0,0,0)=Black | (1,0,0)=Red | (1, 0.5, 0)=Orange.'
  },
  {
    id: 'c12-q2',
    chapter: 12,
    difficulty: 'basic',
    source: 'Lecture 12 – Slide 4–7',
    question: 'What is the standard way to draw custom shapes on a `JFrame` window in Lecture 12?',
    options: [
      'Call `JFrame.drawLine()` directly inside `main`',
      'Create a subclass extending `JPanel`, override `paintComponent(Graphics g)`, and add the panel to the `JFrame`',
      'Instantiate `new Graphics()` inside `main`',
      'Override `main` inside `Color`'
    ],
    correctIndex: 1,
    explanation: 'Tạo lớp `extends JPanel`, ghi đè `@Override public void paintComponent(Graphics g)`, rồi `f.add(panel, BorderLayout.CENTER)`.',
    memoryTip: 'Swing vẽ hình: JFrame ← add(CustomPanel extends JPanel) ← @Override paintComponent(Graphics g).'
  },
  {
    id: 'c12-q3',
    chapter: 12,
    difficulty: 'trap',
    source: 'Lecture 12 – Slide 5–6',
    question: 'Who invokes `paintComponent(Graphics g)` and supplies the `Graphics g` object?',
    options: [
      'The programmer must call `panel.paintComponent(new Graphics())` in main',
      'Java (Swing) invokes it automatically when the JPanel is displayed and supplies the Graphics object',
      'Scanner invokes it on Enter',
      'It only runs when setSize() is called'
    ],
    correctIndex: 1,
    explanation: 'Ta KHÔNG tự gọi `paintComponent()`; Java tự gọi khi hiện cửa sổ hoặc khi ta gọi `repaint()`.',
    memoryTip: 'KHÔNG tự gọi paintComponent() — muốn vẽ lại thì gọi `repaint()`!'
  },
  {
    id: 'c12-q4',
    chapter: 12,
    difficulty: 'basic',
    source: 'Lecture 12 – Slide 9',
    question: 'What do `f.setLocationRelativeTo(null)` and `f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE)` do?',
    options: [
      'Hide and minimize the window',
      'Center the window on screen and terminate the program when the window closes',
      'Maximize to fullscreen and lock the close button',
      'Resize to 480x360 and set background white'
    ],
    correctIndex: 1,
    explanation: '`setLocationRelativeTo(null)` căn giữa màn hình; `EXIT_ON_CLOSE` tắt hẳn chương trình khi đóng cửa sổ.',
    memoryTip: 'RelativeTo(null) = căn giữa | EXIT_ON_CLOSE = tắt cửa sổ là thoát app.'
  },
  {
    id: 'c12-q5',
    chapter: 12,
    difficulty: 'trap',
    source: 'Lecture 12 – Slide 12–15',
    question: 'What does `g.drawRect(100, 50, 300, 200);` draw?',
    options: [
      'A rectangle from top-left (100, 50) to bottom-right (300, 200)',
      'A rectangle outline with top-left (100, 50), width = 300, and height = 200',
      'A filled rectangle centered at (100, 50)',
      'A rectangle with bottom-left (100, 50)'
    ],
    correctIndex: 1,
    explanation: '`drawRect(x, y, width, height)` vẽ VIỀN với góc trên-trái `(100,50)`, rộng `300`, cao `200` (chỉ có `drawLine` mới dùng `(x1,y1,x2,y2)`!).',
    memoryTip: 'drawLine = (x1, y1, x2, y2) | Rect & Oval = (x, y, WIDTH, HEIGHT)!'
  },
  {
    id: 'c12-q6',
    chapter: 12,
    difficulty: 'medium',
    source: 'Lecture 12 – Slide 16–17',
    question: 'When does `g.fillOval(x, y, w, h)` draw a CIRCLE, and how does `drawPolygon` differ from `drawPolyline`?',
    options: [
      'When x == y; drawPolygon fills whereas drawPolyline outlines',
      'When width == height (w == h); drawPolygon closes the shape back to the first point whereas drawPolyline leaves it open',
      'When w == 0; both are identical',
      'When h == 2 * w; drawPolyline draws one segment'
    ],
    correctIndex: 1,
    explanation: 'Oval thành hình tròn khi `w == h`. `drawPolygon` tự nối kín đa giác; `drawPolyline` là đường gấp khúc hở.',
    memoryTip: 'Circle: w == h | Polygon = kín, Polyline = hở.'
  },
  {
    id: 'c12-q7',
    chapter: 12,
    difficulty: 'basic',
    source: 'Lecture 12 – Slide 19',
    question: 'Which statement clears the entire drawing area of a `JPanel` inside `paintComponent(Graphics g)`?',
    options: [
      'g.deleteAll();',
      'g.clearRect(0, 0, getWidth(), getHeight());',
      'g.resetPanel();',
      'g.fillLine(0, 0, getWidth(), getHeight());'
    ],
    correctIndex: 1,
    explanation: 'Slide 19: `g.clearRect(0, 0, getWidth(), getHeight());`.',
    memoryTip: 'Xóa sạch panel = `g.clearRect(0, 0, getWidth(), getHeight())`.'
  },
  {
    id: 'c12-q8',
    chapter: 12,
    difficulty: 'medium',
    source: 'Lecture 12 – Slide 20 & Tutorial 12',
    question: 'Which methods load an image file into memory and crop a rectangular sprite frame from it?',
    options: [
      'Scanner.read() and String.substring()',
      'ImageIO.read(File) (returns BufferedImage) and BufferedImage.getSubimage(x, y, w, h)',
      'FileReader.read() and Graphics.crop()',
      'ObjectInputStream.readObject() and JPanel.cut()'
    ],
    correctIndex: 1,
    explanation: '`ImageIO.read(file)` trả `BufferedImage`, vẽ bằng `g.drawImage(...)`, cắt khung bằng `getSubimage(x, y, w, h)`.',
    memoryTip: 'Đọc ảnh: ImageIO.read → Cắt sprite: getSubimage → Vẽ: g.drawImage.'
  },
  {
    id: 'c12-q9',
    chapter: 12,
    difficulty: 'basic',
    source: 'Lecture 12 – Slide 21',
    question: 'Which two methods are combined to create 2D frame-by-frame animation in Lecture 12?',
    options: [
      'JPanel.repaint() to trigger redrawing and Thread.sleep(millis) to control frame rate',
      'JFrame.pack() and System.exit(0)',
      'Graphics.clearRect() and Scanner.nextLine()',
      'Color.setRGB() and Math.random()'
    ],
    correctIndex: 0,
    explanation: '`repaint()` yêu cầu vẽ lại khung hình mới và `Thread.sleep(millis)` chỉnh độ trễ giữa các khung (FPS).',
    memoryTip: 'Animation Swing = `repaint()` + `Thread.sleep(ms)`.'
  },
  {
    id: 'c12-q10',
    chapter: 12,
    difficulty: 'medium',
    source: 'Tutorial 12 – Activity 1 & 4',
    question: 'Which method sets a custom `JPanel` size so `JFrame.pack()` fits it tightly, and what is each frame\'s size when `sprites.png` (`396 x 244`) has 3 equal horizontal frames?',
    options: [
      'setSize(480, 360) and 132 x 81',
      'setPreferredSize(new Dimension(480, 360)) and 132 x 244',
      'setBounds(480, 360) and 396 x 81',
      'pack(480, 360) and 198 x 122'
    ],
    correctIndex: 1,
    explanation: 'Trong constructor `JPanel` gọi `setPreferredSize(new Dimension(w, h))` để `f.pack()` co vừa khít. `396 / 3 = 132` → mỗi frame `132 x 244`.',
    memoryTip: 'JPanel đặt `setPreferredSize(new Dimension(w,h))` + JFrame gọi `pack()`.'
  }
];
