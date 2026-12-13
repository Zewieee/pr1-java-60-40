import { ChapterData } from '../types';

export const CHAPTERS_PART_1: ChapterData[] = [
  {
    id: 1,
    lectureRef: 'Lecture 1',
    tutorialRef: 'Tutorial 1',
    titleVi: 'Nhập môn Java, Biến & Kiểu dữ liệu cơ bản',
    titleEn: 'Getting Started & Introduction to Java',
    examWeight: 'Cao',
    summary:
      'Cấu trúc chương trình Java đầu tiên, quy trình biên dịch javac/java, 3 loại lỗi, 8 kiểu dữ liệu nguyên thủy (kích thước & giá trị mặc định), quy tắc đặt tên định danh (identifier), chia số nguyên vs số thực và bài toán chia lấy dư %.',
    keyTakeaways: [
      'Thuật toán (Algorithm) gồm 3 thành phần: tập bước đơn giản, luồng điều khiển (flow of control), và điều kiện dừng (means of determining when to stop).',
      'Java ra đời năm 1995 (James Gosling), khẩu hiệu "Write once, run anywhere", là ngôn ngữ OOP đa nền tảng. Các bản LTS: Java 8, 11, 17, 21.',
      'Tên file phải trùng chính xác tên public class + .java. Lệnh javac HelloWorld.java tạo HelloWorld.class; chạy bằng java HelloWorld (không kèm .class).',
      '5 / 2 trả về 2 (integer division); muốn ra 2.5 phải viết 5.0 / 2 hoặc ép kiểu sang double.'
    ],
    sections: [
      {
        heading: '1. Chu trình biên dịch, JDK/JRE/JVM & 3 loại lỗi',
        bullets: [
          'Chu trình phát triển: Write (mã nguồn .java) → Compile (javac → bytecode .class) → Run (java chạy trên JVM).',
          'JDK (Java Development Kit) chứa compiler javac + công cụ phát triển + JRE; JRE (Java Runtime Environment) chứa thư viện chuẩn + JVM; JVM (Java Virtual Machine) thực thi bytecode.',
          '3 loại lỗi kinh điển: (1) Syntax error — sai cú pháp, KHÔNG biên dịch được; (2) Semantic error — đúng cú pháp nhưng vô nghĩa, biên dịch được nhưng lỗi lúc chạy (runtime); (3) Logic / Unintended meaning — không theo thuật toán, chạy không crash nhưng ra kết quả sai.',
          'Hàm main luôn có chữ ký: public static void main(String[] args) (tên args có thể đổi).'
        ],
        code: {
          title: 'HelloWorld.java — Cấu trúc tối thiểu & 3 dạng comment',
          code: `// Single-line comment
/* Block comment
   nhiều dòng */
/** Javadoc comment */
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello World"); // in xong xuống dòng
        System.out.print("Age: ");         // in không xuống dòng
        System.out.println(2021 - 2002);   // in giá trị biểu thức: 19
    }
}`
        }
      },
      {
        heading: '2. 8 Kiểu dữ liệu nguyên thủy (Primitive Data Types)',
        bullets: [
          'Biến (variable) là tên đại diện cho giá trị; Literal là biểu diễn giá trị trong mã nguồn (19 là integer literal, "Quan" là String literal).',
          'Không thể khai báo lại một biến đã tồn tại trong cùng phạm vi.',
          'Quy tắc Identifier: gồm chữ cái (a-z, A-Z), chữ số (0-9), dấu gạch dưới (_) và dấu đô la ($). Ký tự đầu KHÔNG được là chữ số. Không chứa dấu cách hay gạch ngang (-).'
        ],
        table: {
          caption: 'Bảng 8 kiểu Primitive (Lecture 1, Slide 36)',
          headers: ['Kiểu', 'Mô tả', 'Mặc định', 'Kích thước', 'Miền giá trị'],
          rows: [
            ['boolean', 'Đúng hoặc Sai', 'false', '1 bit', 'false, true'],
            ['byte', 'Số nguyên rất nhỏ', '0', '8 bits', '-128 .. 127 (-2^7 .. 2^7-1)'],
            ['short', 'Số nguyên nhỏ', '0', '16 bits', '-2^15 .. 2^15-1'],
            ['int', 'Số nguyên', '0', '32 bits', '-2^31 .. 2^31-1'],
            ['long', 'Số nguyên lớn', '0', '64 bits', '-2^63 .. 2^63-1'],
            ['float', 'Số thực', '0.0', '32 bits', '1.424e-45 .. 3.4028e38'],
            ['double', 'Số thực chính xác cao', '0.0', '64 bits', '4.9406e-324 .. 1.7977e308'],
            ['char', 'Ký tự UTF-16', '\\u0000', '16 bits', '\\u0000 .. \\uFFFF']
          ]
        }
      },
      {
        heading: '3. Biểu thức, Phép gán & Chia nguyên / Modulo',
        bullets: [
          'Expression (biểu thức) là đoạn mã định giá thành 1 giá trị duy nhất (vd: 15 + 3, 6 > 5, a + 1).',
          'Statement (câu lệnh) thực hiện một hành động và kết thúc bằng dấu chấm phẩy (;).',
          'Phép gán <variable> = <expression>; tính vế phải trước rồi lưu vào vế trái (x = x + 1 khác phương trình toán học!).',
          'Chia nguyên vs Chia thực: 5 / 3 → 1; 5 % 3 → 2 (số dư); 5.0 / 3.0 → 1.6667.'
        ],
        code: {
          title: 'Mẫu tách đơn vị bằng / và % (Lecture 1 Slide 64–66 & Tutorial 1)',
          code: `// Đổi 34932 giây sang giờ, phút, giây -> 9h, 42m, 12s
int totalSec = 34932;
int h = totalSec / 3600;
int m = (totalSec % 3600) / 60;
int s = totalSec % 60;
System.out.println(h + "h, " + m + "m, " + s + "s");

// CoinConverter (T1): 1 quan=100 dong, 1 dong=10 hao, 1 hao=10 xu
int xu = 483274;
int quan = xu / 10000;
int dong = (xu % 10000) / 100;
int hao  = (xu % 100) / 10;
int remXu = xu % 10;`
        }
      }
    ],
    traps: [
      {
        title: 'Chia hai số int bị cụt phần thập phân',
        wrong: 'double c = 5 / 2; // c = 2.0 chứ không phải 2.5!',
        right: 'double c = 5.0 / 2; // hoặc (double) 5 / 2 -> 2.5',
        why: 'Cả 5 và 2 đều là int nên Java thực hiện chia nguyên ra 2 trước, sau đó mới gán sang double thành 2.0.'
      },
      {
        title: 'Định danh (Identifier) không hợp lệ',
        wrong: 'int my-age = 19; int 1000words = 5; int Hello world = 1;',
        right: 'int my_age = 19; int _1000words = 5; int $address = 1;',
        why: 'Identifier cấm gạch ngang (-), dấu cách, và không được bắt đầu bằng chữ số; chỉ cho phép chữ, số, _ và $.'
      },
      {
        title: 'Nhầm lẫn thứ tự phép tính BMI',
        wrong: 'double bmi = weight / height * height; // Sai! Tính (weight/height)*height',
        right: 'double bmi = weight / (height * height);',
        why: 'Phép / và * cùng độ ưu tiên và kết hợp từ trái sang phải, nên thiếu ngoặc sẽ sai công thức.'
      }
    ],
    tutorialHighlights: [
      'PrintMyAge: tính tuổi 2021 - birthYear, chạy bằng cả CMD (javac/java) lẫn IntelliJ IDEA.',
      'BMI: weight / (height * height) dùng kiểu double và nối chuỗi bằng +.',
      'TriangleArea: diện tích tam giác b * hb / 2 (chú ý 2.0 nếu b, hb là int).',
      'CoinConverter: đổi 483274 xu → 48 quan, 32 dong, 7 hao, 4 xu.'
    ]
  },
  {
    id: 2,
    lectureRef: 'Lecture 2',
    tutorialRef: 'Tutorial 2',
    titleVi: 'Kiểu char/String, Rẽ nhánh if-else & Nhập liệu Scanner',
    titleEn: 'More Data Types, Decision Control & Basic Input',
    examWeight: 'Rất cao',
    summary:
      'Kiểu char (2 bytes Unicode/ASCII), thao tác String cơ bản (charAt, length, substring, replace), số thực float vs double, biểu thức Boolean & bảng chân trị, rẽ nhánh if / if-else / if-else-if, nhập bàn phím với Scanner và so sánh chuỗi bằng .equals().',
    keyTakeaways: [
      'Số thực mặc định trong Java là double: viết float a = 1.65; bị lỗi incompatible types, phải thêm hậu tố f (1.65f).',
      'char chiếm 2 bytes (0..65535), lưu ký tự UTF-16 hoặc mã nguyên tương ứng (char x = 65 là \'A\').',
      's.substring(beginIndex, endIndex) lấy từ beginIndex đến endIndex - 1 (KHÔNG gồm endIndex).',
      'KHÔNG BAO GIỜ dùng == để so sánh nội dung String — phải dùng s1.equals(s2).',
      'Gói java.lang.* tự động được import; dùng Scanner phải viết import java.util.Scanner;.'
    ],
    sections: [
      {
        heading: '1. Kiểu char, float literal & String cơ bản',
        bullets: [
          'char lưu 1 ký tự trong nháy đơn \'...\', có thể gán thẳng số nguyên (char x = 65; -> \'A\') hoặc ép sang int để xem mã Unicode (int d = \'Ắ\'; -> 7854).',
          'String nối bằng dấu + KHÔNG tự chèn khoảng trắng; có thể nối String với bất kỳ kiểu dữ liệu nào.',
          'Các hàm String cốt lõi ở Lecture 2: charAt(i), length(), toLowerCase(), toUpperCase(), replace(old, new), substring(start, end).'
        ],
        code: {
          title: 'String operations & trích xuất mã lớp (Lecture 2, Slide 8–10)',
          code: `String str = "Programming";
str.charAt(0);        // 'P'
str.length();         // 11
str.toLowerCase();    // "programming"
str.toUpperCase();    // "PROGRAMMING"
str.replace("m", "n");// "Progranning"
str.substring(1, 4);  // "rog" (chỉ số 1, 2, 3)

String cls = "1C20";
String num  = cls.substring(0, 1); // "1"
String dept = cls.substring(1, 2); // "C"
String year = cls.substring(2, 4); // "20"`
        }
      },
      {
        heading: '2. Biểu thức Boolean, Flowchart & Cấu trúc if-else',
        bullets: [
          'Toán tử so sánh: ==, !=, <, >, <=, >=. Toán tử logic: && (AND — đúng khi cả hai đúng), || (OR — đúng khi ít nhất một đúng), ! (NOT — đảo ngược).',
          'Lưu đồ (Flowchart) trong môn PR1 dùng 3 ký hiệu chính: Mũi tên (Flowline), Hình chữ nhật (Steps), Hình thoi (Decision).',
          'Khối lệnh chỉ có 1 câu lệnh có thể bỏ ngoặc nhọn { } (nhưng khuyên luôn viết đủ để tránh bẫy logic).',
          'Chuỗi if ... else if ... else: nhánh đầu tiên có điều kiện true sẽ chạy, các nhánh sau bị bỏ qua.'
        ],
        code: {
          title: 'Thang điểm chữ HANU (Lecture 2, Slide 27–28)',
          code: `double s = 7;
if (s < 6)
    System.out.println("Grade: F");
else if (s < 7) // tương đương s >= 6 && s < 7
    System.out.println("Grade: D");
else if (s < 8)
    System.out.println("Grade: C");
else if (s < 9)
    System.out.println("Grade: B");
else
    System.out.println("Grade: A");`
        }
      },
      {
        heading: '3. Nhập dữ liệu với Scanner & Validation',
        bullets: [
          'System.in đại diện bàn phím; System.out đại diện màn hình console.',
          'Scanner sc = new Scanner(System.in); hỗ trợ: nextInt(), nextLong(), nextDouble(), nextFloat(), nextLine() (cả dòng), next() (1 từ).',
          'Có thể nhập nhiều giá trị cách nhau bởi dấu cách trên 1 dòng bằng chuỗi nextInt()/nextDouble().',
          'Validation (kiểm tra đầu vào): luôn kiểm tra dữ liệu hợp lệ (ví dụ rút số tiền âm làm tăng số dư ngân hàng!).'
        ],
        code: {
          title: 'Đăng nhập & so sánh String chuẩn (Lecture 2, Slide 42)',
          code: `import java.util.Scanner;

public class Login {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter the password: ");
        String password = sc.nextLine();
        if (password.equals("abc123")) {
            System.out.println("Login successful!");
        }
    }
}`
        }
      }
    ],
    traps: [
      {
        title: 'Dùng == so sánh 2 String',
        wrong: 'if (password == "abc123") // Sai! So sánh địa chỉ tham chiếu',
        right: 'if (password.equals("abc123"))',
        why: 'Chuỗi nhập từ Scanner là đối tượng String mới trên bộ nhớ, địa chỉ khác với literal "abc123" nên == trả về false dù nội dung giống hệt.'
      },
      {
        title: 'Quên hậu tố f khi khai báo float',
        wrong: 'float a = 1.65; // Lỗi biên dịch: incompatible types',
        right: 'float a = 1.65f; // hoặc dùng double a = 1.65;',
        why: 'Mọi hằng số thực trong Java mặc định là double (64-bit), không tự gán vào float (32-bit).'
      },
      {
        title: 'Nhầm next() với nextLine()',
        wrong: 'String fullName = sc.next(); // Nhập "Nguyen Van A" chỉ lấy "Nguyen"',
        right: 'String fullName = sc.nextLine();',
        why: 'sc.next() dừng ngay khi gặp khoảng trắng đầu tiên, còn sc.nextLine() đọc cả dòng tới ký tự xuống dòng.'
      }
    ],
    tutorialHighlights: [
      'MaxOfThree: tìm số lớn nhất trong 3 số nguyên a, b, c.',
      'Floating-point classifier: phân loại zero / small (<1) / large (>1000) + positive/negative bằng chuỗi ghép.',
      'Leap Year: chia hết 400 HOẶC (chia hết 4 VÀ không chia hết 100). Test 1600, 1700, 2012, 2010.',
      'Quadratic Equation ax^2 + bx + c = 0: xử lý đủ a=0,b=0,c=0; vô nghiệm; bậc 1; delta < 0; 2 nghiệm dùng Math.sqrt().'
    ]
  },
  {
    id: 3,
    lectureRef: 'Lecture 3',
    tutorialRef: 'Tutorial 3',
    titleVi: 'Ép kiểu, Độ ưu tiên toán tử, String mở rộng & Vòng lặp for',
    titleEn: 'Type Casting, Simple For Loop & Miscellaneous Topics',
    examWeight: 'Rất cao',
    summary:
      'Ép kiểu ngầm định/tường minh, parse chuỗi sang số, thứ tự ưu tiên toán tử, ++a vs a++, hằng số final, quy ước đặt tên, ký tự thoát escape, các phương thức String nâng cao (indexOf, compareTo, trim...), Abstract vs Primitive và kỹ thuật kẻ Bảng vết (Trace Table) cho vòng for.',
    keyTakeaways: [
      'Ép kiểu ngầm định (implicit): nhỏ → lớn (int → long, float → double). Ép kiểu tường minh (explicit): lớn → nhỏ cần (type), có thể mất phần thập phân/dữ liệu.',
      'Đổi String sang số: Integer.parseInt(s), Double.parseDouble(s), Float.parseFloat(s), Long.parseLong(s).',
      'a++ trả về giá trị CŨ của a rồi mới tăng; ++a tăng trước rồi trả về giá trị MỚI (a + 1).',
      'Named constant khai báo trong thân class ngoài main: public static final double PI = 3.14159;.',
      'Kỹ thuật Trace Table (bảng vết) theo dõi từng bước biến lặp, điều kiện và biến tích lũy — dạng bài cực kỳ phổ biến trong phần Tự luận 40%.'
    ],
    sections: [
      {
        heading: '1. Type Casting, Parsing & Độ ưu tiên toán tử',
        bullets: [
          'Implicit casting: int a = 15; long b = a; float f = 2.1f; double d = f; (không lỗi).',
          'Explicit casting: long a = 15; int b = (int) a; double d = 2.1; float f = (float) d;.',
          'Thứ tự ưu tiên (Lecture 3, Slide 10): Cao nhất (1) Toán tử một ngôi +, -, !, ++, -- → (2) Toán tử số học *, /, % → Thấp nhất (3) Toán tử số học +, -. Ngoặc tròn ( ) luôn ưu tiên nhất.',
          'Toán tử gán rút gọn: +=, -=, *=, /=, %=.'
        ],
        table: {
          caption: 'Prefix vs Postfix & Quy ước đặt tên (Naming Convention)',
          headers: ['Hạng mục', 'Cú pháp / Quy tắc', 'Ví dụ & Giá trị'],
          rows: [
            ['a++ (postfix)', 'Tăng a lên 1, biểu thức mang giá trị CŨ a', 'int a=5; int b=a++; -> b=5, a=6'],
            ['++a (prefix)', 'Tăng a lên 1, biểu thức mang giá trị MỚI a+1', 'int a=5; int b=++a; -> b=6, a=6'],
            ['Class name', 'UpperCamelCase', 'FruitPrice, StudentManager'],
            ['Method & Variable', 'lowerCamelCase', 'getMyAge(), totalPrice'],
            ['Constant (final)', 'UPPER_CASE & underscore', 'PI, ROWS_PER_PAGE, WINDOWS_WIDTH']
          ]
        }
      },
      {
        heading: '2. Escape Characters, String nâng cao & Abstract vs Primitive',
        bullets: [
          'Ký tự thoát (Escape): \\t (tab), \\b (backspace xóa ký tự trước), \\" (nháy kép), \\n (xuống dòng), \\\\ (dấu gạch chéo ngược).',
          'equals() (phân biệt hoa/thường) vs equalsIgnoreCase() (không phân biệt hoa/thường).',
          'indexOf(s2): trả về vị trí đầu tiên của s2 trong s1, không thấy trả về -1 (phân biệt hoa/thường).',
          'startsWith(prefix), endsWith(suffix): trả về boolean.',
          'compareTo(str): so sánh thứ tự từ điển dựa trên ký tự khác nhau đầu tiên (0 nếu bằng nhau, âm nếu nhỏ hơn, dương nếu lớn hơn).',
          'trim(): trả về bản sao đã cắt khoảng trắng đầu & cuối.',
          'Primitive (ánh xạ trực tiếp xuống máy, lưu giá trị trực tiếp) vs Abstract Data Type (ẩn biểu diễn bên trong, chỉ lộ public API — biểu diễn bằng class như String, Scanner, gọi thành viên qua dấu chấm).'
        ],
        code: {
          title: 'Kiểm tra kết quả String operations (Lecture 3, Slide 20–24)',
          code: `String s1 = "Welcome to FIT";
s1.indexOf("come");      // 3
s1.indexOf("fit");       // -1 (phân biệt hoa thường!)
s1.indexOf("Wel");       // 0
"Hello".startsWith("He");// true
"Apple".compareTo("Banana"); // -1 ('A' - 'B' = -1)
"Cars".compareTo("Apple");   //  2 ('C' - 'A' =  2)
"   Hi, dad!   ".trim();     // "Hi, dad!"`
        }
      },
      {
        heading: '3. Vòng lặp for & Kỹ thuật Trace Table',
        bullets: [
          'Cú pháp: for (initializing; condition; update) { body }.',
          'Thứ tự thực thi: (1) init chạy 1 lần duy nhất → (2) kiểm tra condition (nếu false thì thoát) → (3) chạy thân vòng lặp → (4) chạy update → quay lại bước (2).',
          'Chú ý giá trị của biến điều khiển SAU KHI vòng lặp kết thúc (khi condition trở thành false!).'
        ],
        code: {
          title: 'Ví dụ Trace Table kinh điển (Lecture 3, Slide 35)',
          code: `int t;
int x = 3;
for (t = 0; t < 16; t = t + 3) {
    x = x * 3;
}
System.out.println(x); // 2187 (t nhận: 0, 3, 6, 9, 12, 15 -> 6 lần * 3)
System.out.println(t); // 18 (tăng thêm 3 thành 18 mới làm t < 16 sai!)`
        }
      }
    ],
    traps: [
      {
        title: 'Quên giá trị biến đếm sau khi thoát for',
        wrong: 'Nghĩ rằng sau for (t=0; t<16; t+=3) thì t = 15',
        right: 't = 18! (Vì khi t=15 vẫn chạy thân, rồi update t=18, kiểm tra 18<16 sai mới dừng)',
        why: 'Câu hỏi in biến lặp sau vòng for cực hay ra cả Trắc nghiệm lẫn Trace Table.'
      },
      {
        title: 'indexOf phân biệt chữ hoa / thường',
        wrong: '"Welcome to FIT".indexOf("fit") == 11',
        right: '"Welcome to FIT".indexOf("fit") == -1',
        why: 'indexOf so khớp chính xác ký tự hoa/thường và trả về -1 khi không tìm thấy.'
      },
      {
        title: 'Đường dẫn Windows thiếu escape \\\\',
        wrong: 'String path = "C:\\Temp\\Secret.txt"; // \\T bị lỗi escape!',
        right: 'String path = "C:\\\\Temp\\\\Secret.txt";',
        why: 'Dấu \\ là ký tự thoát nên muốn in 1 dấu \\ phải viết \\\\.'
      }
    ],
    tutorialHighlights: [
      'BMI làm tròn 2 chữ số thập phân (dùng Math.round(bmi * 100) / 100.0 hoặc printf "%.2f").',
      'FactorialCalculator: tính n! bằng vòng for (nhớ 0! = 1, kết quả lớn nên cân nhắc kiểu long).',
      'PrimeCheck: kiểm tra c % n != 0 với 1 < n < c (chú ý n <= 1 không phải số nguyên tố).',
      'SavingsCalculator: lãi kép sau y năm với lãi suất x% mỗi năm bằng vòng for.'
    ]
  },
  {
    id: 4,
    lectureRef: 'Lecture 4',
    tutorialRef: 'Tutorial 4',
    titleVi: 'Mảng 1D/2D & Vòng lặp while, do-while, break, continue',
    titleEn: 'Arrays & Loops',
    examWeight: 'Rất cao',
    summary:
      'Khai báo/khởi tạo mảng 1 chiều & 2 chiều, giá trị mặc định & null, thuộc tính .length, vòng lặp lồng nhau, break & continue, so sánh for vs while vs do-while, lỗi chấm phẩy sau tiêu đề vòng lặp và phương pháp lặp Newton tính căn bậc hai.',
    keyTakeaways: [
      'Mảng có kích thước cố định, chỉ số bắt đầu từ 0 đến a.length - 1. Truy cập độ dài mảng dùng a.length (KHÔNG có dấu ngoặc ()!).',
      'Khai báo int[] a; không new thì a mang giá trị null. Khi new int[10] mọi phần tử là 0; new String[3] mọi phần tử là null.',
      'Mảng 2 chiều double[][] t = new double[7][3] gồm 7 hàng (t.length) và 3 cột (t[i].length).',
      'break chỉ thoát vòng lặp TRỰC TIẾP chứa nó (vòng trong cùng). continue bỏ qua phần còn lại của lần lặp hiện tại và sang lần lặp kế tiếp.',
      'while chạy >= 0 lần (kiểm tra trước); do...while chạy >= 1 lần (kiểm tra sau, có dấu ; cuối while(cond);).'
    ],
    sections: [
      {
        heading: '1. Mảng 1 chiều & Mảng 2 chiều (1D & 2D Arrays)',
        bullets: [
          'Cách 1 (cấp phát rỗng): int[] a = new int[10]; (10 số 0), String[] names = new String[3]; (3 giá trị null).',
          'Cách 2 (khởi tạo trực tiếp): int[] a = {2, 4, 6}; String[] names = {"Ha", "Tu", "Hoa"};.',
          'Mảng 2D: int[][] counts = new int[8][3]; truy cập counts[row][col].',
          'Duyệt mảng 2D bằng 2 vòng for lồng: vòng ngoài i < counts.length, vòng trong j < counts[i].length.'
        ],
        code: {
          title: 'Khởi tạo & duyệt mảng 1D, 2D + đảo mảng tại chỗ (L4 & T4)',
          code: `// Mảng 2 chiều
int[][] data = {
    { 16, 3, 2, 13 },
    {  5, 10, 11, 8 }
};
for (int i = 0; i < data.length; i++) {
    for (int j = 0; j < data[i].length; j++) {
        System.out.print(data[i][j] + " ");
    }
    System.out.println();
}

// Đảo mảng String tại chỗ KHÔNG tạo mảng mới (Tutorial 4 - Activity 4)
String[] arr = {"A", "B", "C", "D"};
for (int i = 0; i < arr.length / 2; i++) {
    String tmp = arr[i];
    arr[i] = arr[arr.length - 1 - i];
    arr[arr.length - 1 - i] = tmp;
}`
        }
      },
      {
        heading: '2. So sánh for, while, do...while & break / continue',
        bullets: [
          'for: biết trước số lần lặp; có thể khởi tạo/cập nhật nhiều biến bằng dấu phẩy: for (n = 1, product = 1; n <= 10; n++).',
          'while: số lần lặp chưa biết trước, có thể chạy 0 lần nếu điều kiện sai ngay từ đầu.',
          'do...while: chạy thân ÍT NHẤT 1 lần (rất hợp cho xác thực đầu vào và thuật toán xấp xỉ Newton).',
          'Nối chuỗi bằng s2 = s2 + ch trong vòng lặp tạo ra rất nhiều đối tượng String mới → tốn hiệu năng (lý do học StringBuilder ở Chương 7).'
        ],
        table: {
          caption: 'So sánh 3 cấu trúc vòng lặp trong Java',
          headers: ['Vòng lặp', 'Kiểm tra điều kiện', 'Số lần chạy tối thiểu', 'Tình huống dùng điển hình'],
          rows: [
            ['for', 'Trước mỗi lần lặp', '0 lần', 'Biết trước số lần / duyệt chỉ số mảng'],
            ['while', 'Trước mỗi lần lặp', '0 lần', 'Lặp tới khi đạt điều kiện (đầu tư, đọc file)'],
            ['do...while', 'Sau mỗi lần lặp (có ;)', '1 lần', 'Nhập lại tới khi hợp lệ, menu, Newton sqrt']
          ]
        }
      },
      {
        heading: '3. Ví dụ trọng tâm: break trong vòng lồng & Newton sqrt',
        bullets: [
          'Nếu break nằm trong vòng for j, nó chỉ thoát vòng j, vòng i bên ngoài vẫn tiếp tục chạy.',
          'Trong vòng while có continue, nhớ đặt câu lệnh tăng biến đếm (n++) TRƯỚC continue để tránh vòng lặp vô hạn!',
          'Xấp xỉ căn bậc hai Newton: đoán s = 1, lặp prev_s = s; s = (s + n / s) / 2; cho tới khi prev_s == s.'
        ],
        code: {
          title: 'continue trong while & Newton approximation (Lecture 4, Slide 26 & 37)',
          code: `int n = 0;
while (n < 3) {
    n++;
    System.out.println(n);
    if (n == 2) continue; // bỏ qua "...hi" khi n == 2
    System.out.println("...hi");
}
// Output: 1, ...hi, 2, 3, ...hi

// Newton's square root approximation
double num = 50, s = 1, prev_s;
do {
    prev_s = s;
    s = (s + num / s) / 2;
} while (prev_s != s);`
        }
      }
    ],
    traps: [
      {
        title: 'Dấu chấm phẩy (;) thừa cuối dòng for hoặc while',
        wrong: 'for (int i = 1; i < 10; i++); { System.out.println(i); } // Lỗi compile hoặc lặp vô hạn với while!',
        right: 'for (int i = 1; i < 10; i++) { System.out.println(i); }',
        why: 'Dấu ; tạo thành thân vòng lặp rỗng. Với for, biến i không còn tồn tại ở khối { } sau; với while (n < 10); sẽ lặp vô hạn mãi mãi!'
      },
      {
        title: 'Nhầm a.length với a.length()',
        wrong: 'for (int i = 0; i < arr.length(); i++) // Lỗi compile!',
        right: 'arr.length (mảng) | str.length() (String) | list.size() (ArrayList)',
        why: 'Bộ ba bẫy kinh điển nhất của Java cơ bản: mảng là field .length, String là method .length(), Collection là .size().'
      },
      {
        title: 'Quên dấu ; sau do { ... } while (cond);',
        wrong: 'do { x++; } while (x < 5)',
        right: 'do { x++; } while (x < 5);',
        why: 'Cú pháp do...while bắt buộc kết thúc bằng dấu chấm phẩy sau điều kiện while.'
      }
    ],
    tutorialHighlights: [
      'Fibonacci: in dãy Fibonacci (0, 1, 1, 2, 3, 5, ...) tới số n.',
      'ArmstrongNumbers: tìm tất cả số 3 chữ số (100..999) thỏa a^3 + b^3 + c^3 == num (153, 370, 371, 407).',
      'ReverseStringArray: đảo ngược mảng tại chỗ dùng vòng chạy đến length / 2.',
      'ArrayPhoneBook: 2 mảng song song names[] & phones[], tìm không phân biệt hoa thường bằng toLowerCase().indexOf(...) != -1.',
      'ArrayMinMax: tìm đồng thời min và max trong 1 vòng lặp duy nhất.'
    ]
  },
  {
    id: 5,
    lectureRef: 'Lecture 5',
    tutorialRef: 'Tutorial 5',
    titleVi: 'Câu lệnh switch, Thao tác chuỗi & Phương thức tĩnh (Static Methods)',
    titleEn: 'Switch, String Operations & Static Methods',
    examWeight: 'Rất cao',
    summary:
      'Cơ chế fall-through của switch-case khi thiếu break, ôn tập String ops, định nghĩa và luồng dữ liệu của method, phân biệt static vs non-static method, lệnh return & unreachable code, bảng mã ASCII (A=65, a=97, khoảng cách 32) và các hàm kinh điển (gcd, average, isVowel, toBinary).',
    keyTakeaways: [
      'Trong switch(n), case đầu tiên khớp với n sẽ "bật công tắc" (turn the switch on); từ đó MỌI câu lệnh bên dưới đều chạy kể cả các case khác và default cho tới khi gặp break hoặc hết switch.',
      'Phương thức static gọi qua TênLớp (Math.sqrt(), Integer.parseInt()); phương thức non-static gọi qua đối tượng/instance (sc.nextInt(), s.charAt()).',
      'Trong ngữ cảnh static (như main), CHỈ có thể gọi trực tiếp các phương thức static khác cùng lớp.',
      'Lệnh return kết thúc phương thức ngay lập tức; bất kỳ câu lệnh nào đứng sau return cùng luồng sẽ bị trình biên dịch báo lỗi unreachable statement.',
      'Mã ASCII: \'A\'..\'Z\' là 65..90; \'a\'..\'z\' là 97..122; chữ thường = (char)(chữ hoa + 32). Lưu ý slide định nghĩa nguyên âm isVowel gồm a, e, i, o, u và y.'
    ],
    sections: [
      {
        heading: '1. Câu lệnh switch & Bẫy Fall-through',
        bullets: [
          'switch thường dùng thay thế chuỗi if...else if kiểm tra đẳng thức trên cùng một biến.',
          'default tương đương nhánh else cuối cùng khi không khớp case nào.',
          'Thiếu break dẫn tới fall-through: thực thi xuyên qua các case kế tiếp (đôi khi dùng có chủ đích như gộp các case nguyên âm a/e/i/o/u/y!).'
        ],
        code: {
          title: 'Fall-through khi bỏ break (Lecture 5, Slide 10–14)',
          code: `int n = 2;
switch (n) {
    case 1: System.out.println("1st");
    case 2: System.out.println("2nd");
    case 3: System.out.println("3rd");
    default: System.out.println(n + "th");
}
// Output (vì KHÔNG có break!):
// 2nd
// 3rd
// 2th`
        }
      },
      {
        heading: '2. Static vs Non-static Methods, Parameters & Return',
        bullets: [
          'Method là khối lệnh chỉ chạy khi được gọi (trừ main chạy lúc khởi động chương trình), giúp chia nhỏ bài toán, dễ debug và tái sử dụng code.',
          'Gọi phương thức vừa thực thi câu lệnh bên trong, vừa là 1 biểu thức trả về giá trị (trừ void).',
          'Phương thức void không được return giá trị, nhưng được phép viết return; rỗng để thoát sớm.',
          'Luồng dữ liệu: lời gọi (sender) truyền đối số vào tham số (receiver); tham số hoạt động như biến cục bộ trong method.'
        ],
        code: {
          title: 'Các static method mẫu từ Lecture 5 (Slide 34–42)',
          code: `// 1. Tìm ước chung lớn nhất (Euclid)
public static int gcd(int a, int b) {
    int c;
    while (b != 0) {
        c = a;
        a = b;
        b = c % b;
    }
    return a;
}

// 2. Tính trung bình mảng double
public static double average(double[] a) {
    double sum = 0;
    for (int i = 0; i < a.length; i++) sum += a[i];
    return sum / a.length;
}

// 3. Tái sử dụng hàm xử lý ký tự theo ASCII
public static boolean isUppercase(char c) { return c >= 65 && c <= 90; }
public static boolean isLowercase(char c) { return c >= 97 && c <= 122; }
public static boolean isLetter(char c)    { return isUppercase(c) || isLowercase(c); }
public static char toLowercase(char c)    { return isUppercase(c) ? (char)(c + 32) : c; }`
        }
      }
    ],
    traps: [
      {
        title: 'Quên break trong switch',
        wrong: 'Nghĩ switch chỉ chạy đúng 1 case khớp như if-else if',
        right: 'Luôn kiểm tra từng dòng xem có break hay return không; nếu thiếu sẽ chạy tuốt các case bên dưới!',
        why: 'Đây là bẫy xuất hiện gần như chắc chắn trong đề trắc nghiệm PR1.'
      },
      {
        title: 'Gọi non-static method bằng tên lớp hoặc gọi từ main',
        wrong: 'int x = Scanner.nextInt(); // Sai! nextInt là non-static',
        right: 'Scanner sc = new Scanner(System.in); int x = sc.nextInt();',
        why: 'Non-static method bắt buộc phải gọi trên một đối tượng (instance), không gọi trực tiếp trên tên lớp hay từ ngữ cảnh static.'
      },
      {
        title: 'Viết lệnh sau return (Unreachable statement)',
        wrong: 'return a; System.out.println("Done"); // Lỗi biên dịch!',
        right: 'Đặt lệnh in trước return hoặc bên trong nhánh điều kiện riêng.',
        why: 'return kết thúc method ngay lập tức nên trình biên dịch Java báo lỗi unreachable statement.'
      }
    ],
    tutorialHighlights: [
      'DecToBin: viết static String toBinary(int n) bằng cách chia 2 lấy dư liên tiếp, ghép phần dư từ phải sang trái (không dùng Integer.toBinaryString).',
      'ArrayShiftTest: shiftArrayLeft(int[] arr) xoay trái 1 vị trí, đưa phần tử đầu xuống cuối.',
      'FloatArrayInspect: tách nhiều static method tính average, min, max, range.',
      'PlayWithString: tách các hàm isUppercase, isLetter, isVowel, toLowercase để xử lý chuỗi.',
      'Palindrome: kiểm tra số đối xứng (2 cách: đảo chuỗi hoặc đảo số học).',
      'FilledAndHollowSquare: in song song hình vuông đặc và hình vuông rỗng cạnh n.'
    ]
  },
  {
    id: 6,
    lectureRef: 'Lecture 6',
    tutorialRef: 'Tutorial 6',
    titleVi: 'Lập trình hướng đối tượng (OOP): Class, Object, Reference, static & this',
    titleEn: 'OOP — Classes & Objects',
    examWeight: 'Rất cao',
    summary:
      'Bản chất Class vs Instance (Object), khai báo fields/constructors/methods, phân biệt sống còn giữa Primitive vs Reference (bộ nhớ, ==, phép gán tham chiếu), từ khóa static (dùng chung cho cả class), từ khóa this (đối tượng hiện tại) và tổ chức Package.',
    keyTakeaways: [
      'Trong Java: Object = Instance. Class là bản thiết kế gồm fields (thuộc tính) và methods (hành vi).',
      'Constructor trùng tên với Class và KHÔNG có kiểu trả về (kể cả void!). Chạy tự động khi dùng từ khóa new.',
      'Primitive lưu GIÁ TRỊ trực tiếp trong biến ("chiếc cốc cố định"); Reference (Object, String, Array) chỉ lưu ĐỊA CHỈ bộ nhớ trỏ tới đối tượng.',
      'Phép gán baby1 = baby2; CHỈ sao chép tham chiếu (cả hai cùng trỏ 1 đối tượng!). Toán tử == trên reference chỉ so sánh địa chỉ, không so sánh nội dung.',
      'static gắn với cả Class (dùng chung cho mọi instance, vd: static int babiesMade = 0;). Từ khóa this tham chiếu tới đối tượng hiện tại.'
    ],
    sections: [
      {
        heading: '1. Class, Fields, Constructor & Methods',
        bullets: [
          'Lý do dùng OOP: mô hình hóa đối tượng đời thực (thuộc tính + hành vi + mối quan hệ), cấu trúc rõ ràng, dễ bảo trì, tuân thủ nguyên tắc DRY (Don\'t Repeat Yourself).',
          'Hàm main thuộc ngữ cảnh static, KHÔNG phải một phần của đối tượng non-static dù viết chung trong file class.',
          'Truy cập/sửa field: truy cập trực tiếp (chỉ được nếu field là public hoặc default, KHÔNG được với private/protected) hoặc khởi tạo qua Constructor.',
          'Thuộc tính có thể thuộc mọi kiểu: primitive, object (kể cả cùng kiểu class đó như Baby[] siblings), mảng primitive/object.',
          'Mọi class đều cần ít nhất 1 constructor; có thể viết nhiều constructor; nếu không viết constructor nào, Java tự cung cấp default constructor không tham số.'
        ],
        code: {
          title: 'Lớp Baby & BankAccount với static và this (Lecture 6, Slide 22–36)',
          code: `public class Baby {
    String name;
    boolean isMale;
    static int babiesMade = 0; // dùng chung cho mọi Baby

    public Baby(String name, boolean isMale) {
        this.name = name;      // this trỏ tới đối tượng hiện tại
        this.isMale = isMale;
        babiesMade++;          // tăng mỗi lần tạo instance mới
    }
}

public class BankAccount {
    double balance;
    int transactions;
    public BankAccount(double initial) {
        this.balance = initial;
        this.transactions = 1;
    }
    public void withdraw(double amount) {
        balance -= amount;
        transactions++;
    }
    public void monthlyFee() {
        this.withdraw(10); // gọi method của chính đối tượng hiện tại
    }
}`
        }
      },
      {
        heading: '2. Primitives vs References & Packages',
        bullets: [
          'Primitive (byte, short, int, long, float, double, boolean, char): biến chứa giá trị thật. Gán a = b sao chép giá trị độc lập.',
          'Reference (String, int[], Baby, Scanner...): biến chỉ chứa địa chỉ (reference) trỏ tới vùng nhớ đối tượng.',
          'Nếu tim1 = new Baby("Timmy", true) và tim2 = new Baby("Timmy", true) thì tim1 == tim2 là FALSE (2 đối tượng khác địa chỉ!).',
          'Nếu baby1 = baby2; rồi đổi baby1.name = "Tom"; thì baby2.name CŨNG biến thành "Tom" vì cả hai trỏ cùng 1 đối tượng!',
          'Package nhóm các class liên quan (vd java.lang.String, java.util.Scanner). java.lang tự import; gói khác dùng import hoặc import java.util.*;.'
        ],
        table: {
          caption: 'So sánh Primitive vs Reference (Lecture 6, Slide 24–31)',
          headers: ['Tiêu chí', 'Primitive Type', 'Reference Type'],
          rows: [
            ['Ví dụ', 'int, double, boolean, char...', 'String, int[], Baby, ArrayList...'],
            ['Biến lưu gì?', 'Giá trị thực trực tiếp', 'Địa chỉ bộ nhớ (reference) trỏ tới object'],
            ['Phép gán x = y', 'Sao chép giá trị (độc lập)', 'Sao chép địa chỉ (cùng trỏ 1 object!)'],
            ['Toán tử ==', 'So sánh giá trị', 'So sánh địa chỉ tham chiếu']
          ]
        }
      }
    ],
    traps: [
      {
        title: 'Viết kiểu trả về void cho Constructor',
        wrong: 'public void Baby(String n) { name = n; } // Biến thành method thường!',
        right: 'public Baby(String n) { name = n; }',
        why: 'Constructor KHÔNG BAO GIỜ có kiểu trả về (kể cả void). Nếu thêm void, Java coi đó là method thường và không chạy khi gọi new Baby(...).'
      },
      {
        title: 'Sửa đối tượng qua biến tham chiếu sau phép gán =',
        wrong: 'Nghĩ rằng b1 = b2; b1.name = "A"; không ảnh hưởng tới b2.name',
        right: 'b1 và b2 trỏ cùng 1 vùng nhớ nên b2.name cũng đổi thành "A"!',
        why: 'Phép gán = trên kiểu Reference chỉ sao chép địa chỉ, KHÔNG nhân bản đối tượng.'
      },
      {
        title: 'Dùng private field mà truy cập trực tiếp từ class khác',
        wrong: 'myBaby.name = "Alex"; khi name là private',
        right: 'Khởi tạo qua constructor hoặc truy cập qua getter/setter (public).',
        why: 'Direct access chỉ hoạt động với trường public hoặc default (cùng package), không hoạt động với private.'
      }
    ],
    tutorialHighlights: [
      'BankAccount (T6 Activity 1): thêm interestRate, holderName, annualInterest(), toString() ("Mathew, -$17.50"), transfer(BankAccount other, double amount) phí $0.5 + kiểm tra đủ tiền.',
      'Car: thuộc tính fuelEfficiency & fuel (mặc định 0), các method drive(distance), addGas(amount), getGasInTank().',
      'FactorGenerator: phân tích thừa số nguyên tố với hasMoreFactors() và nextFactor() (150 → 2 3 5 5).',
      'List (T6 Activity 4): tự cài mảng động int[] els + size với add(val), remove(index), get(index) bằng cách cấp phát mảng mới lớn/nhỏ hơn 1 phần tử.'
    ]
  }
];
