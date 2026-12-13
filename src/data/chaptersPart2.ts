import { ChapterData } from '../types';

export const CHAPTERS_PART_2: ChapterData[] = [
  {
    id: 7,
    lectureRef: 'Lecture 7',
    tutorialRef: 'Tutorial 7',
    titleVi: 'Xử lý Ngoại lệ, Nạp chồng (Overloading), Phạm vi biến & StringBuilder',
    titleEn: 'Exception, Overloading, Variable Scopes, StringBuilder',
    examWeight: 'Rất cao',
    summary:
      'Cơ chế ném và bắt ngoại lệ try-catch / throw, xóa bộ đệm Scanner khi gặp InputMismatchException, nạp chồng phương thức & constructor (quy tắc chữ ký & binding), 3 cấp độ phạm vi biến (class/method/block), lớp StringBuilder và đệ quy (Tutorial 7).',
    keyTakeaways: [
      'Exception là đối tượng Throwable báo lỗi runtime. Uncaught exception làm dừng chương trình; caught exception cho phép chạy "Plan B" tiếp tục thực thi.',
      'Khi bắt InputMismatchException với Scanner trong vòng lặp, BẮT BUỘC gọi sc.nextLine(); trong khối catch để xả dữ liệu lỗi/ký tự xuống dòng, nếu không sẽ lặp vô hạn!',
      'Method overloading: CÙNG tên, KHÁC danh sách tham số (số lượng hoặc kiểu). Chữ ký (signature) = tên + kiểu tham số. Chỉ khác kiểu trả về là BẤT HỢP LỆ (compile error)!',
      '3 cấp độ scope: Class (global) → Method (local) → Block ({ } của if/for/while/switch/try-catch).',
      'StringBuilder thay thế nối String trong vòng lặp để tránh tạo nhiều đối tượng String tốn hiệu năng; các hàm chính: append, insert, reverse, delete, deleteCharAt, toString.'
    ],
    sections: [
      {
        heading: '1. Exception Handling (try-catch & throw)',
        bullets: [
          'Khối try chứa câu lệnh có khả năng ném Exception; khối catch (ExceptionType e) chạy khi có ngoại lệ khớp loại đó.',
          'Tự tạo và ném ngoại lệ: throw new Exception("Negative number entered"); lấy thông điệp bằng e.getMessage().',
          'Mục tiêu: chương trình không bao giờ bị crash bất ngờ khi người dùng nhập sai hoặc thiếu dữ liệu.'
        ],
        code: {
          title: 'Vòng lặp nhập số nguyên an toàn với try-catch (Lecture 7, Slide 13)',
          code: `int n = 0;
boolean gotIt = false;
while (!gotIt) {
    try {
        System.out.print("Enter an integer: ");
        n = sc.nextInt();
        gotIt = true;
    } catch (Exception e) {
        System.err.println("Nah, don't try to fool me!");
        sc.nextLine(); // BẮT BUỘC xả token sai để tránh vòng lặp vô hạn!
    }
}`
        }
      },
      {
        heading: '2. Method Overloading & Constructor Overloading',
        bullets: [
          'Binding: quá trình trình biên dịch khớp lời gọi hàm với chữ ký (signature = tên + kiểu các tham số) phù hợp.',
          'Ép kiểu tự động (widening) được áp dụng khi binding: nếu có abs(long) và abs(float), gọi abs(int) sẽ tự chọn abs(long), còn gọi abs(double) bị LỖI vì double không tự ép về long hay float.',
          'KHÔNG thể overload nếu cùng tên và cùng danh sách tham số, kể cả khi khác kiểu trả về (vd: public double add(int a, int b) và public int add(int x, int y) → LỖI!).',
          'Constructor overloading cho phép khởi tạo đối tượng rỗng, bán phần, hoặc đầy đủ thuộc tính.'
        ],
        code: {
          title: 'Overloading binding & Constructor overloading (Lecture 7, Slide 23–25)',
          code: `// Chỉ có 2 overload: abs(long x) và abs(float x)
long a = -500;  abs(a); // gọi abs(long)
int b = 10;     abs(b); // gọi abs(long) nhờ tự động mở rộng int -> long
float c = 5.1f; abs(c); // gọi abs(float)
// double d = 300; abs(d); // LỖI BIÊN DỊCH: no suitable method!

// Constructor overloading
public class MyClass {
    int a1; String a2; double a3;
    public MyClass() {}                                  // empty
    public MyClass(int a1, double a3) { ... }            // partial
    public MyClass(int a1, String a2, double a3) { ... } // complete
}`
        }
      },
      {
        heading: '3. 3 cấp độ Phạm vi biến (Variable Scopes) & StringBuilder',
        bullets: [
          'Class (global) scope: khai báo trong class, ngoài mọi method. Biến static truy cập được ở cả static & non-static method; biến non-static CHỈ truy cập được trong non-static method (không truy cập trực tiếp được trong main).',
          'Method (local) scope: khai báo trong method (ngoài block con), không thấy được từ method khác.',
          'Block scope: khai báo trong cặp { } (if/else, for, while, switch, try/catch, hoặc { } độc lập) → ra ngoài { } sẽ lỗi "cannot find symbol".',
          'StringBuilder: append(s), insert(offset, s), reverse(), delete(start, end), deleteCharAt(index), toString(), cùng các hàm giống String (charAt, indexOf, substring, length, replace).'
        ],
        code: {
          title: 'Lỗi block scope & dùng StringBuilder hiệu quả (Lecture 7, Slide 38–42)',
          code: `for (int i = 0; i < 5; i++) {
    System.out.println(i);
}
// System.out.println(i); // LỖI: cannot find symbol (i chỉ sống trong for)

// Dùng StringBuilder thay cho nối String trong vòng lặp
StringBuilder sb = new StringBuilder("Hello");
sb.append(" Java");   // "Hello Java"
sb.insert(5, ",");    // "Hello, Java"
sb.delete(5, 6);      // "Hello Java"
sb.reverse();         // "avaJ olleH"
String result = sb.toString();`
        }
      }
    ],
    traps: [
      {
        title: 'Quên sc.nextLine() trong catch (InputMismatchException)',
        wrong: 'catch (Exception e) { System.out.println("Error"); } // trong while(!gotIt)',
        right: 'catch (Exception e) { System.out.println("Error"); sc.nextLine(); }',
        why: 'Token không hợp lệ vẫn nằm nguyên trong bộ đệm System.in khiến lần lặp kế tiếp tiếp tục đọc đúng token lỗi đó → lặp vô hạn!'
      },
      {
        title: 'Nghĩ rằng khác kiểu trả về là nạp chồng hợp lệ',
        wrong: 'public int sum(int a, int b) và public double sum(int x, int y)',
        right: 'Phải khác số lượng tham số hoặc kiểu dữ liệu tham số (hoặc thứ tự kiểu tham số).',
        why: 'Kiểu trả về KHÔNG thuộc method signature trong Java.'
      },
      {
        title: 'Truy cập biến khai báo trong if / for / while ra bên ngoài',
        wrong: 'if (ok) { int score = 1; } else { int score = 0; } System.out.println(score);',
        right: 'Khai báo int score; trước khối if-else.',
        why: 'Biến khai báo trong khối { } chỉ có phạm vi bên trong khối đó (block scope).'
      }
    ],
    tutorialHighlights: [
      'Employee & EmployeeTester: constructor(name, salary), getName(), getSalary(), raiseSalary(byPercent).',
      'RecursiveDec2Bin & RecursiveStringReverse: viết phương thức ĐỆ QUY đổi thập phân sang nhị phân và đảo chuỗi.',
      'ThousandSeparatingComma: đọc số [1000..999999] kèm try-catch, in có dấu phẩy hàng nghìn (23456 → 23,456).',
      'PasswordStrength: chấm điểm độ mạnh mật khẩu (1–6 điểm → weak / medium / strong).'
    ]
  },
  {
    id: 8,
    lectureRef: 'Lecture 8',
    tutorialRef: 'Tutorial 8',
    titleVi: 'Collection Framework, For-Each, Wrapper Classes & Enum',
    titleEn: 'Collection Classes, For-Each, Wrapper Classes, Enum',
    examWeight: 'Rất cao',
    summary:
      'Toàn bộ các lớp Collection trong chương trình (ArrayList, LinkedList, HashSet, TreeSet, Stack, Queue, HashMap, TreeMap), vòng lặp enhanced for, Wrapper classes & auto-boxing, bulk operations, tiện ích java.util.Arrays, Enum và static import.',
    keyTakeaways: [
      'Collection KHÔNG nhận kiểu primitive (ArrayList<int> là LỖI!) → dùng Wrapper Class (Integer, Double, Character, Boolean...) có auto-boxing / auto-unboxing tự động.',
      'List giữ thứ tự & cho phép trùng; Set KHÔNG trùng & không truy cập bằng index (HashSet không thứ tự, TreeSet tự sắp tăng dần); Map lưu cặp (key, value) với key duy nhất.',
      'Stack là LIFO (Last In, First Out: push/pop/peek); Queue là FIFO (First In, First Out: dùng LinkedList với add/remove/peek).',
      'Sao chép ArrayList: list2 = list1 chỉ copy tham chiếu! Phải viết new ArrayList<>(list1).',
      'Bẫy Arrays.asList(arr): trả về một "view" gắn trực tiếp với mảng gốc — sửa list sẽ làm thay đổi mảng gốc và ngược lại!',
      'Enum chứa tập hằng số cố định (UPPERCASE), so sánh bằng ==, dùng trong switch, lấy toàn bộ bằng EnumName.values().'
    ],
    sections: [
      {
        heading: '1. So sánh các lớp Collection trong Lecture 8',
        bullets: [
          'Wrapper Classes: byte→Byte, boolean→Boolean, char→Character, double→Double, float→Float, int→Integer, long→Long, short→Short.',
          'Enhanced for loop: for (Type var : collection) duyệt được mảng, List, Set, Stack, Queue. Lưu ý var chứa GIÁ TRỊ phần tử, KHÔNG phải chỉ số index.',
          'Bulk ops: addAll(c), putAll(m), containsAll(c), removeAll(c), clear(), toArray() (trả Object[]) vs toArray(new String[0]) (trả String[]).'
        ],
        table: {
          caption: 'Ma trận Collection Classes (Lecture 8)',
          headers: ['Lớp (java.util.*)', 'Cấu trúc / Thứ tự', 'Trùng lặp?', 'Phương thức chính'],
          rows: [
            ['ArrayList<T>', 'Mảng động, giữ thứ tự, có index', 'Có', 'add, add(i,v), get(i), set(i,v), remove(i), size()'],
            ['LinkedList<T>', 'Danh sách liên kết node, nhanh khi chèn/xóa đầu/giữa', 'Có', 'addFirst, add(i,v), remove(i), get(i), size()'],
            ['HashSet<T>', 'Tập hợp không đảm bảo thứ tự, không có index', 'KHÔNG', 'add, remove, contains, size'],
            ['TreeSet<T>', 'Tập hợp tự động sắp xếp tăng dần', 'KHÔNG', 'add, remove, contains, size'],
            ['Stack<T>', 'Ngăn xếp LIFO (vào sau ra trước)', 'Có', 'push (thêm đỉnh), pop (lấy & xóa), peek (xem đỉnh)'],
            ['Queue<T> (LinkedList)', 'Hàng đợi FIFO (vào trước ra trước)', 'Có', 'add (thêm cuối), remove (lấy & xóa đầu), peek (xem đầu)'],
            ['HashMap<K,V>', 'Cặp (key, value), thứ tự key không xác định', 'Key: KHÔNG', 'put(k,v), get(k), keySet(), values(), remove(k), containsKey(k)'],
            ['TreeMap<K,V>', 'Cặp (key, value), key tự sắp xếp tăng dần', 'Key: KHÔNG', 'Giống HashMap']
          ]
        }
      },
      {
        heading: '2. Mẫu code kinh điển: Stack, Queue, HashMap tần suất & Arrays',
        bullets: [
          'put(key, value) trong HashMap: nếu key chưa tồn tại thì thêm mới; nếu đã tồn tại thì GHI ĐÈ giá trị mới.',
          'java.util.Arrays cung cấp các hàm static: sort(), binarySearch() (cần mảng đã sắp!), equals(), fill(), toString(), asList().',
          'System.arraycopy(src, srcPos, dest, destPos, length) sao chép một đoạn mảng sang mảng khác.'
        ],
        code: {
          title: 'Đếm tần suất từ với HashMap & Bẫy Arrays.asList (Lecture 8, Slide 35 & 43)',
          code: `// Đếm tần suất từ (Slide 35)
HashMap<String, Integer> wordFreqs = new HashMap<>();
String[] arr = {"con", "ngua", "da", "da", "con", "ngua", "da"};
for (String s : arr) {
    if (wordFreqs.containsKey(s)) {
        wordFreqs.put(s, wordFreqs.get(s) + 1);
    } else {
        wordFreqs.put(s, 1);
    }
} // Output: {con=2, ngua=2, da=3}

// Bẫy Arrays.asList (Slide 43)
String[] suits = {"Hearts", "Diamonds", "Clubs", "Spades"};
List<String> list1 = new ArrayList<>(Arrays.asList(suits)); // ĐỘC LẬP
List<String> list2 = Arrays.asList(suits);                  // VIEW gắn vào suits!
list2.set(0, "AAA"); // suits[0] cũng biến thành "AAA"!`
        }
      },
      {
        heading: '3. Enum & Static Import',
        bullets: [
          'Enum là kiểu class đặc biệt chứa tập hằng cố định, tránh giá trị sai kiểu String (vd: weekday = "June").',
          'Các hằng viết IN HOA, phân cách bởi dấu phẩy. Dùng == hoặc switch (trong case viết thẳng tên hằng: case MEDIUM:).',
          'Weekday.values() trả về mảng Weekday[] chứa toàn bộ hằng số theo thứ tự khai báo.',
          'import static Weekday.*; cho phép viết MON thay vì Weekday.MON.'
        ],
        code: {
          title: 'Định nghĩa, duyệt và switch với Enum (Lecture 8, Slide 46–51)',
          code: `public enum Level { LOW, MEDIUM, HIGH }

Level myVar = Level.MEDIUM;
switch (myVar) {
    case LOW:    System.out.println("Low"); break;
    case MEDIUM: System.out.println("Medium"); break;
    case HIGH:   System.out.println("High"); break;
}
for (Level lv : Level.values()) {
    System.out.print(lv + " ");
}`
        }
      }
    ],
    traps: [
      {
        title: 'Dùng kiểu primitive trong Generic Collection',
        wrong: 'ArrayList<int> nums = new ArrayList<int>(); // Lỗi compile!',
        right: 'ArrayList<Integer> nums = new ArrayList<>();',
        why: 'Collection chỉ làm việc với kiểu tham chiếu (Object), phải dùng Wrapper class tương ứng (Integer, Double, Character...).'
      },
      {
        title: 'Copy ArrayList bằng dấu =',
        wrong: 'ArrayList<String> copy = original; // Trỏ chung 1 đối tượng!',
        right: 'ArrayList<String> copy = new ArrayList<>(original);',
        why: 'Gán = chỉ sao chép địa chỉ tham chiếu; thêm/xóa trên copy sẽ làm thay đổi original.'
      },
      {
        title: 'Nhầm thứ tự xuất Stack vs Queue & nhầm pop/remove với peek',
        wrong: 'Nghĩ peek() cũng xóa phần tử hoặc Stack xuất theo thứ tự thêm vào',
        right: 'Stack (LIFO): đẩy A,B,C -> pop ra C,B,A. Queue (FIFO): thêm A,B,C -> remove ra A,B,C. peek() KHÔNG xóa phần tử!',
        why: 'Câu hỏi đoán output của chuỗi push/pop/peek và add/remove/peek cực phổ biến trong trắc nghiệm.'
      }
    ],
    tutorialHighlights: [
      'EngVieDictionary: Map<String, String> (HashMap) tra từ Anh-Việt trong vòng lặp chọn 1 (tiếp) / 2 (dừng).',
      'BuildVocabulary: đọc file text, split() + toLowerCase() + Set (HashSet/TreeSet) để lọc từ vựng không trùng.',
      'ScoreChecker: Map<String, Double> tra cứu điểm theo tên sinh viên.',
      'ClassManager: Map<String, List<String>> với menu 2 chức năng: thêm sinh viên vào lớp & hiển thị danh sách lớp.'
    ]
  },
  {
    id: 9,
    lectureRef: 'Lecture 9',
    tutorialRef: 'Tutorial 9',
    titleVi: 'Thuật toán cơ bản: Pseudocode, Tìm kiếm & Sắp xếp',
    titleEn: 'Algorithm Basics (Pseudocode, Search & Sort)',
    examWeight: 'Rất cao',
    summary:
      '3 tiêu chuẩn của thuật toán tốt, đặc điểm & cách viết mã giả (pseudocode), các nguyên nhân ảnh hưởng hiệu năng (I/O vs CPU, bộ nhớ), tìm kiếm tuần tự (Brute-force), Bubble Sort, Selection Sort và Tìm kiếm nhị phân (Binary Search) kèm bảng vết từng bước.',
    keyTakeaways: [
      'Một thuật toán tốt (Good algorithm) phải đạt 3 tính chất: Unambiguous (rõ ràng, không mơ hồ), Executable (khả thi/thực thi được), Terminating (dừng được/hữu hạn).',
      'Pseudocode: độc lập ngôn ngữ (cross-language), thân thiện với người đọc, viết nhanh hơn code & flowchart, KHÔNG biên dịch/chạy được, không có 1 chuẩn cứng duy nhất.',
      'Brute-force (Linear) search: kiểm tra tuần tự từng phần tử, chạy được trên mảng CHƯA sắp xếp, rất chậm nhưng đảm bảo tìm thấy, trả -1 nếu không có.',
      'Selection Sort: lặp tìm vị trí min_pos của phần chưa sắp rồi hoán đổi với list[i]; rất chậm nhưng dễ hiểu và tốn ít bộ nhớ, phù hợp danh sách nhỏ.',
      'Binary Search: BẮT BUỘC danh sách ĐÃ SẮP XẾP! So sánh với list[mid] (mid = (low+high)/2), mỗi bước giảm một nửa phạm vi → chỉ tốn ~log2(N) bước (rất nhanh).'
    ],
    sections: [
      {
        heading: '1. Thuật toán tốt, Pseudocode & Hiệu năng chương trình',
        bullets: [
          'Thuật toán là danh sách các chỉ dẫn từng bước để giải bài toán; chương trình máy tính là thuật toán được biểu diễn bằng một ngôn ngữ lập trình.',
          'Pseudocode tốt cần: không phụ thuộc 1 ngôn ngữ cụ thể, rõ ràng (unambiguous), cân bằng (không quá chi tiết/chung chung), ký hiệu nhất quán và có thụt lề (indentation).',
          'Nguyên nhân gây chậm (lag): I/O time (đĩa, bộ nhớ, màn hình, bàn phím, mạng) và CPU time (tính toán, phép gán).',
          'Yếu tố tốn RAM: biến, mảng, đối tượng, lời gọi phương thức.'
        ]
      },
      {
        heading: '2. Selection Sort & Binary Search (Code Java từ Pseudocode)',
        bullets: [
          'Selection Sort (Lecture 9): vòng ngoài i từ 0 đến n-2, đặt minPos = i; vòng trong j từ i+1 đến n-1 tìm phần tử nhỏ hơn để cập nhật minPos; cuối vòng trong hoán đổi a[i] và a[minPos].',
          'Lưu ý Tutorial 9 Activity 1 có biến thể Selection Sort tạo mảng mới B cùng kích thước A: B[i] = A[p]; A[p] = A[i];.',
          'Binary Search đệ quy: điều kiện dừng (base case) high < low → return -1. Tính mid = (low + high) / 2. Nếu list[mid] > target tìm nửa trái (low, mid-1); nếu list[mid] < target tìm nửa phải (mid+1, high); ngược lại trả về mid.'
        ],
        code: {
          title: 'Cài đặt Selection Sort & Binary Search chuẩn Java (L9 & T9)',
          code: `// Selection Sort tại chỗ (tăng dần)
public static void selectionSort(int[] list) {
    for (int i = 0; i < list.length - 1; i++) {
        int minPos = i;
        for (int j = i + 1; j < list.length; j++) {
            if (list[j] < list[minPos]) {
                minPos = j;
            }
        }
        int temp = list[i];
        list[i] = list[minPos];
        list[minPos] = temp;
    }
}

// Binary Search đệ quy (YÊU CẦU mảng list đã sắp tăng dần!)
public static int binarySearch(int[] a, int k, int low, int high) {
    if (high < low) return -1;
    int mid = (low + high) / 2;
    if (a[mid] == k) return mid;
    else if (a[mid] > k) return binarySearch(a, k, low, mid - 1);
    else return binarySearch(a, k, mid + 1, high);
}`
        }
      },
      {
        heading: '3. So sánh nhanh các thuật toán trong Lecture 9',
        bullets: [
          'Bubble Sort (Slide 16–17): hai vòng lặp lồng, so sánh cặp kề a[j] > a[j+1] rồi swap.',
          'Tìm min/max: khởi tạo min = list[0], duyệt từ phần tử thứ 2 đến hết để cập nhật.'
        ],
        table: {
          caption: 'So sánh Searching & Sorting (Lecture 9)',
          headers: ['Thuật toán', 'Điều kiện đầu vào', 'Tốc độ / Số bước', 'Đặc điểm & Ứng dụng'],
          rows: [
            ['Brute-force Search', 'Mọi danh sách (kể cả lộn xộn)', 'Rất chậm (tối đa N bước)', 'Đảm bảo ra kết quả; dữ liệu ngẫu nhiên, dò mật khẩu'],
            ['Binary Search', 'BẮT BUỘC đã sắp xếp', 'Rất nhanh (~log2(N) bước)', 'Chia đôi vùng tìm mỗi bước; tìm kiếm cơ sở dữ liệu'],
            ['Selection Sort', 'Phần tử so sánh được', 'Rất chậm (N-1 lượt chọn min)', 'Dễ hiểu, ít bộ nhớ, phù hợp danh sách nhỏ'],
            ['Bubble Sort', 'Phần tử so sánh được', 'Chậm (so sánh cặp kề)', 'Đổi chỗ liên tiếp cặp liền kề sai thứ tự']
          ]
        }
      }
    ],
    traps: [
      {
        title: 'Chạy Binary Search trên mảng chưa sắp xếp',
        wrong: 'Dùng binarySearch trên {53, 65, 57, 19, 91, 89}',
        right: 'Phải sắp xếp mảng trước (Arrays.sort hoặc selectionSort) rồi mới gọi binarySearch!',
        why: 'Binary Search loại bỏ một nửa mảng dựa trên giả định mọi phần tử bên trái <= mid <= bên phải.'
      },
      {
        title: 'Nhầm chỉ số 1-based trong pseudocode slide sang 0-based trong Java',
        wrong: 'Viết for (int i = 1; i <= list.length; i++) trong Java -> ArrayIndexOutOfBoundsException!',
        right: 'Trong Java mảng đánh chỉ số 0 .. length - 1: low = 0, high = list.length - 1.',
        why: 'Slide pseudocode Lecture 9 đánh chỉ số từ 1..N (vì không phụ thuộc ngôn ngữ), khi chuyển sang Java bắt buộc đổi về 0..length-1.'
      },
      {
        title: 'Quên điều kiện dừng high < low trong Binary Search',
        wrong: 'if (high <= low) return -1; // Sai khi còn đúng 1 phần tử (low == high)!',
        right: 'if (high < low) return -1;',
        why: 'Khi low == high vẫn còn 1 phần tử tại mid = low cần kiểm tra; chỉ dừng khi high < low.'
      }
    ],
    tutorialHighlights: [
      'SelectionSortDemo: cài đặt đúng mã giả tạo mảng B từ A (B[i] = A[p]; A[p] = A[i];).',
      'BinarySearchDemo: cài đặt binarySearch(int[] a, int k, int low, int high) đệ quy và test.',
      'ArrayIntersectionDemo: cài intersect(Set<Integer> A, Set<Integer> B) trả về C = A ∩ B, đổi chỗ nếu |A| > |B| để duyệt tập nhỏ hơn.'
    ]
  },
  {
    id: 10,
    lectureRef: 'Lecture 10',
    tutorialRef: 'Tutorial 10',
    titleVi: 'Đọc/Ghi File (Phần 1): File, Scanner & PrintWriter',
    titleEn: 'File Input/Output (1)',
    examWeight: 'Rất cao',
    summary:
      'Bộ nhớ bay hơi (RAM) vs không bay hơi (HDD/SSD), lớp java.io.File (chỉ quản lý thông tin & đường dẫn, KHÔNG đọc/ghi nội dung), đường dẫn tuyệt đối vs tương đối, đọc file văn bản bằng Scanner, bẫy ký tự xuống dòng và ghi file bằng PrintWriter (ghi đè, flush, close).',
    keyTakeaways: [
      'RAM là bộ nhớ khả biến (volatile) — mất dữ liệu khi process kết thúc; HDD/SSD/USB là bộ nhớ bất khả biến (non-volatile).',
      'java.io.File CHỈ lưu metadata (tên, đường dẫn, kích thước, tồn tại...) và tạo/xóa/đổi tên/di chuyển — KHÔNG THỂ đọc hay ghi nội dung file!',
      'Đường dẫn tương đối (relative path, khuyến nghị) lấy working directory (thư mục gốc project) làm mốc.',
      'Scanner đọc file: new Scanner(new File("data.txt")). Nhớ gọi sc.nextLine() để xóa \\n thừa giữa nextInt() và nextLine().',
      'PrintWriter("data.txt") sẽ XÓA SẠCH nội dung cũ nếu file đã tồn tại, ném FileNotFoundException, và BẮT BUỘC gọi close() (hoặc flush()) để dữ liệu từ buffer được ghi xuống đĩa!'
    ],
    sections: [
      {
        heading: '1. Lớp java.io.File & Các phương thức thiết yếu',
        bullets: [
          'createNewFile(): tạo file rỗng mới, trả về boolean, BẮT BUỘC xử lý IOException (try-catch hoặc throws).',
          'mkdir(): tạo thư mục, trả về false nếu thất bại (ném SecurityException không bắt buộc catch).',
          'Kiểm tra & thông tin: exists(), isFile(), isDirectory(), getName(), getAbsolutePath(), length() (byte).',
          'Thao tác: delete(), renameTo(File dest) (dùng cho cả đổi tên lẫn di chuyển file sang thư mục khác).'
        ],
        code: {
          title: 'Kiểm tra, tạo file & di chuyển file bằng java.io.File (L10, Slide 7–14)',
          code: `import java.io.File;
import java.io.IOException;

File f = new File("myfile.txt");
try {
    f.createNewFile();
} catch (IOException e) {
    System.out.println(e.getMessage());
}

// Di chuyển / đổi tên an toàn
File src = new File("a.txt");
File dest = new File("some_dir/a.txt");
if (!dest.exists() && src.renameTo(dest)) {
    System.out.println("Move successfully");
}`
        }
      },
      {
        heading: '2. Đọc text file bằng Scanner & Ghi text file bằng PrintWriter',
        bullets: [
          'Scanner kiểm tra còn dữ liệu bằng: hasNext(), hasNextLine(), hasNextInt().',
          'Đọc cả file vào String hiệu năng cao: kết hợp Scanner + StringBuilder + System.lineSeparator().',
          'PrintWriter có print(), println(), write(), printf(), format(), flush(), close().',
          'Nếu quên gọi flush() hoặc close(), dữ liệu vẫn nằm trong bộ đệm (buffer) nên file kết quả sẽ bị trống hoặc thiếu dòng!'
        ],
        code: {
          title: 'Đọc toàn bộ file với Scanner+StringBuilder & Ghi với PrintWriter (L10)',
          code: `// Đọc toàn bộ file văn bản (Slide 19)
Scanner sc = new Scanner(new File("some.txt"));
StringBuilder sb = new StringBuilder();
while (sc.hasNextLine()) {
    sb.append(sc.nextLine());
    sb.append(System.lineSeparator());
}
sc.close();

// Ghi file với PrintWriter (Slide 24)
try {
    PrintWriter pw = new PrintWriter("info.txt");
    pw.println("My info:");
    pw.println("Organization: Hanoi University");
    pw.close(); // tự động flush và đóng tài nguyên!
} catch (FileNotFoundException e) {
    System.out.println("Cannot write to file!");
}`
        }
      }
    ],
    traps: [
      {
        title: 'Quên pw.close() sau khi ghi PrintWriter',
        wrong: 'PrintWriter pw = new PrintWriter("out.txt"); pw.println("Hi"); // file rỗng!',
        right: 'Luôn gọi pw.close(); (hoặc pw.flush() rồi pw.close()) sau khi ghi xong.',
        why: 'PrintWriter ghi qua bộ đệm (buffer); không flush/close thì nội dung chưa được đẩy xuống file vật lý.'
      },
      {
        title: 'Bỏ sót dòng khi gọi sc.nextLine() ngay sau sc.nextInt()',
        wrong: 'int b = sc.nextInt(); String s = sc.nextLine(); // s bị thành "" (chuỗi rỗng)!',
        right: 'int b = sc.nextInt(); sc.nextLine(); // xóa \\n thừa\nString s = sc.nextLine();',
        why: 'nextInt() chỉ đọc các chữ số và để lại ký tự xuống dòng \\n trong buffer; lệnh nextLine() kế tiếp đọc ngay \\n đó thành chuỗi rỗng.'
      },
      {
        title: 'Nhầm java.io.File đọc/ghi được nội dung file',
        wrong: 'Nghĩ lớp File có hàm readLine() hay write()',
        right: 'File chỉ đại diện đường dẫn & metadata; đọc dùng Scanner/BufferedReader, ghi dùng PrintWriter/BufferedWriter.',
        why: 'Lecture 10 Slide 15 nhấn mạnh riêng mục "What it\'s not capable of: Read/Write content".'
      }
    ],
    tutorialHighlights: [
      'BasicFileIO: ghi "Hello, World!" ra hello.txt bằng PrintWriter, đóng lại, mở đọc bằng Scanner và in ra.',
      'RemoveBlanks: đọc input.txt, bỏ các dòng trắng (line.trim().isEmpty()) và ghi các dòng có chữ ra output.txt.',
      'LineNumbers: đọc mary.txt và ghi sang mary2.txt kèm đánh số dòng "1. ...", "2. ...".'
    ]
  },
  {
    id: 11,
    lectureRef: 'Lecture 11',
    tutorialRef: 'Tutorial 11',
    titleVi: 'Đọc/Ghi File (Phần 2): Định dạng chuỗi, Buffered I/O & Serialization',
    titleEn: 'File Input/Output (2): Format, BufferedReader/Writer & Serialization',
    examWeight: 'Rất cao',
    summary:
      'In định dạng System.out.format() / printf() / String.format() với đầy đủ bộ định dạng (%d, %x, %f, %s, %S, %n, %%, độ rộng, căn trái/phải, đệm 0, cắt chuỗi, chỉ số đối số), BufferedReader/BufferedWriter, ghi nối tiếp (append) và tuần tự hóa đối tượng (ObjectOutputStream / ObjectInputStream).',
    keyTakeaways: [
      'System.out.format() giống hệt System.out.printf(); String.format() trả về chuỗi đã định dạng thay vì in ra màn hình.',
      'Mặc định %f in 6 chữ số thập phân và mọi specifier căn lề PHẢI; dấu trừ (-) để căn lề TRÁI; số 0 để đệm số 0; %.2s CẮT bớt chuỗi còn tối đa 2 ký tự.',
      'BufferedReader(new FileReader("...")) đọc từng dòng bằng readLine() (trả về null khi hết file), nhanh hơn Scanner với file lớn.',
      'Ghi nối tiếp KHÔNG xóa nội dung cũ: new FileWriter("data.txt", true) (có thể bọc thêm BufferedWriter hoặc PrintWriter).',
      'Serialization biến Object thành chuỗi byte (FileOutputStream + ObjectOutputStream.writeObject()); De-serialization đọc lại bằng FileInputStream + ObjectInputStream.readObject() (PHẢI ép kiểu từ Object!).'
    ],
    sections: [
      {
        heading: '1. Bộ định dạng Format Specifiers (Cực hay ra trắc nghiệm!)',
        bullets: [
          'Cú pháp: System.out.format(format_string, arg1, arg2...). Trừ %% và %n, mỗi specifier phải khớp 1 đối số.',
          'Chọn đối số theo vị trí: %2$s %1$s với ("FIT", "HANU") in ra "HANU FIT".',
          '%x in số nguyên hệ thập lục phân (hex); %S tự đổi chuỗi sang IN HOA; %n là xuống dòng chuẩn hệ điều hành; %% in dấu %.'
        ],
        table: {
          caption: 'Bảng tra cứu Format Specifiers (Lecture 11, Slide 4–9)',
          headers: ['Specifier', 'Ý nghĩa', 'Ví dụ gọi', 'Kết quả chính xác'],
          rows: [
            ['%5d', 'Int rộng >=5, căn phải, đệm space', 'format("%5d", 15)', '"   15" (3 dấu cách)'],
            ['%05d', 'Int rộng >=5, đệm số 0', 'format("%05d", 15)', '"00015"'],
            ['%-5d', 'Int rộng >=5, căn TRÁI', 'format("%-5d", 15)', '"15   " (3 dấu cách sau)'],
            ['%10f', 'Float/Double rộng 10, mặc định 6 lẻ', 'format("%10f", 1.5)', '"  1.500000" (2 space)'],
            ['%-10.2f', 'Rộng 10, 2 chữ số lẻ, căn trái', 'format("%-10.2f", 1.5)', '"1.50      " (6 space)'],
            ['%010.3f', 'Rộng 10, 3 chữ số lẻ, đệm 0', 'format("%010.3f", 1.5)', '"000001.500"'],
            ['%9.2s', 'Rộng 9, CẮT chỉ lấy 2 ký tự đầu', 'format("%9.2s", "abc")', '"       ab" (7 space)'],
            ['%S / %x / %%', 'IN HOA / Hex / Dấu %', 'format("%S %d%%", "hi", 10)', '"HI 10%"']
          ]
        }
      },
      {
        heading: '2. BufferedReader, BufferedWriter & Append Mode',
        bullets: [
          'FileReader đọc từng ký tự (int read()); bọc trong BufferedReader để đọc từng dòng (String readLine() trả null tại EOF).',
          'FileWriter ghi file (mặc định xóa nội dung cũ); bọc trong BufferedWriter cung cấp write(), newLine(), flush(), close() (đều có thể ném IOException).',
          'Chế độ ghi nối tiếp (append): truyền true làm tham số thứ 2 của FileWriter.'
        ],
        code: {
          title: 'Đọc với BufferedReader & Ghi nối tiếp Append (Lecture 11, Slide 15 & 21)',
          code: `// Đọc file lớn bằng BufferedReader
BufferedReader br = new BufferedReader(new FileReader("text.txt"));
StringBuilder sb = new StringBuilder();
String line;
while ((line = br.readLine()) != null) {
    sb.append(line).append(System.lineSeparator());
}
br.close();

// Ghi nối tiếp (KHÔNG xóa dữ liệu cũ)
FileWriter fw = new FileWriter("data.txt", true);
PrintWriter pw = new PrintWriter(fw);
pw.println("New appended line");
pw.close();`
        }
      },
      {
        heading: '3. Data Serialization & De-serialization',
        bullets: [
          'Serialization: chuyển đổi đối tượng Java thành chuỗi byte để lưu file (.bin) hoặc gửi qua mạng giữ nguyên cấu trúc dữ liệu.',
          'Ưu điểm: tiện lợi, không cần tự thiết kế cấu trúc file text. Nhược điểm: không kiểm soát toàn bộ định dạng file và phải deserialize bằng CÙNG ngôn ngữ lập trình.',
          'Ghi nhị phân: FileOutputStream → ObjectOutputStream (writeObject, writeInt, writeDouble, writeFloat, writeLong, writeBoolean, writeChars, close).',
          'Đọc nhị phân: FileInputStream → ObjectInputStream (Object readObject() cần ép kiểu, readInt, readDouble..., close). Thứ tự đọc PHẢI khớp thứ tự ghi!'
        ],
        code: {
          title: 'Lưu & nạp ArrayList<String> bằng Object Stream (L11 & T11)',
          code: `// SaveObject (Serialization)
ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream("data.bin"));
oos.writeObject(list);
oos.close();

// LoadObject (De-serialization)
ObjectInputStream ois = new ObjectInputStream(new FileInputStream("data.bin"));
ArrayList<String> loaded = (ArrayList<String>) ois.readObject(); // phải cast!
ois.close();`
        }
      }
    ],
    traps: [
      {
        title: 'Quên ép kiểu giá trị trả về của ois.readObject()',
        wrong: 'String[] names = ois.readObject(); // Lỗi compile: Object cannot convert to String[]',
        right: 'String[] names = (String[]) ois.readObject();',
        why: 'readObject() luôn trả về kiểu Object nên bắt buộc ép kiểu tường minh về đúng kiểu đã ghi.'
      },
      {
        title: 'Quên %f mặc định có 6 chữ số thập phân & %.2s cắt chuỗi',
        wrong: 'Nghĩ format("%f", 1.5) in "1.5" hoặc "%9.2s" không cắt "abc"',
        right: '"%f" in "1.500000" (6 chữ số sau dấu chấm); "%9.2s" cắt "abc" còn "ab" căn phải độ rộng 9!',
        why: 'Cả hai đều có mặt trong bảng ví dụ Lecture 11 Slide 7–8.'
      },
      {
        title: 'Ghi sai điều kiện vòng lặp đọc BufferedReader (gây nối chuỗi "null")',
        wrong: 'while (line != null) { line = br.readLine(); sb.append(line); } // Nối thêm chữ "null" ở cuối!',
        right: 'while ((line = br.readLine()) != null) { sb.append(line); }',
        why: 'Phải kiểm tra kết quả readLine() != null TRƯỚC khi append vào StringBuilder.'
      }
    ],
    tutorialHighlights: [
      'MenuDriven (T11 Activity 1): chương trình menu console chuẩn mô-đun (mỗi lựa chọn gọi 1 static method, lặp while (n != 5), cẩn thận \\n của Scanner).',
      'SaveObject & LoadObject (T10/T11): ghi & đọc ArrayList<String> bằng ObjectOutputStream / ObjectInputStream.'
    ]
  },
  {
    id: 12,
    lectureRef: 'Lecture 12',
    tutorialRef: 'Tutorial 12',
    titleVi: 'Đồ họa Java: Swing JFrame, JPanel, Graphics, Ảnh & Hoạt hình',
    titleEn: 'Java Graphics (Swing & AWT)',
    examWeight: 'Trung bình',
    summary:
      'Khái niệm đồ họa thấp/cao (Pixel, Resolution, RGB, Image, 2D/3D animation), tạo cửa sổ JFrame, tùy biến JPanel bằng kế thừa extends & ghi đè @Override paintComponent(Graphics g), hệ tọa độ vẽ hình (Line, Rect, Oval, Polygon, String, Clear), tải & cắt sprite bằng BufferedImage và animation với repaint() + Thread.sleep().',
    keyTakeaways: [
      'Hệ màu RGB: (0,0,0) đen, (1.0,0,0) đỏ thuần, (1.0,0.5,0) cam; độ phân giải 1920x1080 = 2,073,600 pixel. Ảnh là ma trận 2D của các pixel.',
      'Để vẽ lên cửa sổ: tạo lớp con extends JPanel và ghi đè (@Override) public void paintComponent(Graphics g). KHÔNG tự gọi paintComponent() — Java tự động gọi khi JPanel hiển thị!',
      'Hệ tọa độ AWT/Swing: gốc (0, 0) ở góc TRÊN-TRÁI; trục X tăng sang phải, trục Y tăng xuống DƯỚI.',
      'Thiết lập JFrame chuẩn: add(panel, BorderLayout.CENTER), setSize(...) hoặc pack() (kèm panel.setPreferredSize(new Dimension(w, h))), setLocationRelativeTo(null) (căn giữa màn hình), setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE), setVisible(true).',
      'Ảnh & Animation: ImageIO.read(File) → BufferedImage, cắt khung sprite bằng getSubimage(x,y,w,h), vẽ lại bằng repaint() và chỉnh tốc độ khung hình bằng Thread.sleep(millis).'
    ],
    sections: [
      {
        heading: '1. Kiến trúc JFrame + Custom JPanel & Ghi đè (Overriding)',
        bullets: [
          'GUI (Graphical User Interface) đối lập với console app.',
          'Subclass (lớp con) kế thừa Superclass (JPanel) bằng từ khóa extends.',
          'Method Overriding: khai báo phương thức trong lớp con có CÙNG chữ ký với phương thức của lớp cha (paintComponent(Graphics g)).',
          'Color: dùng hằng có sẵn (Color.RED, Color.BLUE, Color.WHITE, Color.BLACK) hoặc new Color(float r, float g, float b).'
        ],
        code: {
          title: 'Khung chương trình Swing chuẩn + RedCrossPanel (Lecture 12 & Tutorial 12)',
          code: `import javax.swing.*;
import java.awt.*;

public class RedCrossPanel extends JPanel {
    public RedCrossPanel() {
        setPreferredSize(new Dimension(450, 450));
    }
    @Override
    public void paintComponent(Graphics g) {
        g.setColor(Color.RED);
        g.fillOval(0, 0, 450, 450);       // hình tròn đường kính 450
        g.setColor(Color.WHITE);
        g.fillRect((450-110)/2, (450-300)/2, 110, 300); // thanh dọc
        g.fillRect((450-300)/2, (450-110)/2, 300, 110); // thanh ngang
    }
}

public class RedCrossDemo {
    public static void main(String[] args) {
        JFrame f = new JFrame("Red Cross");
        f.add(new RedCrossPanel(), BorderLayout.CENTER);
        f.pack(); // tự co cửa sổ vừa khít preferredSize của JPanel
        f.setLocationRelativeTo(null); // căn giữa màn hình
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        f.setVisible(true);
    }
}`
        }
      },
      {
        heading: '2. Các phương thức vẽ của Graphics, Ảnh & Hoạt hình',
        bullets: [
          'Mọi hình chữ nhật / oval đều truyền (x, y, width, height) với (x, y) là góc trên-trái của khung bao — riêng drawLine truyền (x1, y1, x2, y2)!',
          'drawOval / fillOval vẽ hình tròn khi width == height.',
          'drawPolygon khép kín đa giác, drawPolyline vẽ đường gấp khúc hở.',
          'Xóa toàn bộ JPanel: g.clearRect(0, 0, getWidth(), getHeight());.'
        ],
        table: {
          caption: 'Tóm tắt API Đồ họa (Lecture 12)',
          headers: ['Lớp / Phương thức', 'Tham số & Chức năng'],
          rows: [
            ['g.setColor(Color c)', 'Đổi màu nét vẽ/tô hiện tại'],
            ['g.drawLine(x1, y1, x2, y2)', 'Vẽ đoạn thẳng nối 2 điểm'],
            ['g.drawRect / fillRect(x, y, w, h)', 'Vẽ viền / tô đặc hình chữ nhật'],
            ['g.drawOval / fillOval(x, y, w, h)', 'Vẽ viền / tô đặc hình oval (tròn nếu w == h)'],
            ['g.drawPolygon / drawPolyline(x[], y[], n)', 'Vẽ đa giác kín / đường gấp khúc từ mảng tọa độ'],
            ['g.setFont(f) & g.drawString(str, x, y)', 'Đổi font & vẽ chữ tại tọa độ (x, y)'],
            ['g.clearRect(0, 0, getWidth(), getHeight())', 'Xóa sạch toàn bộ vùng vẽ JPanel'],
            ['ImageIO.read(file) / getSubimage(x,y,w,h)', 'Đọc file ảnh sang BufferedImage / cắt 1 khung sprite'],
            ['panel.repaint() & Thread.sleep(ms)', 'Yêu cầu vẽ lại JPanel / tạm dừng điều khiển FPS']
          ]
        }
      }
    ],
    traps: [
      {
        title: 'Nhầm tham số drawRect/fillOval với drawLine',
        wrong: 'g.drawRect(100, 50, 400, 250) nghĩ (400, 250) là tọa độ góc dưới-phải',
        right: 'Tham số 3 & 4 của Rect và Oval là WIDTH và HEIGHT, chỉ có drawLine dùng (x1, y1, x2, y2)!',
        why: 'Lecture 12 Slide 14–16 minh họa rõ: drawRect(100, 50, 300, 200) bắt đầu ở (100,50) rộng 300 cao 200.'
      },
      {
        title: 'Quên setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE)',
        wrong: 'Đóng cửa sổ JFrame nhưng chương trình Java vẫn chạy ngầm không thoát',
        right: 'f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);',
        why: 'Mặc định khi tắt cửa sổ Swing, tiến trình JVM vẫn tiếp tục sống nếu không đặt EXIT_ON_CLOSE.'
      },
      {
        title: 'Cố tự gọi p.paintComponent(g) trong main()',
        wrong: 'p.paintComponent(null);',
        right: 'Không tự gọi paintComponent; Java tự gọi khi hiển thị hoặc khi ta gọi p.repaint().',
        why: 'Đối tượng Graphics g do hệ thống Swing cấp phát và truyền vào paintComponent.'
      }
    ],
    tutorialHighlights: [
      'BlankWindow: custom JPanel gọi setPreferredSize(new Dimension(480, 360)) + JFrame gọi pack() và setLocationRelativeTo(null).',
      'RedCrossPanel: vẽ dấu cộng trắng trên nền tròn đỏ 450x450.',
      'PokemonTrainer: tải ảnh bằng ImageIO.read() và vẽ căn giữa cửa sổ bằng g.drawImage().',
      'WalkingAnimation: cắt sprites.png (396x244) thành 3 frame 132x244 bằng getSubimage(), lặp repaint() + Thread.sleep(333).',
      'BouncingBall: kiểm tra chạm biên trái/phải của panel để đảo dấu vận tốc.'
    ]
  }
];
