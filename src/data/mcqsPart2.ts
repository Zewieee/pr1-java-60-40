import { McqQuestion } from '../types';

export const MCQS_PART_2: McqQuestion[] = [
  // ==================== CHAPTER 7 (10 câu) ====================
  {
    id: 'c7-q1',
    chapter: 7,
    difficulty: 'basic',
    source: 'Lecture 7 – Slide 7–10 & 18',
    question: 'Phát biểu nào ĐÚNG về Exception trong Java?',
    options: [
      'Mọi Exception khi xảy ra đều buộc chương trình phải tắt ngay lập tức',
      'Một Exception không được bắt (uncaught) sẽ làm dừng chương trình; Exception được bắt bằng try...catch cho phép chương trình chạy phương án dự phòng và tiếp tục',
      'Không thể tự tạo đối tượng Exception và ném ra bằng từ khóa throw',
      'Khối catch luôn luôn chạy ngay cả khi khối try không có lỗi'
    ],
    correctIndex: 1,
    explanation: 'Lecture 7 Slide 8 & 18: Uncaught Exception dừng chương trình; caught Exception cho phép xử lý ("Plan B") và tiếp tục chạy mượt mà.'
  },
  {
    id: 'c7-q2',
    chapter: 7,
    difficulty: 'trap',
    source: 'Lecture 7 – Slide 12–13',
    question: 'Trong vòng lặp `while (!gotIt)` dùng `try { n = sc.nextInt(); gotIt = true; } catch (Exception e) { ... }`, điều gì xảy ra nếu BỎ DÒNG `sc.nextLine();` trong khối `catch` khi người dùng nhập `"abc"`?',
    options: [
      'Chương trình tự động biến "abc" thành 0 và dừng vòng lặp',
      'Chương trình bị lặp vô hạn (infinite loop) vì chuỗi "abc" vẫn nằm nguyên trong bộ đệm nhập và tiếp tục gây lỗi ở mọi lần lặp sau',
      'Chương trình báo lỗi biên dịch thiếu sc.nextLine()',
      'Chương trình dừng chờ người dùng nhập số mới bình thường'
    ],
    correctIndex: 1,
    explanation: 'Khi `nextInt()` ném `InputMismatchException`, token lỗi `"abc"` KHÔNG bị lấy ra khỏi buffer. Thiếu `sc.nextLine()` để xả buffer sẽ gây vòng lặp vô hạn.'
  },
  {
    id: 'c7-q3',
    chapter: 7,
    difficulty: 'basic',
    source: 'Lecture 7 – Slide 16–17',
    question: 'Cú pháp nào đúng để chủ động ném một ngoại lệ với thông điệp `"Negative number"`?',
    options: [
      'throws Exception("Negative number");',
      'throw new Exception("Negative number");',
      'raise new Exception("Negative number");',
      'catch new Exception("Negative number");'
    ],
    correctIndex: 1,
    explanation: 'Slide 16–17: dùng `throw new Exception("...");` và có thể đọc lại thông điệp qua `e.getMessage()`.'
  },
  {
    id: 'c7-q4',
    chapter: 7,
    difficulty: 'trap',
    source: 'Lecture 7 – Slide 21–22',
    question: 'Cặp khai báo phương thức nào sau đây là NẠP CHỒNG KHÔNG HỢP LỆ (invalid overloading) trong cùng một class?',
    options: [
      'public static long abs(long x) và public static float abs(float x)',
      'public int sum(int a, int b) và public int sum(int a, int b, int c)',
      'public double add(int a, int b) và public int add(int x, int y)',
      'public MyClass() và public MyClass(int a1, double a3)'
    ],
    correctIndex: 2,
    explanation: 'Chữ ký (signature) chỉ gồm tên phương thức và danh sách kiểu tham số. Hai hàm `add(int, int)` trùng signature dù khác kiểu trả về → LỖI biên dịch!'
  },
  {
    id: 'c7-q5',
    chapter: 7,
    difficulty: 'trap',
    source: 'Lecture 7 – Slide 23',
    question: 'Một lớp chỉ định nghĩa 2 overload: `abs(long x)` và `abs(float x)`. Khi gọi `abs(10)` (kiểu `int`) và `abs(3.14)` (kiểu `double`), điều gì xảy ra?',
    options: [
      'Cả hai đều gọi được abs(float)',
      'abs(10) tự động gọi abs(long); còn abs(3.14) bị LỖI biên dịch vì double không tự ép về long hay float',
      'abs(10) bị lỗi vì không có abs(int); abs(3.14) gọi abs(float)',
      'Cả hai đều bị lỗi biên dịch'
    ],
    correctIndex: 1,
    explanation: 'Binding hỗ trợ ép kiểu tự động mở rộng: `int -> long` hợp lệ nên gọi `abs(long)`, còn `double` lớn hơn cả `long` và `float` nên không tìm được overload phù hợp.'
  },
  {
    id: 'c7-q6',
    chapter: 7,
    difficulty: 'trap',
    source: 'Lecture 7 – Slide 38–40',
    question: 'Đoạn mã nào sau đây BIÊN DỊCH THÀNH CÔNG (không bị lỗi scope `cannot find symbol`)?',
    options: [
      'for (int i = 0; i < 5; i++) {} System.out.println(i);',
      'if (true) { int score = 1; } else { int score = 0; } System.out.println(score);',
      'int a = 1; { int n = 20; a = a + n; } System.out.println(a);',
      'int a = 1; { int n = 20; a = a + n; } System.out.println(n);'
    ],
    correctIndex: 2,
    explanation: 'Biến `a` khai báo bên ngoài khối `{ }`, được cập nhật thành `21` bên trong khối và in ra hợp lệ ở ngoài. Các phương án khác đều truy cập biến block-scope ở ngoài dấu `}`.'
  },
  {
    id: 'c7-q7',
    chapter: 7,
    difficulty: 'basic',
    source: 'Lecture 7 – Slide 28–32',
    question: 'Ba cấp độ phạm vi biến (Variable Scopes) trong Java theo Lecture 7 là gì?',
    options: [
      'Public scope, Private scope, Default scope',
      'Class (global) scope, Method (local) scope, Block scope',
      'File scope, Package scope, Project scope',
      'Primitive scope, Reference scope, Static scope'
    ],
    correctIndex: 1,
    explanation: 'Lecture 7 Slide 28 liệt kê 3 cấp độ: Class (global) scope, Method (local) scope và Block scope.'
  },
  {
    id: 'c7-q8',
    chapter: 7,
    difficulty: 'medium',
    source: 'Lecture 7 – Slide 41–42',
    question: 'Đoạn mã dùng `StringBuilder` sau in ra chuỗi nào?',
    code: `StringBuilder sb = new StringBuilder("Hello");
sb.delete(1, 3);
sb.append("!");
sb.reverse();
System.out.println(sb.toString());`,
    options: ['!olH', '!oH', '!olleH', 'Hlo!'],
    correctIndex: 0,
    explanation: '`"Hello"` → `delete(1, 3)` xóa index 1 (`e`) và 2 (`l`) còn `"Hlo"` → `append("!")` thành `"Hlo!"` → `reverse()` thành `"!olH"`.'
  },
  {
    id: 'c7-q9',
    chapter: 7,
    difficulty: 'medium',
    source: 'Lecture 7 – Slide 31–32',
    question: 'Biến thành viên non-static (instance variable) khai báo ở cấp độ class có thể truy cập trực tiếp ở đâu?',
    options: [
      'Ở cả phương thức static (như main) và non-static',
      'CHỈ trong các phương thức non-static (không truy cập trực tiếp được từ main hoặc phương thức static)',
      'Chỉ bên trong vòng lặp for',
      'Chỉ trong lớp khác'
    ],
    correctIndex: 1,
    explanation: 'Slide 31–32: Biến static truy cập được ở cả static & non-static; biến non-static chỉ truy cập được trong phương thức non-static.'
  },
  {
    id: 'c7-q10',
    chapter: 7,
    difficulty: 'medium',
    source: 'Tutorial 7 – Activity 3',
    question: 'Trong phương thức đệ quy đảo ngược chuỗi `reverse(String s)`, điều kiện dừng (base case) nào đúng để tránh đệ quy vô hạn?',
    code: `public static String reverse(String s) {
    if (/* điều kiện dừng */) return s;
    return reverse(s.substring(1)) + s.charAt(0);
}`,
    options: [
      's.length() > 1',
      's.length() <= 1',
      's.length() == 2',
      's != null'
    ],
    correctIndex: 1,
    explanation: 'Chuỗi rỗng (`length == 0`) hoặc 1 ký tự (`length == 1`) đảo ngược vẫn là chính nó → điều kiện dừng `s.length() <= 1`.'
  },

  // ==================== CHAPTER 8 (10 câu) ====================
  {
    id: 'c8-q1',
    chapter: 8,
    difficulty: 'trap',
    source: 'Lecture 8 – Slide 7 & 14',
    question: 'Khai báo `ArrayList` nào sau đây là HỢP LỆ trong Java?',
    options: [
      'ArrayList<int> nums = new ArrayList<int>();',
      'ArrayList<double> scores = new ArrayList<>();',
      'ArrayList<Integer> nums = new ArrayList<>();',
      'ArrayList<char> chars = new ArrayList<char>();'
    ],
    correctIndex: 2,
    explanation: 'Collection không chấp nhận kiểu primitive (`int`, `double`, `char`), phải dùng Wrapper Class (`Integer`, `Double`, `Character`).'
  },
  {
    id: 'c8-q2',
    chapter: 8,
    difficulty: 'trap',
    source: 'Lecture 8 – Slide 13',
    question: 'Để tạo một bản sao ĐỘC LẬP (đối tượng mới hoàn toàn) của `ArrayList<String> list1`, cách viết nào ĐÚNG?',
    options: [
      'ArrayList<String> list2 = list1;',
      'ArrayList<String> list2 = new ArrayList<>(list1);',
      'ArrayList<String> list2 = ArrayList.copy(list1);',
      'list2 == list1;'
    ],
    correctIndex: 1,
    explanation: 'Gán `list2 = list1` chỉ sao chép tham chiếu (trỏ cùng 1 list). Muốn tạo đối tượng mới phải dùng constructor `new ArrayList<>(list1)`.'
  },
  {
    id: 'c8-q3',
    chapter: 8,
    difficulty: 'medium',
    source: 'Lecture 8 – Slide 15 & 19',
    question: 'Ưu điểm nổi bật của `LinkedList` so với `ArrayList` được nhấn mạnh trong Lecture 8 là gì?',
    options: [
      'Không cho phép chứa phần tử trùng lặp',
      'Tự động sắp xếp các phần tử tăng dần',
      'Thêm đầu (`addFirst`), chèn/xóa phần tử ở giữa danh sách nhanh hơn vì lưu bằng node và không cần dịch chuyển (shift) các phần tử còn lại',
      'Có thể lưu trực tiếp kiểu nguyên thủy int không cần Wrapper'
    ],
    correctIndex: 2,
    explanation: 'Lecture 8 Slide 15 & 19: `LinkedList` lưu dữ liệu bằng các node liên kết, nên `addFirst()`, `add(index, el)`, `remove(index)` không phải dịch chuyển mảng như `ArrayList`.'
  },
  {
    id: 'c8-q4',
    chapter: 8,
    difficulty: 'medium',
    source: 'Lecture 8 – Slide 20–23',
    question: 'Đoạn mã sử dụng `HashSet` và `TreeSet` sau cho kết quả nào ĐÚNG?',
    code: `TreeSet<Integer> ts = new TreeSet<>();
ts.add(5); ts.add(1); ts.add(3); ts.add(1);
System.out.println(ts);`,
    options: [
      '[5, 1, 3, 1]',
      '[5, 1, 3]',
      '[1, 3, 5]',
      '[1, 1, 3, 5]'
    ],
    correctIndex: 2,
    explanation: '`Set` loại bỏ phần tử trùng lặp (`1` chỉ giữ 1 lần), và `TreeSet` tự động sắp xếp tăng dần → `[1, 3, 5]`.'
  },
  {
    id: 'c8-q5',
    chapter: 8,
    difficulty: 'trap',
    source: 'Lecture 8 – Slide 24–30',
    question: 'Kết quả in ra của đoạn mã dùng `Stack` và `Queue` sau là gì?',
    code: `Stack<String> s = new Stack<>();
s.push("A"); s.push("B"); s.push("C");
Queue<String> q = new LinkedList<>();
q.add("A"); q.add("B"); q.add("C");
System.out.println(s.peek() + s.pop() + " - " + q.remove() + q.peek());`,
    options: [
      'CB - AB',
      'CC - AB',
      'AA - CC',
      'CC - AA'
    ],
    correctIndex: 1,
    explanation: 'Stack (LIFO): `s.peek()` trả `"C"` KHÔNG xóa → `s.pop()` tiếp tục lấy `"C"` và xóa → `"CC"`. Queue (FIFO): `q.remove()` lấy & xóa `"A"`, kế tiếp `q.peek()` xem phần tử đầu mới là `"B"` → `"AB"`.'
  },
  {
    id: 'c8-q6',
    chapter: 8,
    difficulty: 'medium',
    source: 'Lecture 8 – Slide 32–35',
    question: 'Đoạn mã `HashMap` sau in ra gì?',
    code: `HashMap<String, Integer> m = new HashMap<>();
m.put("A", 1);
m.put("B", 2);
m.put("A", 5);
System.out.println(m.size() + " " + m.get("A"));`,
    options: ['3 1', '3 5', '2 1', '2 5'],
    correctIndex: 3,
    explanation: 'Mỗi key trong Map xuất hiện tối đa 1 lần. Lệnh `m.put("A", 5)` cập nhật (ghi đè) giá trị của key `"A"` thành `5`, nên `size()` vẫn là `2`.'
  },
  {
    id: 'c8-q7',
    chapter: 8,
    difficulty: 'trap',
    source: 'Lecture 8 – Slide 43',
    question: 'Đoạn mã sau in ra phần tử đầu tiên `suits[0]` là gì?',
    code: `String[] suits = {"Hearts", "Diamonds", "Clubs", "Spades"};
List<String> list2 = Arrays.asList(suits);
list2.set(0, "AAA");
System.out.println(suits[0]);`,
    options: ['Hearts', 'AAA', 'null', 'Lỗi runtime UnsupportedOperationException'],
    correctIndex: 1,
    explanation: '`Arrays.asList(suits)` tạo ra một "view" gắn trực tiếp vào mảng gốc `suits`. Khi gọi `list2.set(0, "AAA")`, `suits[0]` cũng bị đổi thành `"AAA"`!'
  },
  {
    id: 'c8-q8',
    chapter: 8,
    difficulty: 'basic',
    source: 'Lecture 8 – Slide 40',
    question: 'Sự khác nhau giữa `source.toArray()` và `source.toArray(new String[0])` (với `source` là `LinkedList<String>`) là gì?',
    options: [
      'toArray() trả về mảng Object[], còn toArray(new String[0]) trả về mảng đúng kiểu String[]',
      'toArray() làm rỗng danh sách, còn toArray(new String[0]) giữ nguyên danh sách',
      'toArray(new String[0]) luôn trả về mảng rỗng độ dài 0',
      'Không có sự khác biệt nào'
    ],
    correctIndex: 0,
    explanation: 'Lecture 8 Slide 40: `toArray()` trả `Object[]`, còn `toArray(T[] a)` trả `T[]` cùng kiểu với mảng truyền vào.'
  },
  {
    id: 'c8-q9',
    chapter: 8,
    difficulty: 'basic',
    source: 'Lecture 8 – Slide 46–49',
    question: 'Phương thức tĩnh nào của một kiểu `enum` (vd `Weekday`) trả về mảng chứa toàn bộ các hằng số đã khai báo?',
    options: [
      'Weekday.all()',
      'Weekday.values()',
      'Weekday.toArray()',
      'Weekday.constants()'
    ],
    correctIndex: 1,
    explanation: 'Lecture 8 Slide 49: `Weekday[] wds = Weekday.values();` dùng để duyệt qua mọi hằng số của enum.'
  },
  {
    id: 'c8-q10',
    chapter: 8,
    difficulty: 'basic',
    source: 'Lecture 8 – Slide 50–51',
    question: 'Câu lệnh `import static Weekday.*;` có tác dụng gì?',
    options: [
      'Biến mọi phương thức trong lớp hiện tại thành static',
      'Cho phép dùng trực tiếp tên hằng `MON` thay vì phải viết `Weekday.MON`',
      'Sao chép toàn bộ file Weekday.java vào thư mục hiện tại',
      'Bắt buộc mọi biến khai báo đều là hằng số'
    ],
    correctIndex: 1,
    explanation: 'Static import cho phép sử dụng các thành viên static (hằng enum, phương thức/biến static) mà không cần ghi tiền tố tên lớp.'
  },

  // ==================== CHAPTER 9 (10 câu) ====================
  {
    id: 'c9-q1',
    chapter: 9,
    difficulty: 'basic',
    source: 'Lecture 9 – Slide 5',
    question: 'Ba tiêu chuẩn của một thuật toán tốt (Good algorithm) được nêu ở Lecture 9 là gì?',
    options: [
      'Fast, Short, Object-Oriented',
      'Unambiguous (rõ ràng), Executable (thực thi được), Terminating (có dừng)',
      'Compilable, Graphic, Recursive',
      'Static, Public, Final'
    ],
    correctIndex: 1,
    explanation: 'Lecture 9 Slide 5: Good algorithm phải đạt 3 tính chất: Unambiguous, Executable và Terminating.'
  },
  {
    id: 'c9-q2',
    chapter: 9,
    difficulty: 'basic',
    source: 'Lecture 9 – Slide 10–12',
    question: 'Phát biểu nào SAI về mã giả (Pseudo-code)?',
    options: [
      'Mã giả độc lập ngôn ngữ (cross-language), có thể chuyển sang hầu hết các ngôn ngữ lập trình',
      'Mã giả viết nhanh hơn code thật và vẽ lưu đồ (flowchart)',
      'Mã giả có thể biên dịch và thực thi trực tiếp bằng trình biên dịch javac',
      'Không có một chuẩn cứng duy nhất cho mã giả, nhưng cần nhất quán và rõ ràng'
    ],
    correctIndex: 2,
    explanation: 'Slide 10: "Unlike source code, pseudo code cannot be compiled or executed."'
  },
  {
    id: 'c9-q3',
    chapter: 9,
    difficulty: 'basic',
    source: 'Lecture 9 – Slide 21',
    question: 'Theo Lecture 9, hai nhóm nguyên nhân chính gây chậm (delay/lag) của chương trình máy tính là gì?',
    options: [
      'I/O time (đĩa, bộ nhớ, màn hình, bàn phím, mạng) và CPU time (tính toán, phép gán)',
      'Tên biến quá dài và có nhiều comment',
      'Dùng quá nhiều dấu ngoặc nhọn và khoảng trắng',
      'Chỉ do tốc độ bàn phím của người dùng'
    ],
    correctIndex: 0,
    explanation: 'Lecture 9 Slide 21: Causes of delay gồm I/O time và CPU time; RAM bị ảnh hưởng bởi biến, mảng, đối tượng và lời gọi hàm.'
  },
  {
    id: 'c9-q4',
    chapter: 9,
    difficulty: 'basic',
    source: 'Lecture 9 – Slide 22–23',
    question: 'Thuật toán tìm kiếm tuần tự (Brute-force search) có đặc điểm nào sau đây?',
    options: [
      'Yêu cầu mảng phải được sắp xếp tăng dần trước khi tìm',
      'Kiểm tra lần lượt từng phần tử; chạy chậm nhưng đảm bảo tìm thấy nếu tồn tại, dùng được cho dữ liệu lộn xộn',
      'Chỉ tốn khoảng log2(N) bước',
      'Luôn trả về 0 khi không tìm thấy phần tử'
    ],
    correctIndex: 1,
    explanation: 'Brute-force search duyệt từ đầu đến cuối, chậm nhưng dùng được trên danh sách ngẫu nhiên (chưa sắp xếp), trả về `-1` nếu không thấy.'
  },
  {
    id: 'c9-q5',
    chapter: 9,
    difficulty: 'medium',
    source: 'Lecture 9 – Slide 28–31',
    question: 'Áp dụng Selection Sort tăng dần lên mảng `{53, 65, 57, 19, 91, 89}`. Sau LƯỢT LẶP ĐẦU TIÊN (hoán đổi phần tử nhỏ nhất về đầu), trạng thái mảng là:',
    options: [
      '{19, 53, 57, 65, 91, 89}',
      '{19, 65, 57, 53, 91, 89}',
      '{53, 19, 57, 65, 89, 91}',
      '{19, 53, 65, 57, 91, 89}'
    ],
    correctIndex: 1,
    explanation: 'Ở lượt 1 (`i=0`), giá trị nhỏ nhất là `19` tại vị trí 3 → hoán đổi `list[0]` (`53`) với `list[3]` (`19`) → `{19, 65, 57, 53, 91, 89}` (Slide 30–31).'
  },
  {
    id: 'c9-q6',
    chapter: 9,
    difficulty: 'medium',
    source: 'Lecture 9 – Slide 31–32',
    question: 'Tiếp tục từ trạng thái `{19, 65, 57, 53, 91, 89}`, sau LƯỢT LẶP THỨ HAI của Selection Sort, trạng thái mảng là:',
    options: [
      '{19, 53, 57, 65, 91, 89}',
      '{19, 57, 65, 53, 91, 89}',
      '{19, 53, 65, 57, 91, 89}',
      '{19, 53, 57, 65, 89, 91}'
    ],
    correctIndex: 0,
    explanation: 'Từ vị trí 1 trở đi `{65, 57, 53, 91, 89}`, phần tử nhỏ nhất là `53` ở vị trí 3 → hoán đổi `65` với `53` → `{19, 53, 57, 65, 91, 89}`.'
  },
  {
    id: 'c9-q7',
    chapter: 9,
    difficulty: 'trap',
    source: 'Lecture 9 – Slide 36',
    question: 'Điều kiện BẮT BUỘC để thuật toán Binary Search hoạt động chính xác là gì?',
    options: [
      'Mảng phải có độ dài là lũy thừa của 2',
      'Mảng không được chứa số âm',
      'Danh sách/mảng đầu vào phải ĐƯỢC SẮP XẾP (sorted)',
      'Mảng phải được lưu bằng LinkedList'
    ],
    correctIndex: 2,
    explanation: 'Slide 36: "Requires: a sorted list." Nếu chưa sắp xếp, việc loại bỏ nửa trái hoặc nửa phải sẽ cho kết quả sai.'
  },
  {
    id: 'c9-q8',
    chapter: 9,
    difficulty: 'medium',
    source: 'Lecture 9 – Slide 37–39',
    question: 'Tìm kiếm nhị phân (Binary Search) trong một danh sách đã sắp xếp gồm `N = 1024` phần tử cần tối đa khoảng bao nhiêu bước?',
    options: [
      'Khoảng 10 bước (vì log2(1024) = 10)',
      'Khoảng 512 bước (N / 2)',
      'Khoảng 1024 bước (N)',
      'Khoảng 100 bước'
    ],
    correctIndex: 0,
    explanation: 'Mỗi bước Binary Search chia đôi không gian tìm kiếm → số bước xấp xỉ `log2(N)`. `2^10 = 1024` nên chỉ cần ~10 bước!'
  },
  {
    id: 'c9-q9',
    chapter: 9,
    difficulty: 'trap',
    source: 'Lecture 9 – Slide 37 & Tutorial 9',
    question: 'Trong hàm `binarySearch(int[] a, int k, int low, int high)`, nếu `a[mid] > k` (giá trị ở giữa lớn hơn giá trị cần tìm trong mảng tăng dần), ta gọi đệ quy tìm ở nửa nào?',
    options: [
      'binarySearch(a, k, mid + 1, high)',
      'binarySearch(a, k, low, mid - 1)',
      'binarySearch(a, k, low, mid)',
      'Trả về -1 ngay lập tức'
    ],
    correctIndex: 1,
    explanation: 'Vì `a[mid] > k` nên `k` (nếu có) chắc chắn nằm ở bên TRÁI `mid` → tìm trong khoảng `[low, mid - 1]`.'
  },
  {
    id: 'c9-q10',
    chapter: 9,
    difficulty: 'medium',
    source: 'Tutorial 9 – Activity 3',
    question: 'Trong thuật toán tìm giao của hai tập hợp `Intersect(A, B)` ở Tutorial 9, tại sao có bước `If |A| > |B| Then Swap(A, B)` trước vòng lặp `For every x in A`?',
    options: [
      'Vì phép giao không có tính giao hoán',
      'Để duyệt qua tập hợp có ít phần tử hơn nhằm giảm số lần lặp kiểm tra `x ∈ B`',
      'Vì HashSet trong Java cấm duyệt tập lớn hơn',
      'Để xóa hết các phần tử trùng trong B'
    ],
    correctIndex: 1,
    explanation: 'Hoán đổi để `A` luôn là tập nhỏ hơn giúp giảm số lần lặp `for (int x : A)`, tăng hiệu năng tìm giao `C = A ∩ B`.'
  },

  // ==================== CHAPTER 10 (10 câu) ====================
  {
    id: 'c10-q1',
    chapter: 10,
    difficulty: 'basic',
    source: 'Lecture 10 – Slide 4',
    question: 'Phân loại bộ nhớ nào ĐÚNG theo Lecture 10?',
    options: [
      'RAM là bộ nhớ không bay hơi (non-volatile); SSD là bộ nhớ bay hơi (volatile)',
      'RAM là bộ nhớ bay hơi (volatile, mất dữ liệu khi process kết thúc); HDD/SSD/USB là bộ nhớ không bay hơi (non-volatile)',
      'Biến trong chương trình Java được lưu trực tiếp trên SSD',
      'Một chương trình đang chạy gọi là file nhị phân'
    ],
    correctIndex: 1,
    explanation: 'Lecture 10 Slide 4: Process lưu dữ liệu biến trên RAM (volatile — mất khi tắt chương trình); muốn lưu lâu dài phải ghi ra file trên bộ nhớ non-volatile (HDD, SSD, USB...).'
  },
  {
    id: 'c10-q2',
    chapter: 10,
    difficulty: 'trap',
    source: 'Lecture 10 – Slide 5 & 15',
    question: 'Lớp `java.io.File` KHÔNG có khả năng nào sau đây?',
    options: [
      'Tạo/xóa/đổi tên/di chuyển file hoặc thư mục',
      'Kiểm tra sự tồn tại (`exists()`), phân biệt file/thư mục (`isFile()`, `isDirectory()`), lấy kích thước byte (`length()`)',
      'Đọc nội dung bên trong file và ghi dữ liệu vào file',
      'Lấy đường dẫn tuyệt đối (`getAbsolutePath()`)'
    ],
    correctIndex: 2,
    explanation: 'Lecture 10 Slide 15 nêu rõ: `java.io.File` chỉ lưu thông tin metadata và thao tác hệ thống tệp, KHÔNG đọc hay ghi nội dung file.'
  },
  {
    id: 'c10-q3',
    chapter: 10,
    difficulty: 'basic',
    source: 'Lecture 10 – Slide 6',
    question: 'Khi tạo `new File("hello.txt")` bằng đường dẫn tương đối (relative path), file mặc định nằm ở đâu?',
    options: [
      'Trong ổ C:\\Windows\\System32',
      'Trong thư mục làm việc hiện tại (working directory — thường là thư mục gốc project)',
      'Trên Desktop của người dùng',
      'Báo lỗi vì Java bắt buộc dùng đường dẫn tuyệt đối'
    ],
    correctIndex: 1,
    explanation: 'Đường dẫn tương đối (khuyến nghị) lấy working directory (project root) làm thư mục gốc.'
  },
  {
    id: 'c10-q4',
    chapter: 10,
    difficulty: 'medium',
    source: 'Lecture 10 – Slide 5, 7–9',
    question: 'So sánh xử lý ngoại lệ giữa `f.createNewFile()` và `f.mkdir()` trong `java.io.File`:',
    options: [
      'Cả hai đều không ném ngoại lệ nào',
      'createNewFile() ném IOException (bắt buộc xử lý try-catch hoặc throws); mkdir() ném SecurityException nhưng KHÔNG bắt buộc phải catch và trả về false nếu thất bại',
      'mkdir() bắt buộc phải đặt trong try-catch, còn createNewFile() thì không',
      'Cả hai phương thức đều có kiểu trả về là void'
    ],
    correctIndex: 1,
    explanation: 'Slide 5 & 8–9: `createNewFile()` có thể ném `IOException` (checked, phải bắt), còn `mkdir()` trả `boolean` và không bắt buộc catch `SecurityException`.'
  },
  {
    id: 'c10-q5',
    chapter: 10,
    difficulty: 'basic',
    source: 'Lecture 10 – Slide 12–14',
    question: 'Phương thức nào của `java.io.File` được dùng cho CẢ đổi tên (rename) LẪN di chuyển (move) file?',
    options: ['moveTo(File dest)', 'renameTo(File dest)', 'copyTo(File dest)', 'changePath(String p)'],
    correctIndex: 1,
    explanation: 'Lecture 10 Slide 12–14: `src.renameTo(dest)` vừa đổi tên (cùng thư mục) vừa di chuyển file (khi `dest` ở thư mục khác).'
  },
  {
    id: 'c10-q6',
    chapter: 10,
    difficulty: 'trap',
    source: 'Lecture 10 – Slide 17',
    question: 'File `data.txt` có 4 dòng lần lượt: `15`, `16`, `FIT-PR1`, `2.4`. Khi đọc bằng `Scanner sc = new Scanner(new File("data.txt"))`, dòng lệnh ở vị trí `/* ??? */` cần viết gì để `s` nhận được `"FIT-PR1"`?',
    code: `int a = sc.nextInt();
int b = sc.nextInt();
/* ??? */
String s = sc.nextLine();`,
    options: [
      'Không cần viết gì thêm',
      'sc.nextLine(); // để xóa ký tự xuống dòng thừa sau số 16',
      'sc.flush();',
      'sc.reset();'
    ],
    correctIndex: 1,
    explanation: 'Sau `sc.nextInt()` đọc số `16`, ký tự xuống dòng `\\n` vẫn nằm trong buffer. Phải gọi `sc.nextLine();` bỏ qua `\\n` đó trước khi đọc dòng `"FIT-PR1"`.'
  },
  {
    id: 'c10-q7',
    chapter: 10,
    difficulty: 'basic',
    source: 'Lecture 10 – Slide 19–20',
    question: 'Phương thức nào của `Scanner` trả về `true` nếu vẫn còn ít nhất một dòng nữa trong bộ đệm đầu vào?',
    options: ['isNextLine()', 'hasNextLine()', 'hasLine()', 'canReadLine()'],
    correctIndex: 1,
    explanation: 'Lecture 10 Slide 20: `hasNext()`, `hasNextLine()`, `hasNextInt()`.'
  },
  {
    id: 'c10-q8',
    chapter: 10,
    difficulty: 'trap',
    source: 'Lecture 10 – Slide 21',
    question: 'Điều gì xảy ra nếu mở file `"data.txt"` ĐÃ TỒN TẠI (đang có nội dung) bằng câu lệnh `PrintWriter out = new PrintWriter("data.txt");`?',
    options: [
      'Nội dung mới được ghi nối vào cuối file',
      'Toàn bộ nội dung cũ của data.txt bị XÓA SẠCH (ghi đè từ đầu)',
      'Ném ngoại lệ FileAlreadyExistsException',
      'Java tự tạo file mới tên data(1).txt'
    ],
    correctIndex: 1,
    explanation: 'Lecture 10 Slide 21: "Attention: If the file exists, its content will be erased."'
  },
  {
    id: 'c10-q9',
    chapter: 10,
    difficulty: 'trap',
    source: 'Lecture 10 – Slide 23',
    question: 'Tại sao sau khi dùng `PrintWriter` để ghi chữ vào file ta PHẢI gọi `pw.close()` (hoặc `pw.flush()`)?',
    options: [
      'Để chuyển dữ liệu từ bộ đệm (buffer) xuống file thực và giải phóng tài nguyên hệ thống; nếu không, dữ liệu có thể chưa được ghi vào file',
      'Vì không gọi close() sẽ gây lỗi biên dịch',
      'Để mã hóa file sang dạng nhị phân',
      'Để tự động xóa file sau khi đọc xong'
    ],
    correctIndex: 0,
    explanation: 'Slide 23: `flush()` đẩy nội dung từ buffer ra file; `close()` vừa flush vừa đóng kết nối và giải phóng tài nguyên.'
  },
  {
    id: 'c10-q10',
    chapter: 10,
    difficulty: 'basic',
    source: 'Lecture 10 – Slide 21 & 24',
    question: 'Việc khởi tạo `new PrintWriter("info.txt")` có thể ném ngoại lệ nào (cần bắt bằng `try-catch` hoặc khai báo `throws`)?',
    options: [
      'ArithmeticException',
      'FileNotFoundException',
      'ArrayIndexOutOfBoundsException',
      'InputMismatchException'
    ],
    correctIndex: 1,
    explanation: 'Slide 21 & 24: `new PrintWriter(...)` có thể ném `FileNotFoundException`.'
  },

  // ==================== CHAPTER 11 (10 câu) ====================
  {
    id: 'c11-q1',
    chapter: 11,
    difficulty: 'basic',
    source: 'Lecture 11 – Slide 4 & 10',
    question: 'Sự khác nhau giữa `System.out.format()` và `String.format()` là gì?',
    options: [
      'System.out.format() in trực tiếp ra console (tương đương printf), còn String.format() trả về một đối tượng String đã định dạng mà không in',
      'String.format() chỉ hỗ trợ định dạng %s, không hỗ trợ %d và %f',
      'System.out.format() ghi ra file còn String.format() in ra console',
      'Cả hai đều có kiểu trả về là void'
    ],
    correctIndex: 0,
    explanation: 'Lecture 11 Slide 4 & 10: `System.out.format()` giống `System.out.printf()`, còn `String.format()` trả về chuỗi kết quả để gán vào biến.'
  },
  {
    id: 'c11-q2',
    chapter: 11,
    difficulty: 'trap',
    source: 'Lecture 11 – Slide 6–7',
    question: 'Kết quả chính xác của `String.format("%05d|%-5d", 15, 15)` là chuỗi nào?',
    options: [
      '"00015|   15"',
      '"00015|15   "',
      '"   15|15000"',
      '"15000|15   "'
    ],
    correctIndex: 1,
    explanation: '`%05d` đệm số 0 đủ 5 ký tự → `"00015"`. `%-5d` căn lề TRÁI đủ 5 ký tự (đệm 3 dấu cách phía sau) → `"15   "`.'
  },
  {
    id: 'c11-q3',
    chapter: 11,
    difficulty: 'trap',
    source: 'Lecture 11 – Slide 8',
    question: 'Kết quả chính xác của `String.format("%9.2s", "abc")` là gì?',
    options: [
      '"      abc" (6 dấu cách + abc)',
      '"       ab" (7 dấu cách + ab)',
      '"ab       " (ab + 7 dấu cách)',
      '"       bc" (7 dấu cách + bc)'
    ],
    correctIndex: 1,
    explanation: 'Lecture 11 Slide 8: `%9.2s` có width = 9, giới hạn tối đa 2 ký tự (cắt bên phải `"abc"` thành `"ab"`), căn phải → 7 dấu cách + `"ab"`.'
  },
  {
    id: 'c11-q4',
    chapter: 11,
    difficulty: 'medium',
    source: 'Lecture 11 – Slide 4–5 & 9',
    question: 'Câu lệnh `System.out.format("%2$S %1$s", "FIT", "hanu");` in ra kết quả nào?',
    code: `System.out.format("%2$S %1$s", "FIT", "hanu");`,
    options: ['FIT hanu', 'HANU FIT', 'hanu FIT', 'FIT HANU'],
    correctIndex: 1,
    explanation: '`%2$S` lấy đối số thứ 2 (`"hanu"`) và chuyển sang IN HOA (`%S`) thành `"HANU"`. `%1$s` lấy đối số thứ 1 (`"FIT"`). Kết quả: `"HANU FIT"`.'
  },
  {
    id: 'c11-q5',
    chapter: 11,
    difficulty: 'medium',
    source: 'Lecture 11 – Slide 7',
    question: 'Mặc định khi viết `System.out.format("%f", 1.5);` (không ghi độ chính xác `.n`), Java in bao nhiêu chữ số sau dấu chấm thập phân?',
    options: ['1 chữ số (1.5)', '2 chữ số (1.50)', '6 chữ số (1.500000)', '4 chữ số (1.5000)'],
    correctIndex: 2,
    explanation: 'Lecture 11 Slide 7: mặc định `%f` có precision = 6 chữ số thập phân (`1.500000`).'
  },
  {
    id: 'c11-q6',
    chapter: 11,
    difficulty: 'basic',
    source: 'Lecture 11 – Slide 16–17',
    question: 'Phương thức `readLine()` của `BufferedReader` trả về giá trị nào khi đã đọc đến cuối file (EOF), và ưu điểm của `BufferedReader` so với `Scanner` là gì?',
    options: [
      'Trả về "" (chuỗi rỗng); chậm hơn Scanner',
      'Trả về null; hiệu năng đọc file lớn tốt hơn Scanner',
      'Trả về -1; chỉ đọc được file nhị phân',
      'Ném FileNotFoundException; không cần FileReader'
    ],
    correctIndex: 1,
    explanation: 'Slide 17: `BufferedReader.readLine()` trả về `null` khi chạm cuối file và chạy nhanh hơn `Scanner` với các tệp lớn.'
  },
  {
    id: 'c11-q7',
    chapter: 11,
    difficulty: 'trap',
    source: 'Lecture 11 – Slide 21',
    question: 'Cách mở file `"data.txt"` để GHI NỐI TIẾP (append) vào cuối mà KHÔNG xóa dữ liệu cũ là gì?',
    options: [
      'PrintWriter pw = new PrintWriter("data.txt", true);',
      'FileWriter fw = new FileWriter("data.txt", true); PrintWriter pw = new PrintWriter(fw);',
      'File f = new File("data.txt", true);',
      'BufferedWriter bw = new BufferedWriter("data.txt", true);'
    ],
    correctIndex: 1,
    explanation: 'Lecture 11 Slide 21: truyền `true` vào `new FileWriter("data.txt", true)` để bật chế độ append, sau đó có thể bọc bằng `PrintWriter(fw)` hoặc `BufferedWriter(fw)`. (Chú ý: `new PrintWriter(out, true)` là autoFlush chứ không phải append!).'
  },
  {
    id: 'c11-q8',
    chapter: 11,
    difficulty: 'basic',
    source: 'Lecture 11 – Slide 22–23',
    question: 'Khái niệm Serialization và hạn chế của nó theo Lecture 11 là gì?',
    options: [
      'Chuyển chuỗi text thành chữ hoa; chỉ dùng được cho String',
      'Chuyển đổi đối tượng thành chuỗi byte để lưu/truyền; hạn chế là lập trình viên không kiểm soát toàn bộ cấu trúc file và phải giải tuần tự (deserialize) bằng CÙNG ngôn ngữ lập trình',
      'Nén file text nhỏ hơn 50%; đọc được bằng mọi ngôn ngữ khác như Python hay C',
      'Chỉ hoạt động trên mảng int, không dùng được cho ArrayList'
    ],
    correctIndex: 1,
    explanation: 'Lecture 11 Slide 22–23: Serialization biến Object → chuỗi byte; tiện lợi nhưng không kiểm soát hết cấu trúc file và bắt buộc deserialize bằng cùng ngôn ngữ.'
  },
  {
    id: 'c11-q9',
    chapter: 11,
    difficulty: 'trap',
    source: 'Lecture 11 – Slide 29 & 31',
    question: 'Khi đọc lại mảng `String[]` từ file nhị phân bằng `ObjectInputStream ois`, câu lệnh nào ĐÚNG?',
    options: [
      'String[] names = ois.readObject();',
      'String[] names = (String[]) ois.readObject();',
      'String[] names = ois.readStringArray();',
      'String[] names = ois.readLine();'
    ],
    correctIndex: 1,
    explanation: '`ois.readObject()` có kiểu trả về là `Object`, nên BẮT BUỘC phải ép kiểu tường minh `(String[])` (hoặc `(ArrayList<String>)`).'
  },
  {
    id: 'c11-q10',
    chapter: 11,
    difficulty: 'basic',
    source: 'Lecture 11 – Slide 24–28',
    question: 'Cặp lớp nào dùng để ghi (serialize) và đọc (deserialize) đối tượng Java với file nhị phân?',
    options: [
      'FileWriter + PrintWriter và FileReader + BufferedReader',
      'FileOutputStream + ObjectOutputStream và FileInputStream + ObjectInputStream',
      'File + Scanner và File + StringBuilder',
      'BufferedWriter + Scanner và BufferedReader + PrintWriter'
    ],
    correctIndex: 1,
    explanation: 'Ghi nhị phân: `FileOutputStream` + `ObjectOutputStream` (`writeObject`). Đọc nhị phân: `FileInputStream` + `ObjectInputStream` (`readObject`).'
  },

  // ==================== CHAPTER 12 (10 câu) ====================
  {
    id: 'c12-q1',
    chapter: 12,
    difficulty: 'basic',
    source: 'Lecture 12 – Slide 2–3',
    question: 'Theo Lecture 12, một màn hình độ phân giải `1920 x 1080` có bao nhiêu pixel, và giá trị RGB `(1.0, 0.5, 0)` biểu diễn màu gì?',
    options: [
      '3,000 pixel và màu tím',
      '2,073,600 pixel và màu cam (orange)',
      '2,073,600 pixel và màu đen',
      '1,080,000 pixel và màu đỏ thuần'
    ],
    correctIndex: 1,
    explanation: 'Slide 2: `1920 × 1080 = 2,073,600` pixels; `(0,0,0)` là đen, `(1.0, 0, 0)` là đỏ thuần, `(1.0, 0.5, 0)` là màu cam (đỏ + một phần lục).'
  },
  {
    id: 'c12-q2',
    chapter: 12,
    difficulty: 'basic',
    source: 'Lecture 12 – Slide 4–7',
    question: 'Để vẽ hình tùy biến lên cửa sổ Swing `JFrame`, quy trình chuẩn được dạy trong Lecture 12 là gì?',
    options: [
      'Vẽ trực tiếp bằng cách gọi `JFrame.drawLine()` trong hàm `main`',
      'Tạo lớp con kế thừa (`extends`) `JPanel`, ghi đè (`@Override`) phương thức `paintComponent(Graphics g)`, rồi thêm `JPanel` vào `JFrame`',
      'Khai báo biến `Graphics g = new Graphics();` trong hàm `main`',
      'Ghi đè hàm `main` của lớp `Color`'
    ],
    correctIndex: 1,
    explanation: 'Slide 5–8 & 11: tạo subclass `extends JPanel`, override `public void paintComponent(Graphics g)`, add panel vào `JFrame`.'
  },
  {
    id: 'c12-q3',
    chapter: 12,
    difficulty: 'trap',
    source: 'Lecture 12 – Slide 5–6',
    question: 'Ai là người gọi phương thức `paintComponent(Graphics g)` và cung cấp tham số `Graphics g`?',
    options: [
      'Lập trình viên phải tự gọi `panel.paintComponent(new Graphics())` trong hàm main',
      'Java (hệ thống Swing) tự động gọi `paintComponent()` khi JPanel hiển thị và tự truyền đối tượng `Graphics` vào',
      'Lớp `Scanner` gọi khi người dùng nhấn Enter',
      'Chỉ chạy khi gọi `JFrame.setSize()`'
    ],
    correctIndex: 1,
    explanation: 'Slide 5–6: ta KHÔNG tự gọi `paintComponent()`; Java tự động thực thi nó khi `JPanel` hiển thị (hoặc khi gọi `repaint()`).'
  },
  {
    id: 'c12-q4',
    chapter: 12,
    difficulty: 'basic',
    source: 'Lecture 12 – Slide 9',
    question: 'Cặp phương thức `f.setLocationRelativeTo(null)` và `f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE)` có tác dụng lần lượt là gì?',
    options: [
      'Ẩn cửa sổ và thu nhỏ cửa sổ',
      'Căn cửa sổ vào chính giữa màn hình và kết thúc chương trình khi người dùng đóng cửa sổ',
      'Phóng to toàn màn hình và ngăn đóng cửa sổ',
      'Đặt kích thước 480x360 và đổi màu nền trắng'
    ],
    correctIndex: 1,
    explanation: 'Slide 9: `setLocationRelativeTo(null)` căn giữa màn hình; `EXIT_ON_CLOSE` đảm bảo tiến trình Java tắt hẳn khi đóng cửa sổ.'
  },
  {
    id: 'c12-q5',
    chapter: 12,
    difficulty: 'trap',
    source: 'Lecture 12 – Slide 12–15',
    question: 'Câu lệnh `g.drawRect(100, 50, 300, 200);` vẽ hình chữ nhật có đặc điểm nào?',
    options: [
      'Góc trên-trái (100, 50) và góc dưới-phải (300, 200)',
      'Góc trên-trái (100, 50), chiều rộng width = 300 và chiều cao height = 200 (chỉ vẽ viền)',
      'Tâm tại (100, 50), chiều rộng 300, chiều cao 200 và tô kín màu',
      'Góc dưới-trái (100, 50), rộng 300, cao 200'
    ],
    correctIndex: 1,
    explanation: 'Slide 14–15: `drawRect(x, y, width, height)` vẽ đường viền hình chữ nhật với góc trên-trái `(x, y)` (gốc tọa độ trên-trái), rộng `width`, cao `height`. Muốn tô kín dùng `fillRect`.'
  },
  {
    id: 'c12-q6',
    chapter: 12,
    difficulty: 'medium',
    source: 'Lecture 12 – Slide 16–17',
    question: 'Khi nào `g.fillOval(x, y, w, h)` vẽ ra một HÌNH TRÒN đặc, và sự khác biệt giữa `drawPolygon` với `drawPolyline` là gì?',
    options: [
      'Khi x == y; drawPolygon tô đặc còn drawPolyline vẽ viền',
      'Khi width == height (w == h); drawPolygon tự nối điểm cuối về điểm đầu thành đa giác kín còn drawPolyline vẽ đường gấp khúc hở',
      'Khi w == 0; cả hai giống hệt nhau',
      'Khi h == 2 * w; drawPolyline chỉ vẽ được 1 đoạn thẳng'
    ],
    correctIndex: 1,
    explanation: 'Slide 16–17: Oval trở thành hình tròn khi `width == height`. `drawPolygon` nối khép kín đa giác, còn `drawPolyline` không nối điểm cuối về điểm đầu.'
  },
  {
    id: 'c12-q7',
    chapter: 12,
    difficulty: 'basic',
    source: 'Lecture 12 – Slide 19',
    question: 'Lệnh nào xóa sạch toàn bộ hình đã vẽ trên một `JPanel` bên trong `paintComponent(Graphics g)`?',
    options: [
      'g.deleteAll();',
      'g.clearRect(0, 0, getWidth(), getHeight());',
      'g.resetPanel();',
      'g.fillLine(0, 0, getWidth(), getHeight());'
    ],
    correctIndex: 1,
    explanation: 'Slide 19: `g.clearRect(0, 0, getWidth(), getHeight());` xóa toàn bộ vùng vẽ của JPanel.'
  },
  {
    id: 'c12-q8',
    chapter: 12,
    difficulty: 'medium',
    source: 'Lecture 12 – Slide 20 & Tutorial 12',
    question: 'Để đọc file ảnh vào bộ nhớ và cắt 1 khung hình (frame) từ bảng sprite (sprite sheet), ta dùng cặp phương thức nào?',
    options: [
      'Scanner.read() và String.substring()',
      'ImageIO.read(File) (trả về BufferedImage) và BufferedImage.getSubimage(x, y, w, h)',
      'FileReader.read() và Graphics.crop()',
      'ObjectInputStream.readObject() và JPanel.cut()'
    ],
    correctIndex: 1,
    explanation: 'Slide 20: `ImageIO.read(imgFile)` trả về `BufferedImage`, vẽ lên panel bằng `g.drawImage(...)`, cắt vùng chữ nhật bằng `getSubimage(...)`.'
  },
  {
    id: 'c12-q9',
    chapter: 12,
    difficulty: 'basic',
    source: 'Lecture 12 – Slide 21',
    question: 'Để tạo hoạt hình (animation) trong Swing như Lecture 12 hướng dẫn, ta kết hợp 2 phương thức nào?',
    options: [
      'JPanel.repaint() để vẽ lại và Thread.sleep(millis) để kiểm soát tốc độ khung hình (frame rate)',
      'JFrame.pack() và System.exit(0)',
      'Graphics.clearRect() và Scanner.nextLine()',
      'Color.setRGB() và Math.random()'
    ],
    correctIndex: 0,
    explanation: 'Slide 21: gọi `repaint()` để yêu cầu Swing vẽ lại panel và `Thread.sleep(millis)` để tạo độ trễ giữa các khung hình.'
  },
  {
    id: 'c12-q10',
    chapter: 12,
    difficulty: 'medium',
    source: 'Tutorial 12 – Activity 1 & 4',
    question: 'Để `JFrame.pack()` tự co cửa sổ vừa đúng kích thước `480 x 360` của custom `JPanel`, ta gọi phương thức nào trong constructor của `JPanel`? Và với ảnh `sprites.png` kích thước `396 x 244` gồm 3 khung ngang đều nhau, kích thước mỗi khung là bao nhiêu?',
    options: [
      'setSize(480, 360) và mỗi khung 132 x 81',
      'setPreferredSize(new Dimension(480, 360)) và mỗi khung 132 x 244',
      'setBounds(480, 360) và mỗi khung 396 x 81',
      'pack(480, 360) và mỗi khung 198 x 122'
    ],
    correctIndex: 1,
    explanation: 'Tutorial 12 Activity 1: gọi `setPreferredSize(new Dimension(480, 360))` trong constructor của JPanel để `f.pack()` co vừa khít. Activity 4: `396 / 3 = 132` → mỗi khung `132 x 244`.'
  }
];
