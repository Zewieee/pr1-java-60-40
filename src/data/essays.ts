import { EssayQuestion } from '../types';

export const ESSAYS: EssayQuestion[] = [
  // ==================== CHAPTER 1 ====================
  {
    id: 'e1-1',
    chapter: 1,
    type: 'code',
    source: 'Lecture 1 & Tutorial 1 – Activity 4',
    title: 'Đổi đơn vị tiền cổ (CoinConverter) bằng / và %',
    maxPoints: 1.0,
    prompt:
      'Biết 1 quan = 100 đồng, 1 đồng = 10 hào, 1 hào = 10 xu. Viết chương trình Java khai báo `int totalXu = 483274;`, dùng toán tử chia nguyên `/` và chia lấy dư `%` để quy đổi và in ra đúng định dạng:\n`483274 xu converts into:`\n`48 quan, 32 dong, 7 hao, 4 xu`',
    starterCode: `public class CoinConverter {
    public static void main(String[] args) {
        int totalXu = 483274;
        // Viết lời giải của bạn tại đây
        
    }
}`,
    hint: '1 quan = 100 × 10 × 10 = 10000 xu; 1 dong = 100 xu; 1 hao = 10 xu. Có thể tính từ đơn vị lớn xuống nhỏ bằng % hoặc lấy dư rồi chia dần như Slide 66.',
    solutionCode: `public class CoinConverter {
    public static void main(String[] args) {
        int totalXu = 483274;
        int quan = totalXu / 10000;
        int rem  = totalXu % 10000;
        int dong = rem / 100;
        rem      = rem % 100;
        int hao  = rem / 10;
        int xu   = rem % 10;

        System.out.println(totalXu + " xu converts into:");
        System.out.println(quan + " quan, " + dong + " dong, " + hao + " hao, " + xu + " xu");
    }
}`,
    solutionNotes: [
      '483274 / 10000 = 48 quan; dư 3274.',
      '3274 / 100 = 32 dong; dư 74.',
      '74 / 10 = 7 hao; dư 4 xu.'
    ],
    rubric: [
      { id: 'r1', label: 'Khai báo đúng lớp public class CoinConverter và hàm main', points: 0.2 },
      { id: 'r2', label: 'Tính đúng quan và dong (tỉ lệ 10000 và 100)', points: 0.3 },
      { id: 'r3', label: 'Tính đúng hao và xu (dùng / 10 và % 10)', points: 0.3 },
      { id: 'r4', label: 'In ra đúng 2 dòng theo định dạng yêu cầu bằng nối chuỗi +', points: 0.2 }
    ]
  },
  {
    id: 'e1-2',
    chapter: 1,
    type: 'debug',
    source: 'Lecture 1 – Slide 21, 39, 61 & Tutorial 1',
    title: 'Tìm và sửa 4 lỗi cú pháp / ngữ nghĩa / logic cơ bản',
    maxPoints: 1.0,
    prompt:
      'Đoạn chương trình tính BMI và diện tích tam giác dưới đây chứa 4 lỗi (bao gồm lỗi biên dịch và lỗi logic cho kết quả sai). Hãy chỉ rõ từng lỗi và viết lại đoạn mã đúng:\n```java\npublic class Test1 {\n    public static void main(String[] args) {\n        double my-weight = 51.0;\n        double height = 1.63;\n        double bmi = my-weight / height * height;\n        int base = 3, h = 5;\n        double area = base * h / 2;\n        System.out.println("Area = " + area)\n    }\n}\n```',
    hint: 'Kiểm tra: (1) quy tắc đặt tên biến; (2) dấu ngoặc trong mẫu số BMI; (3) chia nguyên 15 / 2; (4) dấu chấm phẩy kết thúc câu lệnh.',
    solutionCode: `public class Test1 {
    public static void main(String[] args) {
        double myWeight = 51.0;                       // Sửa 1: bỏ dấu '-' trong identifier
        double height = 1.63;
        double bmi = myWeight / (height * height);    // Sửa 2: thêm ngoặc mẫu số
        int base = 3, h = 5;
        double area = base * h / 2.0;                 // Sửa 3: chia thực bằng 2.0 (ra 7.5 thay vì 7.0)
        System.out.println("Area = " + area);         // Sửa 4: thêm dấu ';'
    }
}`,
    solutionNotes: [
      'Lỗi 1 (Syntax): `my-weight` vi phạm quy tắc Java identifier (cấm dấu gạch ngang `-`).',
      'Lỗi 2 (Logic): `weight / height * height` tính `(weight / height) * height` = `weight` thay vì chia cho `height^2`.',
      'Lỗi 3 (Logic): `base * h / 2` là chia hai số `int` (15 / 2 = 7 → 7.0), phải chia `2.0`.',
      'Lỗi 4 (Syntax): thiếu dấu `;` cuối lệnh `System.out.println`.'
    ],
    rubric: [
      { id: 'r1', label: 'Phát hiện và sửa tên biến không hợp lệ my-weight -> myWeight', points: 0.25 },
      { id: 'r2', label: 'Phát hiện và thêm ngoặc tròn (height * height) cho công thức BMI', points: 0.25 },
      { id: 'r3', label: 'Phát hiện lỗi chia nguyên base * h / 2 và sửa thành / 2.0 hoặc (double)', points: 0.25 },
      { id: 'r4', label: 'Phát hiện thiếu dấu chấm phẩy ; cuối lệnh println', points: 0.25 }
    ]
  },

  // ==================== CHAPTER 2 ====================
  {
    id: 'e2-1',
    chapter: 2,
    type: 'code',
    source: 'Tutorial 2 – Activity 4 & 5',
    title: 'Kiểm tra năm nhuận & Giải phương trình bậc 2 (Scanner + if-else)',
    maxPoints: 1.0,
    prompt:
      'Viết đoạn mã dùng `Scanner` đọc 3 số thực `a, b, c` để giải phương trình bậc 2 `ax^2 + bx + c = 0` theo đúng quy tắc Tutorial 2 Activity 5:\n- Nếu a=0, b=0, c=0: vô số nghiệm (nothing to be solved)\n- Nếu a=0, b=0, c!=0: vô nghiệm\n- Nếu a=0, b!=0: 1 nghiệm x = -c / b\n- Nếu a!=0: tính delta = b*b - 4*a*c; nếu < 0 thì vô nghiệm thực, ngược lại tính x1, x2 bằng `Math.sqrt()`.',
    starterCode: `import java.util.Scanner;

public class QuadraticSolver {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Nhập a, b, c và giải phương trình
        
    }
}`,
    hint: 'Xét nhánh a == 0 trước (lồng điều kiện b == 0 và c == 0), rồi nhánh else tính delta = b * b - 4 * a * c.',
    solutionCode: `import java.util.Scanner;

public class QuadraticSolver {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Please enter a: ");
        double a = sc.nextDouble();
        System.out.print("Please enter b: ");
        double b = sc.nextDouble();
        System.out.print("Please enter c: ");
        double c = sc.nextDouble();

        if (a == 0) {
            if (b == 0) {
                if (c == 0) System.out.println("Infinitely many solutions.");
                else System.out.println("No solution.");
            } else {
                System.out.println("One root: x = " + (-c / b));
            }
        } else {
            double delta = b * b - 4 * a * c;
            if (delta < 0) {
                System.out.println("No real root.");
            } else if (delta == 0) {
                System.out.println("One root: x = " + (-b / (2 * a)));
            } else {
                double dsqrt = Math.sqrt(delta);
                double x1 = (-b + dsqrt) / (2 * a);
                double x2 = (-b - dsqrt) / (2 * a);
                System.out.println("Two roots: x1 = " + x1 + ", x2 = " + x2);
            }
        }
    }
}`,
    solutionNotes: [
      'Nhớ dùng ngoặc ở mẫu số `(2 * a)` khi tính `(-b + dsqrt) / (2 * a)`!',
      'Dùng `sc.nextDouble()` vì hệ số là số thực.'
    ],
    rubric: [
      { id: 'r1', label: 'Import java.util.Scanner và nhập đúng 3 số double a, b, c', points: 0.2 },
      { id: 'r2', label: 'Xử lý đầy đủ 3 trường hợp khi a == 0 (vô số nghiệm, vô nghiệm, bậc 1)', points: 0.3 },
      { id: 'r3', label: 'Tính đúng delta = b*b - 4*a*c và kiểm tra delta < 0', points: 0.25 },
      { id: 'r4', label: 'Tính đúng nghiệm bằng Math.sqrt(delta) và có ngoặc (2 * a)', points: 0.25 }
    ]
  },
  {
    id: 'e2-2',
    chapter: 2,
    type: 'code',
    source: 'Tutorial 2 – Activity 4 & Lecture 2 Slide 42',
    title: 'Viết hàm kiểm tra năm nhuận (isLeapYear) & phân tích bẫy chuỗi',
    maxPoints: 1.0,
    prompt:
      '1) Viết phương thức `public static boolean isLeapYear(int y)` kiểm tra năm nhuận đúng theo 3 bước ở Tutorial 2 Activity 4 (test chuẩn với 1600, 1700, 2012, 2010).\n2) Giải thích ngắn gọn tại sao `String s = sc.nextLine(); if (s == "yes")` bị sai logic và cách sửa.',
    starterCode: `public static boolean isLeapYear(int y) {
    // Viết logic kiểm tra năm nhuận
    
}`,
    hint: 'Năm nhuận nếu chia hết cho 400, HOẶC (chia hết cho 4 VÀ không chia hết cho 100). Với chuỗi, dùng `.equals()`.',
    solutionCode: `public static boolean isLeapYear(int y) {
    if (y % 4 != 0) {
        return false;
    } else if (y % 100 != 0) {
        return true;
    } else if (y % 400 != 0) {
        return false;
    } else {
        return true;
    }
    // Hoặc viết gọn 1 dòng:
    // return (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0);
}`,
    solutionNotes: [
      'Test: 1600 -> true, 1700 -> false, 2012 -> true, 2010 -> false.',
      'Phần 2: `==` chỉ so sánh địa chỉ tham chiếu (reference) của 2 đối tượng String; chuỗi tạo từ `sc.nextLine()` nằm ở vùng nhớ khác hằng literal `"yes"` nên trả về `false`. Cách sửa: dùng `s.equals("yes")` (hoặc `s.equalsIgnoreCase("yes")`).'
    ],
    rubric: [
      { id: 'r1', label: 'Xử lý đúng điều kiện chia hết cho 4 nhưng không chia hết cho 100 (2012 -> true)', points: 0.25 },
      { id: 'r2', label: 'Xử lý đúng ngoại lệ thế kỷ chia hết 100 và chia hết 400 (1700 -> false, 1600 -> true)', points: 0.35 },
      { id: 'r3', label: 'Giải thích đúng bản chất == so sánh tham chiếu trên String', points: 0.2 },
      { id: 'r4', label: 'Sửa đúng sang s.equals("yes") hoặc equalsIgnoreCase', points: 0.2 }
    ]
  },

  // ==================== CHAPTER 3 ====================
  {
    id: 'e3-1',
    chapter: 3,
    type: 'trace',
    source: 'Lecture 3 – Slide 35',
    title: 'Kẻ Bảng vết (Trace Table) cho vòng lặp for & dự đoán output',
    maxPoints: 1.0,
    prompt:
      'Kẻ bảng vết (Trace Table) gồm các cột `Lần lặp`, `t`, `t < 16`, `x` cho đoạn mã sau và cho biết chính xác 2 dòng kết quả in ra màn hình:\n```java\nint t;\nint x = 3;\nfor (t = 0; t < 16; t = t + 3) {\n    x = x * 3;\n}\nSystem.out.println(x);\nSystem.out.println(t);\n```',
    hint: 'Tính cẩn thận giá trị của `t` ở từng bước: 0, 3, 6, 9, 12, 15, và ĐỪNG QUÊN bước cập nhật cuối cùng khiến `t < 16` thành false!',
    solutionTable: {
      caption: 'Bảng vết (Trace Table) hoàn chỉnh',
      headers: ['Bước', 't', 't < 16', 'x (sau thân vòng lặp)'],
      rows: [
        ['Khởi tạo', '0', 'true', '3 → 9'],
        ['Sau t += 3 (1)', '3', 'true', '9 → 27'],
        ['Sau t += 3 (2)', '6', 'true', '27 → 81'],
        ['Sau t += 3 (3)', '9', 'true', '81 → 243'],
        ['Sau t += 3 (4)', '12', 'true', '243 → 729'],
        ['Sau t += 3 (5)', '15', 'true', '729 → 2187'],
        ['Sau t += 3 (6)', '18', 'false (Dừng!)', '2187']
      ]
    },
    solutionNotes: [
      'Dòng 1 in ra: `2187` (bằng 3 × 3^6 = 3^7 = 2187).',
      'Dòng 2 in ra: `18` (KHÔNG phải 15! Sau lần t = 15, t tăng thêm 3 thành 18 rồi mới kiểm tra 18 < 16 → false).'
    ],
    rubric: [
      { id: 'r1', label: 'Liệt kê đầy đủ 6 giá trị t thỏa điều kiện: 0, 3, 6, 9, 12, 15', points: 0.25 },
      { id: 'r2', label: 'Tính đúng chuỗi giá trị x: 9, 27, 81, 243, 729, 2187', points: 0.3 },
      { id: 'r3', label: 'Ghi rõ bước dừng tại t = 18 khi điều kiện t < 16 trở thành false', points: 0.25 },
      { id: 'r4', label: 'Kết luận chính xác output 2 dòng: 2187 và 18', points: 0.2 }
    ]
  },
  {
    id: 'e3-2',
    chapter: 3,
    type: 'code',
    source: 'Tutorial 3 – Activity 3 & 4',
    title: 'Kiểm tra số nguyên tố (PrimeCheck) & Tính giai thừa (Factorial)',
    maxPoints: 1.0,
    prompt:
      'Viết 2 phương thức static trong Java dùng vòng lặp `for`:\n1) `public static long factorial(int n)` tính n! (lưu ý `0! = 1`).\n2) `public static boolean isPrime(int c)` trả về `true` nếu `c` là số nguyên tố (`c > 1` và không chia hết cho bất kỳ số nguyên `n` nào với `1 < n < c`).',
    starterCode: `public class LoopMath {
    public static long factorial(int n) {
        // ...
    }

    public static boolean isPrime(int c) {
        // ...
    }
}`,
    hint: 'Khởi tạo `long res = 1;` cho factorial (tự động xử lý đúng `0! = 1`). Với `isPrime`, trả `false` ngay nếu `c <= 1` hoặc tìm thấy ước `c % i == 0`.',
    solutionCode: `public class LoopMath {
    public static long factorial(int n) {
        long result = 1;
        for (int i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    public static boolean isPrime(int c) {
        if (c <= 1) return false;
        for (int i = 2; i < c; i++) { // hoặc i * i <= c
            if (c % i == 0) {
                return false;
            }
        }
        return true;
    }
}`,
    solutionNotes: [
      'Dùng `long` cho giai thừa để tránh tràn số `int` (vd 15! vượt phạm vi `int`).',
      'Trường hợp biên `c <= 1` (như 0, 1, số âm) KHÔNG phải số nguyên tố.'
    ],
    rubric: [
      { id: 'r1', label: 'factorial: khởi tạo result = 1 (đảm bảo 0! = 1) và dùng kiểu long', points: 0.2 },
      { id: 'r2', label: 'factorial: vòng for nhân dồn đúng từ 1..n (hoặc 2..n) và return', points: 0.25 },
      { id: 'r3', label: 'isPrime: xử lý biên c <= 1 trả false', points: 0.2 },
      { id: 'r4', label: 'isPrime: duyệt ước từ 2..c-1 (hoặc sqrt(c)), gặp c % i == 0 trả false ngay, hết vòng trả true', points: 0.35 }
    ]
  },

  // ==================== CHAPTER 4 ====================
  {
    id: 'e4-1',
    chapter: 4,
    type: 'code',
    source: 'Tutorial 4 – Activity 4 & 7',
    title: 'Đảo mảng String tại chỗ (không tạo mảng phụ) & Tìm Min-Max đồng thời',
    maxPoints: 1.0,
    prompt:
      'Viết 2 phương thức static:\n1) `public static void reverseInPlace(String[] arr)`: đảo ngược thứ tự phần tử của mảng `arr` TRỰC TIẾP tại chỗ, KHÔNG được tạo mảng thứ hai (Tutorial 4 Activity 4).\n2) `public static void printMinMax(int[] a)`: dùng MỘT vòng lặp duy nhất tìm đồng thời giá trị lớn nhất và nhỏ nhất của mảng `a` (Tutorial 4 Activity 7).',
    starterCode: `public class ArrayTasks {
    public static void reverseInPlace(String[] arr) {
        // Không tạo mảng mới!
    }

    public static void printMinMax(int[] a) {
        // 1 vòng lặp duy nhất
    }
}`,
    hint: 'Để đảo tại chỗ: chạy `i` từ `0` đến `< arr.length / 2` và hoán đổi `arr[i]` với `arr[arr.length - 1 - i]`. Với min/max: khởi tạo `min = a[0]; max = a[0];` (không khởi tạo 0!).',
    solutionCode: `public class ArrayTasks {
    public static void reverseInPlace(String[] arr) {
        for (int i = 0; i < arr.length / 2; i++) {
            String temp = arr[i];
            arr[i] = arr[arr.length - 1 - i];
            arr[arr.length - 1 - i] = temp;
        }
    }

    public static void printMinMax(int[] a) {
        if (a == null || a.length == 0) return;
        int min = a[0];
        int max = a[0];
        for (int i = 1; i < a.length; i++) {
            if (a[i] < min) min = a[i];
            if (a[i] > max) max = a[i];
        }
        System.out.println("Min = " + min + ", Max = " + max);
    }
}`,
    solutionNotes: [
      'Lỗi hay gặp 1: cho `i < arr.length` sẽ đảo 2 lần làm mảng quay về y nguyên ban đầu!',
      'Lỗi hay gặp 2: gán `min = 0` sẽ sai nếu mảng toàn số dương (vd `{5, 8, 12}` lại ra `min = 0`). Phải gán `min = max = a[0]`.'
    ],
    rubric: [
      { id: 'r1', label: 'reverseInPlace: điều kiện dừng đúng i < arr.length / 2', points: 0.25 },
      { id: 'r2', label: 'reverseInPlace: hoán đổi đúng arr[i] với arr[arr.length - 1 - i] dùng biến tạm (không tạo mảng mới)', points: 0.25 },
      { id: 'r3', label: 'printMinMax: khởi tạo min = a[0] và max = a[0]', points: 0.25 },
      { id: 'r4', label: 'printMinMax: cập nhật đồng thời min và max trong 1 vòng lặp duy nhất', points: 0.25 }
    ]
  },
  {
    id: 'e4-2',
    chapter: 4,
    type: 'code',
    source: 'Tutorial 4 – Activity 2 & 5',
    title: 'Tìm tất cả số Armstrong 3 chữ số (100..999)',
    maxPoints: 1.0,
    prompt:
      'Số Armstrong 3 chữ số là số có tổng lập phương các chữ số bằng chính nó (vd: `371 = 3^3 + 7^3 + 1^3`). Viết chương trình tìm và in ra tất cả các số Armstrong trong đoạn `[100, 999]` và cho biết kết quả gồm những số nào.',
    starterCode: `public class ArmstrongNumbers {
    public static void main(String[] args) {
        // Duyệt từ 100 đến 999 và kiểm tra
    }
}`,
    hint: 'Với mỗi số `n` từ 100..999: hàng trăm `a = n / 100`, hàng chục `b = (n / 10) % 10`, hàng đơn vị `c = n % 10`. Kiểm tra `a*a*a + b*b*b + c*c*c == n`.',
    solutionCode: `public class ArmstrongNumbers {
    public static void main(String[] args) {
        for (int n = 100; n <= 999; n++) {
            int hundreds = n / 100;
            int tens     = (n / 10) % 10;
            int units    = n % 10;
            int sumCubes = hundreds * hundreds * hundreds
                         + tens * tens * tens
                         + units * units * units;
            if (sumCubes == n) {
                System.out.println(n);
            }
        }
    }
}
// Kết quả in ra 4 số: 153, 370, 371, 407`,
    solutionNotes: [
      'Kiểm tra nhanh: 153 (1+125+27), 370 (27+343+0), 371 (27+343+1), 407 (64+0+343).'
    ],
    rubric: [
      { id: 'r1', label: 'Vòng for duyệt đủ phạm vi từ 100 đến 999 (<= 999)', points: 0.2 },
      { id: 'r2', label: 'Tách đúng 3 chữ số hàng trăm, chục, đơn vị bằng / và %', points: 0.35 },
      { id: 'r3', label: 'Tính tổng lập phương và so sánh == n chính xác', points: 0.25 },
      { id: 'r4', label: 'Nêu/hiểu đúng các số kết quả (153, 370, 371, 407)', points: 0.2 }
    ]
  },

  // ==================== CHAPTER 5 ====================
  {
    id: 'e5-1',
    chapter: 5,
    type: 'code',
    source: 'Tutorial 5 – Activity 1 & 2',
    title: 'Viết static method toBinary(int n) (không dùng hàm có sẵn) & shiftArrayLeft',
    maxPoints: 1.0,
    prompt:
      '1) Viết phương thức `public static String toBinary(int n)` chuyển một số nguyên không âm `n` sang chuỗi nhị phân bằng cách chia 2 lấy dư liên tiếp (CẤM dùng `Integer.toBinaryString()`). Xử lý cả trường hợp `n == 0`.\n2) Viết phương thức `public static void shiftArrayLeft(int[] arr)` xoay trái mảng 1 vị trí (đưa phần tử đầu xuống cuối).',
    starterCode: `public class Chapter5Methods {
    public static String toBinary(int n) {
        // ...
    }

    public static void shiftArrayLeft(int[] arr) {
        // ...
    }
}`,
    hint: 'Trong `toBinary`: nối phần dư vào ĐẦU chuỗi `bin = (n % 2) + bin; n = n / 2;` (hoặc dùng `StringBuilder.append(n % 2)` rồi `reverse()`). Nhớ xử lý `if (n == 0) return "0";`.',
    solutionCode: `public class Chapter5Methods {
    public static String toBinary(int n) {
        if (n == 0) return "0";
        StringBuilder sb = new StringBuilder();
        while (n > 0) {
            sb.append(n % 2);
            n = n / 2;
        }
        return sb.reverse().toString();
    }

    public static void shiftArrayLeft(int[] arr) {
        if (arr == null || arr.length <= 1) return;
        int first = arr[0];
        for (int i = 0; i < arr.length - 1; i++) {
            arr[i] = arr[i + 1];
        }
        arr[arr.length - 1] = first;
    }
}`,
    solutionNotes: [
      'Test `toBinary(75)` → `"1001011"`; `toBinary(0)` → `"0"`.',
      'Trong `shiftArrayLeft`, phải lưu `first = arr[0]` trước vòng lặp và dừng vòng lặp tại `i < arr.length - 1` để tránh `ArrayIndexOutOfBoundsException`.'
    ],
    rubric: [
      { id: 'r1', label: 'toBinary: xử lý đúng biên n == 0 trả về "0"', points: 0.15 },
      { id: 'r2', label: 'toBinary: vòng lặp chia 2 lấy dư và ghép đúng thứ tự phải-sang-trái (hoặc reverse)', points: 0.35 },
      { id: 'r3', label: 'shiftArrayLeft: lưu tạm arr[0] trước khi dịch mảng', points: 0.2 },
      { id: 'r4', label: 'shiftArrayLeft: dịch arr[i] = arr[i+1] với i < arr.length - 1 rồi gán phần tử cuối', points: 0.3 }
    ]
  },
  {
    id: 'e5-2',
    chapter: 5,
    type: 'code',
    source: 'Tutorial 5 – Activity 5 & 6',
    title: 'Kiểm tra số Palindrome & Vẽ song song hình vuông đặc và rỗng',
    maxPoints: 1.0,
    prompt:
      '1) Viết phương thức `public static boolean isPalindrome(int n)` kiểm tra số đối xứng (vd `121` -> `true`, `321` -> `false`) bằng cách đảo ngược số học (hoặc đảo chuỗi).\n2) Viết phương thức `public static void printSquares(int n)` in ra hình vuông đặc cạnh `n`, cách 1 dấu cách rồi đến hình vuông rỗng cạnh `n` (Tutorial 5 Activity 6).',
    starterCode: `public class ShapesAndPalindrome {
    public static boolean isPalindrome(int n) {
        // ...
    }

    public static void printSquares(int n) {
        // ...
    }
}`,
    hint: 'Đảo số: `rev = rev * 10 + temp % 10; temp /= 10;`. Với hình vuông: mỗi dòng luôn có `n` dấu `*`, 1 dấu cách; sau đó dòng đầu (`row == 0`) và dòng cuối (`row == n - 1`) in `n` dấu `*`, các dòng giữa in `*` + `(n - 2)` dấu cách + `*`.',
    solutionCode: `public class ShapesAndPalindrome {
    public static boolean isPalindrome(int n) {
        if (n < 0) return false;
        int original = n;
        int reversed = 0;
        while (n > 0) {
            reversed = reversed * 10 + (n % 10);
            n /= 10;
        }
        return original == reversed;
    }

    public static void printSquares(int n) {
        for (int row = 0; row < n; row++) {
            // Hình vuông đặc bên trái
            for (int col = 0; col < n; col++) System.out.print("*");
            System.out.print(" ");
            // Hình vuông rỗng bên phải
            for (int col = 0; col < n; col++) {
                if (row == 0 || row == n - 1 || col == 0 || col == n - 1) {
                    System.out.print("*");
                } else {
                    System.out.print(" ");
                }
            }
            System.out.println();
        }
    }
}`,
    solutionNotes: [
      'Cách 2 cho `isPalindrome`: đổi sang String, đảo bằng `StringBuilder.reverse()` rồi so `.equals()`.',
      'Điều kiện biên hình vuông rỗng rất gọn: `row == 0 || row == n - 1 || col == 0 || col == n - 1`.'
    ],
    rubric: [
      { id: 'r1', label: 'isPalindrome: lưu giá trị gốc original trước khi biến đổi n', points: 0.2 },
      { id: 'r2', label: 'isPalindrome: đảo đúng chữ số/chuỗi và so sánh trả boolean', points: 0.3 },
      { id: 'r3', label: 'printSquares: in đúng hình vuông đặc bên trái + 1 khoảng trắng', points: 0.2 },
      { id: 'r4', label: 'printSquares: in đúng hình vuông rỗng bên phải (đủ 4 cạnh biên và ruột rỗng)', points: 0.3 }
    ]
  },

  // ==================== CHAPTER 6 ====================
  {
    id: 'e6-1',
    chapter: 6,
    type: 'code',
    source: 'Tutorial 6 – Activity 1',
    title: 'Mở rộng lớp BankAccount (holderName, interestRate, toString, transfer)',
    maxPoints: 1.0,
    prompt:
      'Mở rộng lớp `BankAccount` (có `double balance; int transactions; deposit(); withdraw();`) với 4 yêu cầu chuẩn của Tutorial 6 Activity 1:\n1) Thêm thuộc tính `String holderName` và `double interestRate`, cập nhật Constructor để khởi tạo chúng (`transactions = 1`).\n2) Thêm `annualInterest()` cộng tiền lãi hằng năm vào `balance`.\n3) Thêm `toString()` trả về định dạng `"Benson, $117.25"` hoặc `"Mathew, -$17.50"` (nếu số dư âm thì dấu `-` đứng trước `$`).\n4) Thêm `transfer(BankAccount other, double amount)`: chuyển tiền sang tài khoản `other` với phí `$0.5`; nếu không đủ tiền trả cả `amount + 0.5` thì in thông báo lỗi và không chuyển.',
    starterCode: `public class BankAccount {
    String holderName;
    double balance;
    double interestRate;
    int transactions;

    // Constructor, deposit, withdraw, annualInterest, toString, transfer
}`,
    hint: 'Trong `toString()`, dùng `String.format("%.2f", Math.abs(balance))` kết hợp kiểm tra `balance < 0`. Trong `transfer`, kiểm tra `if (balance < amount + 0.5)` trước khi gọi `this.withdraw(amount + 0.5)` và `other.deposit(amount)`.',
    solutionCode: `public class BankAccount {
    String holderName;
    double balance;
    double interestRate;
    int transactions;

    public BankAccount(String holderName, double initial, double interestRate) {
        this.holderName = holderName;
        this.balance = initial;
        this.interestRate = interestRate;
        this.transactions = 1;
    }

    public void deposit(double amount) {
        this.balance += amount;
        this.transactions++;
    }

    public void withdraw(double amount) {
        this.balance -= amount;
        this.transactions++;
    }

    public void annualInterest() {
        this.balance += this.balance * this.interestRate;
    }

    public String toString() {
        if (this.balance < 0) {
            return String.format("%s, -$%.2f", holderName, -balance);
        }
        return String.format("%s, $%.2f", holderName, balance);
    }

    public void transfer(BankAccount other, double amount) {
        double fee = 0.5;
        if (this.balance < amount + fee) {
            System.out.println("Not enough balance to transfer!");
            return;
        }
        this.withdraw(amount + fee);
        other.deposit(amount);
    }
}`,
    solutionNotes: [
      'Lưu ý dùng `this.` để tránh nhầm giữa field và parameter cùng tên.',
      'Trong `transfer`, tài khoản nguồn bị trừ `amount + 0.5`, còn tài khoản đích `other` nhận đúng `amount`.'
    ],
    rubric: [
      { id: 'r1', label: 'Khai báo đúng thuộc tính và Constructor khởi tạo holderName, balance, interestRate, transactions = 1', points: 0.25 },
      { id: 'r2', label: 'Viết đúng annualInterest() cộng lãi vào balance', points: 0.15 },
      { id: 'r3', label: 'Viết đúng toString() xử lý cả số dương ($117.25) và số âm (-$17.50) với 2 chữ số thập phân', points: 0.3 },
      { id: 'r4', label: 'Viết đúng transfer(): kiểm tra balance < amount + 0.5, báo lỗi nếu thiếu, trừ nguồn amount+0.5 và cộng đích amount', points: 0.3 }
    ]
  },
  {
    id: 'e6-2',
    chapter: 6,
    type: 'code',
    source: 'Tutorial 6 – Activity 4 & Lecture 6 Slide 24–33',
    title: 'Cài đặt lớp List (mảng động tự tăng/giảm kích thước) + Giải thích Reference',
    maxPoints: 1.0,
    prompt:
      '1) Hoàn thiện lớp `List` (Tutorial 6 Activity 4) gồm thuộc tính `int[] els` (khởi tạo mảng rỗng độ dài 0) và `int size` (0), cùng 3 phương thức: `add(int val)`, `remove(int index)` và `get(int index)`.\n2) Giải thích ngắn gọn vì sao `tim1 == tim2` trả về `false` khi cả hai được tạo bằng `new Baby("Timmy", true)`.',
    starterCode: `public class List {
    int[] els;
    int size;

    public List() {
        els = new int[0];
        size = 0;
    }

    public void add(int val) { /* ... */ }
    public void remove(int index) { /* ... */ }
    public int get(int index) { /* ... */ }
}`,
    hint: '`add`: tạo `newArr = new int[size + 1]`, copy `0..size-1`, đặt `newArr[size] = val`, gán `els = newArr; size++;`. `remove(index)`: tạo `newArr = new int[size - 1]`, copy bỏ qua phần tử tại `index`.',
    solutionCode: `public class List {
    int[] els;
    int size;

    public List() {
        this.els = new int[0];
        this.size = 0;
    }

    public void add(int val) {
        int[] newArr = new int[size + 1];
        for (int i = 0; i < size; i++) {
            newArr[i] = els[i];
        }
        newArr[size] = val;
        els = newArr;
        size++;
    }

    public void remove(int index) {
        if (index < 0 || index >= size) return;
        int[] newArr = new int[size - 1];
        for (int i = 0, j = 0; i < size; i++) {
            if (i == index) continue;
            newArr[j++] = els[i];
        }
        els = newArr;
        size--;
    }

    public int get(int index) {
        return els[index];
    }
}`,
    solutionNotes: [
      'Phần 2: `tim1` và `tim2` là biến kiểu tham chiếu (reference), chỉ lưu địa chỉ bộ nhớ trỏ tới đối tượng. Hai lần gọi `new` cấp phát hai vùng nhớ khác nhau → `==` so sánh địa chỉ nên trả về `false`.'
    ],
    rubric: [
      { id: 'r1', label: 'Constructor khởi tạo els = new int[0] và size = 0; get(index) trả về els[index]', points: 0.2 },
      { id: 'r2', label: 'add(val): cấp phát mảng mới size+1, copy mảng cũ, gán cuối, cập nhật els và size++', points: 0.3 },
      { id: 'r3', label: 'remove(index): cấp phát mảng mới size-1, copy bỏ qua phần tử tại index, cập nhật els và size--', points: 0.3 },
      { id: 'r4', label: 'Giải thích đúng bản chất Reference và toán tử == so sánh địa chỉ', points: 0.2 }
    ]
  },

  // ==================== CHAPTER 7 ====================
  {
    id: 'e7-1',
    chapter: 7,
    type: 'code',
    source: 'Tutorial 7 – Activity 2, 3 & 4',
    title: 'Nhập số an toàn với Exception + Đệ quy đổi nhị phân & đảo chuỗi',
    maxPoints: 1.0,
    prompt:
      '1) Viết đoạn mã (hoặc phương thức) đọc số nguyên `n` nằm trong đoạn `[1000, 999999]` dùng `try...catch` đảm bảo chương trình không crash khi nhập chữ và yêu cầu nhập lại tới khi hợp lệ (Tutorial 7 Activity 4).\n2) Viết phương thức ĐỆ QUY `public static String decToBin(int n)` đổi số nguyên dương sang chuỗi nhị phân (Tutorial 7 Activity 2).',
    starterCode: `public static int readValidNumber(Scanner sc) {
    // try-catch trong vòng lặp, kiểm tra [1000, 999999]
}

public static String decToBin(int n) {
    // Đệ quy
}`,
    hint: 'Trong `catch`, BẮT BUỘC gọi `sc.nextLine();` để xả bộ đệm. Với đệ quy `decToBin(n)`: base case `if (n < 2) return "" + n;`, bước đệ quy `return decToBin(n / 2) + (n % 2);`.',
    solutionCode: `public static int readValidNumber(Scanner sc) {
    int n = 0;
    boolean valid = false;
    while (!valid) {
        try {
            System.out.print("Enter integer [1000..999999]: ");
            n = sc.nextInt();
            if (n >= 1000 && n <= 999999) {
                valid = true;
            } else {
                System.out.println("Out of range!");
            }
        } catch (Exception e) {
            System.out.println("Invalid integer!");
            sc.nextLine(); // xả token lỗi khỏi buffer
        }
    }
    return n;
}

public static String decToBin(int n) {
    if (n < 2) {
        return String.valueOf(n);
    }
    return decToBin(n / 2) + (n % 2);
}`,
    solutionNotes: [
      'Kiểm tra đệ quy với `n = 5`: `decToBin(5)` = `decToBin(2) + "1"` = `decToBin(1) + "0" + "1"` = `"101"`.',
      'Thưởng: in dấu phẩy hàng nghìn cho `n` ở Activity 4: `System.out.printf("%,d%n", n);` hoặc tách `n / 1000` và `String.format("%03d", n % 1000)`.'
    ],
    rubric: [
      { id: 'r1', label: 'Vòng lặp nhập liệu bọc try...catch bắt Exception/InputMismatchException', points: 0.25 },
      { id: 'r2', label: 'Có lệnh sc.nextLine() trong catch để tránh lặp vô hạn và kiểm tra miền [1000, 999999]', points: 0.25 },
      { id: 'r3', label: 'decToBin: điều kiện dừng đệ quy đúng (n < 2 hoặc n == 0 / n == 1)', points: 0.25 },
      { id: 'r4', label: 'decToBin: lời gọi đệ quy đúng thứ tự decToBin(n / 2) + (n % 2)', points: 0.25 }
    ]
  },
  {
    id: 'e7-2',
    chapter: 7,
    type: 'theory',
    source: 'Lecture 7 – Slide 20–42',
    title: 'Phân tích Method Overloading, 3 cấp độ Scope & StringBuilder',
    maxPoints: 1.0,
    prompt:
      'Trả lời ngắn gọn kèm ví dụ code Java cho 3 câu hỏi chuẩn Lecture 7:\n1) Thế nào là Method Overloading? Tại sao 2 hàm `public int calc(int a)` và `public double calc(int x)` lại gây lỗi biên dịch?\n2) Nêu 3 cấp độ phạm vi biến (Variable Scope) trong Java và chỉ ra lỗi trong đoạn: `for (int i = 0; i < 5; i++) {} System.out.println(i);`\n3) Tại sao nên dùng `StringBuilder` thay vì `String` khi ghép chuỗi trong vòng lặp? Nêu 3 phương thức đặc trưng của `StringBuilder`.',
    hint: 'Nhấn mạnh "method signature = name + parameter types", 3 scope (class/global, method/local, block), và các hàm `append`, `insert`, `reverse`, `delete`, `toString`.',
    solutionNotes: [
      '1) Overloading: định nghĩa >= 2 phương thức CÙNG tên nhưng KHÁC danh sách tham số (số lượng hoặc kiểu). Trình biên dịch binding theo chữ ký (signature = tên + kiểu tham số), KHÔNG tính kiểu trả về → `calc(int)` bị trùng signature → lỗi biên dịch.',
      '2) 3 cấp độ Scope: (a) Class/Global scope (khai báo ngoài method — static dùng được mọi nơi, non-static chỉ dùng trong non-static method); (b) Method/Local scope (khai báo trong method); (c) Block scope (khai báo trong `{ }` như `if`, `for`, `while`, `switch`, `try-catch`). Trong ví dụ, `i` có block scope chỉ tồn tại trong vòng `for`, ra ngoài gây lỗi `cannot find symbol`.',
      '3) Nối `String` trong vòng lặp tạo ra nhiều đối tượng `String` mới gây tốn bộ nhớ & CPU; `StringBuilder` sửa trực tiếp trên bộ đệm nội bộ nên nhanh hơn nhiều. Phương thức chính: `append()`, `insert()`, `reverse()`, `delete()`, `deleteCharAt()`, `toString()`.'
    ],
    rubric: [
      { id: 'r1', label: 'Định nghĩa đúng Method Overloading và giải thích kiểu trả về không thuộc signature', points: 0.35 },
      { id: 'r2', label: 'Nêu đủ 3 cấp độ scope (Class/Global, Method/Local, Block) và giải thích đúng lỗi biến i', points: 0.35 },
      { id: 'r3', label: 'Giải thích hiệu năng của StringBuilder so với nối String trong vòng lặp', points: 0.15 },
      { id: 'r4', label: 'Kể đúng ít nhất 3 phương thức của StringBuilder (append, reverse, insert, delete, toString...)', points: 0.15 }
    ]
  },

  // ==================== CHAPTER 8 ====================
  {
    id: 'e8-1',
    chapter: 8,
    type: 'code',
    source: 'Tutorial 8 – Activity 4 & Lecture 8 Slide 35',
    title: 'Quản lý sinh viên theo lớp dùng Map<String, List<String>> (ClassManager)',
    maxPoints: 1.0,
    prompt:
      'Viết 2 phương thức thao tác trên cấu trúc `Map<String, List<String>> classes = new HashMap<>();` theo đúng Tutorial 8 Activity 4:\n1) `addStudent(Map<String, List<String>> classes, String className, String studentName)`: thêm sinh viên vào lớp `className` (nếu lớp chưa có trong Map thì tạo mới `ArrayList<String>` rồi đưa vào Map).\n2) `displayClass(Map<String, List<String>> classes, String className)`: in toàn bộ sinh viên trong lớp bằng vòng lặp enhanced for; nếu lớp không tồn tại in `"Class not found"`.',
    starterCode: `import java.util.*;

public class ClassManager {
    public static void addStudent(Map<String, List<String>> classes, String className, String studentName) {
        // ...
    }

    public static void displayClass(Map<String, List<String>> classes, String className) {
        // ...
    }
}`,
    hint: 'Kiểm tra `if (!classes.containsKey(className))` thì `classes.put(className, new ArrayList<>());`, sau đó `classes.get(className).add(studentName);`.',
    solutionCode: `import java.util.*;

public class ClassManager {
    public static void addStudent(Map<String, List<String>> classes, String className, String studentName) {
        if (!classes.containsKey(className)) {
            classes.put(className, new ArrayList<>());
        }
        classes.get(className).add(studentName);
    }

    public static void displayClass(Map<String, List<String>> classes, String className) {
        if (!classes.containsKey(className)) {
            System.out.println("Class not found");
            return;
        }
        List<String> students = classes.get(className);
        for (String st : students) {
            System.out.println("- " + st);
        }
    }
}`,
    solutionNotes: [
      'Lỗi hay gặp: quên kiểm tra `!classes.containsKey(className)` trước khi gọi `.get(className).add(...)` dẫn tới `NullPointerException`!',
      'Enhanced for loop `for (String st : students)` ngắn gọn và đúng trọng tâm Lecture 8.'
    ],
    rubric: [
      { id: 'r1', label: 'addStudent: kiểm tra lớp chưa tồn tại (!containsKey) thì khởi tạo ArrayList mới và put vào Map', points: 0.35 },
      { id: 'r2', label: 'addStudent: thêm studentName vào danh sách của lớp tương ứng', points: 0.2 },
      { id: 'r3', label: 'displayClass: kiểm tra không có lớp và in đúng "Class not found"', points: 0.2 },
      { id: 'r4', label: 'displayClass: lấy List và duyệt in sinh viên (bằng enhanced for hoặc for chuẩn)', points: 0.25 }
    ]
  },
  {
    id: 'e8-2',
    chapter: 8,
    type: 'code',
    source: 'Lecture 8 – Slide 35 & Tutorial 8 Activity 2',
    title: 'Đếm tần suất từ với HashMap & Lọc từ vựng không trùng với TreeSet',
    maxPoints: 1.0,
    prompt:
      'Cho một chuỗi văn bản `String text = "Java is fun and java is powerful";`.\nViết phương thức:\n1) Đếm số lần xuất hiện của mỗi từ (KHÔNG phân biệt hoa thường) lưu vào `HashMap<String, Integer>`.\n2) Lọc ra tập các từ duy nhất và sắp xếp theo thứ tự bảng chữ cái (A → Z) bằng `TreeSet<String>`.',
    starterCode: `import java.util.*;

public class WordStats {
    public static void analyze(String text) {
        // tách từ bằng split(" "), đổi toLowerCase()
    }
}`,
    hint: 'Dùng `text.toLowerCase().split("\\\\s+")` (hoặc `split(" ")`). Với `HashMap`, kiểm tra `containsKey(w)` để tăng `get(w) + 1` hoặc `put(w, 1)`. Với `TreeSet`, chỉ cần `set.add(w)` hoặc `new TreeSet<>(freq.keySet())`.',
    solutionCode: `import java.util.*;

public class WordStats {
    public static void analyze(String text) {
        String[] words = text.toLowerCase().trim().split("\\\\s+");

        // 1. Đếm tần suất từ bằng HashMap
        HashMap<String, Integer> wordFreqs = new HashMap<>();
        for (String w : words) {
            if (wordFreqs.containsKey(w)) {
                wordFreqs.put(w, wordFreqs.get(w) + 1);
            } else {
                wordFreqs.put(w, 1);
            }
        }

        // 2. Tập từ vựng duy nhất đã sắp xếp tăng dần bằng TreeSet
        TreeSet<String> vocab = new TreeSet<>(wordFreqs.keySet());

        System.out.println("Frequencies: " + wordFreqs);
        System.out.println("Sorted vocabulary: " + vocab);
    }
}`,
    solutionNotes: [
      'Với input mẫu: `wordFreqs` có `java=2, is=2, fun=1, and=1, powerful=1`; `vocab` = `[and, fun, is, java, powerful]`.',
      'Nhớ `TreeSet` vừa loại trùng vừa tự sắp xếp tăng dần.'
    ],
    rubric: [
      { id: 'r1', label: 'Chuyển toLowerCase() để không phân biệt hoa thường và tách từ bằng split()', points: 0.25 },
      { id: 'r2', label: 'Khởi tạo HashMap<String, Integer> (dùng Wrapper Integer) đúng', points: 0.2 },
      { id: 'r3', label: 'Cập nhật đúng tần suất (containsKey -> get+1, else -> 1)', points: 0.3 },
      { id: 'r4', label: 'Sử dụng TreeSet<String> để loại trùng và tự sắp xếp A-Z', points: 0.25 }
    ]
  },

  // ==================== CHAPTER 9 ====================
  {
    id: 'e9-1',
    chapter: 9,
    type: 'trace',
    source: 'Lecture 9 – Slide 29–39',
    title: 'Kẻ Bảng vết (Trace) cho Selection Sort & Binary Search',
    maxPoints: 1.0,
    prompt:
      '1) Kẻ bảng vết trạng thái mảng sau MỖI lượt lặp ngoài của thuật toán **Selection Sort** tăng dần cho mảng: `{53, 65, 57, 19, 91, 89}` (ghi rõ `i`, `min_pos`, cặp hoán đổi và mảng sau lượt đó).\n2) Kẻ bảng vết (`low`, `high`, `mid`, `list[mid]`, hướng tìm) của **Binary Search** (chỉ số 0-based `0..11`) tìm `target = 42` trên mảng đã sắp: `{5, 19, 31, 42, 47, 50, 53, 57, 64, 65, 89, 91}`.',
    hint: 'Selection Sort có `n - 1 = 5` lượt lặp (`i = 0..4`). Binary Search bắt đầu `low = 0, high = 11`, tính `mid = (low + high) / 2` (chia nguyên).',
    solutionTable: {
      caption: 'Phần 1: Trace Selection Sort (0-based) & Phần 2: Trace Binary Search (target = 42)',
      headers: ['Phần / Bước', 'Tham số (i / min_pos hoặc low, high, mid)', 'Hành động / So sánh', 'Trạng thái / Kết quả'],
      rows: [
        ['SelSort i=0', 'min_pos = 3 (giá trị 19)', 'Swap a[0] & a[3]', '{19, 65, 57, 53, 91, 89}'],
        ['SelSort i=1', 'min_pos = 3 (giá trị 53)', 'Swap a[1] & a[3]', '{19, 53, 57, 65, 91, 89}'],
        ['SelSort i=2', 'min_pos = 2 (giá trị 57)', 'Swap a[2] & a[2] (không đổi)', '{19, 53, 57, 65, 91, 89}'],
        ['SelSort i=3', 'min_pos = 3 (giá trị 65)', 'Swap a[3] & a[3] (không đổi)', '{19, 53, 57, 65, 91, 89}'],
        ['SelSort i=4', 'min_pos = 5 (giá trị 89)', 'Swap a[4] & a[5]', '{19, 53, 57, 65, 89, 91}'],
        ['BinSearch #1', 'low=0, high=11 -> mid=5', 'a[5] = 50 > 42 -> tìm trái (high=4)', 'Khoảng [0..4]'],
        ['BinSearch #2', 'low=0, high=4 -> mid=2', 'a[2] = 31 < 42 -> tìm phải (low=3)', 'Khoảng [3..4]'],
        ['BinSearch #3', 'low=3, high=4 -> mid=3', 'a[3] = 42 == 42 -> TÌM THẤY!', 'Return 3 (3 bước)']
      ]
    },
    solutionNotes: [
      'Lưu ý: nếu đánh chỉ số 1-based như trên slide (1..12), Binary Search cho mid = 6 (50), mid = 3 (31), mid = 4 (42) — cũng đúng 3 bước!',
      'Trên đề thi, nhớ ghi rõ quy ước 0-based hay 1-based ở đầu bảng.'
    ],
    rubric: [
      { id: 'r1', label: 'Selection Sort: xác định đúng min_pos và mảng sau lượt 1 ({19,65,57,53,91,89}) và lượt 2 ({19,53,57,65,91,89})', points: 0.3 },
      { id: 'r2', label: 'Selection Sort: hoàn thiện đủ 5 lượt tới mảng kết quả {19,53,57,65,89,91}', points: 0.2 },
      { id: 'r3', label: 'Binary Search: tính đúng các bộ (low, high, mid) và so sánh a[mid] với 42 ở mỗi bước', points: 0.35 },
      { id: 'r4', label: 'Binary Search: kết luận đúng vị trí tìm thấy và số bước thực hiện (3 bước)', points: 0.15 }
    ]
  },
  {
    id: 'e9-2',
    chapter: 9,
    type: 'code',
    source: 'Tutorial 9 – Activity 1, 2 & 3',
    title: 'Chuyển mã giả sang Java: BinarySearch & Giao hai tập hợp Intersect(A, B)',
    maxPoints: 1.0,
    prompt:
      'Cài đặt bằng Java hai phương thức static từ mã giả của Tutorial 9:\n1) `public static int binarySearch(int[] a, int k, int low, int high)` (đệ quy, trả về vị trí của `k` hoặc `-1` nếu không có).\n2) `public static Set<Integer> intersect(Set<Integer> a, Set<Integer> b)` tìm tập giao `C = A ∩ B` (đúng mã giả: nếu `|A| > |B|` thì đổi chỗ `A` và `B`, rồi duyệt từng phần tử `x` trong `A`, nếu `x` thuộc `B` thì thêm vào `C`).',
    starterCode: `import java.util.*;

public class AlgoImpl {
    public static int binarySearch(int[] a, int k, int low, int high) {
        // ...
    }

    public static Set<Integer> intersect(Set<Integer> a, Set<Integer> b) {
        // ...
    }
}`,
    hint: 'BinarySearch: kiểm tra `if (high < low) return -1;` trước; `mid = (low + high) / 2`. Intersect: kiểm tra `b.contains(x)` và trả về `HashSet<Integer> c`.',
    solutionCode: `import java.util.*;

public class AlgoImpl {
    public static int binarySearch(int[] a, int k, int low, int high) {
        if (high < low) {
            return -1;
        }
        int mid = (low + high) / 2;
        if (a[mid] == k) {
            return mid;
        } else if (a[mid] > k) {
            return binarySearch(a, k, low, mid - 1);
        } else {
            return binarySearch(a, k, mid + 1, high);
        }
    }

    public static Set<Integer> intersect(Set<Integer> a, Set<Integer> b) {
        Set<Integer> c = new HashSet<>();
        if (a.size() > b.size()) {
            Set<Integer> temp = a;
            a = b;
            b = temp;
        }
        for (int x : a) {
            if (b.contains(x)) {
                c.add(x);
            }
        }
        return c;
    }
}`,
    solutionNotes: [
      'Cẩn thận điều kiện dừng `high < low` (không phải `<=`) và cập nhật `mid - 1` / `mid + 1` để tránh đệ quy vô hạn.',
      'Trong `intersect`, dùng `a.size()` và `b.contains(x)`.'
    ],
    rubric: [
      { id: 'r1', label: 'binarySearch: điều kiện dừng high < low trả về -1 và tính mid = (low + high) / 2', points: 0.25 },
      { id: 'r2', label: 'binarySearch: 3 nhánh so sánh ==, > (low..mid-1), < (mid+1..high) chính xác', points: 0.3 },
      { id: 'r3', label: 'intersect: có bước kiểm tra a.size() > b.size() để hoán đổi a, b', points: 0.2 },
      { id: 'r4', label: 'intersect: duyệt enhanced for qua a, kiểm tra b.contains(x) rồi thêm vào tập kết quả c', points: 0.25 }
    ]
  },

  // ==================== CHAPTER 10 ====================
  {
    id: 'e10-1',
    chapter: 10,
    type: 'code',
    source: 'Tutorial 10 – Activity 2 & 5',
    title: 'Đọc file bỏ dòng trắng (RemoveBlanks) & Đánh số dòng (LineNumbers)',
    maxPoints: 1.0,
    prompt:
      'Viết chương trình Java dùng `Scanner` và `PrintWriter` đọc tệp `input.txt`, bỏ qua các dòng trống (chỉ có khoảng trắng hoặc rỗng), và ghi các dòng còn lại ra tệp `output.txt` có đánh số thứ tự ở đầu dòng dạng `1. <nội dung>`, `2. <nội dung>`, ... Xử lý ngoại lệ bằng `try-catch` và đóng tài nguyên đầy đủ.',
    starterCode: `import java.io.*;
import java.util.Scanner;

public class CleanAndNumberLines {
    public static void main(String[] args) {
        // Đọc input.txt, bỏ dòng trắng, ghi output.txt kèm số thứ tự
    }
}`,
    hint: 'Dùng `while (sc.hasNextLine())`, đọc `String line = sc.nextLine();`, kiểm tra `if (!line.trim().isEmpty())` rồi tăng biến đếm `lineNo++` và `pw.println(lineNo + ". " + line);`. Nhớ `sc.close()` và `pw.close()`!',
    solutionCode: `import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.Scanner;

public class CleanAndNumberLines {
    public static void main(String[] args) {
        try {
            Scanner sc = new Scanner(new File("input.txt"));
            PrintWriter pw = new PrintWriter("output.txt");
            int lineNo = 1;
            while (sc.hasNextLine()) {
                String line = sc.nextLine();
                if (!line.trim().isEmpty()) {
                    pw.println(lineNo + ". " + line);
                    lineNo++;
                }
            }
            sc.close();
            pw.close();
        } catch (FileNotFoundException e) {
            System.out.println("File error: " + e.getMessage());
        }
    }
}`,
    solutionNotes: [
      'Dùng `!line.trim().isEmpty()` tốt hơn `!line.equals("")` vì loại được cả dòng chỉ chứa dấu cách/tab.',
      'KHÔNG ĐƯỢC QUÊN `pw.close()`, nếu quên file `output.txt` sẽ trống rỗng!'
    ],
    rubric: [
      { id: 'r1', label: 'Mở Scanner(new File("input.txt")) và PrintWriter("output.txt") trong try-catch (FileNotFoundException)', points: 0.25 },
      { id: 'r2', label: 'Vòng lặp while (sc.hasNextLine()) đọc từng dòng bằng sc.nextLine()', points: 0.25 },
      { id: 'r3', label: 'Lọc bỏ dòng trống (!line.trim().isEmpty()) và ghi đúng format "1. " + line', points: 0.3 },
      { id: 'r4', label: 'Đóng đầy đủ sc.close() và pw.close() (flush buffer)', points: 0.2 }
    ]
  },
  {
    id: 'e10-2',
    chapter: 10,
    type: 'debug',
    source: 'Lecture 10 – Slide 15, 17, 21–24',
    title: 'Tìm & sửa lỗi đọc/ghi file với File, Scanner và PrintWriter',
    maxPoints: 1.0,
    prompt:
      'Đoạn mã sau nhằm đọc file `data.txt` (gồm dòng 1: `15`, dòng 2: `FIT-PR1`) rồi ghi kết quả sang `out.txt`, nhưng chứa 4 lỗi nghiêm trọng. Hãy chỉ ra và sửa lại cho đúng:\n```java\npublic class FileBug {\n    public static void main(String[] args) {\n        File f = new File("data.txt");\n        Scanner sc = new Scanner(f);\n        int n = sc.nextInt();\n        String title = sc.nextLine();\n        PrintWriter pw = new PrintWriter("out.txt");\n        pw.println(n + ": " + title);\n    }\n}\n```',
    hint: 'Kiểm tra: (1) thiếu import; (2) checked exception `FileNotFoundException` chưa được `throws` hoặc `try-catch`; (3) bẫy `\\n` giữa `nextInt()` và `nextLine()`; (4) quên `pw.close()`!',
    solutionCode: `import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.Scanner;

public class FileBug {
    public static void main(String[] args) {
        try {
            File f = new File("data.txt");
            Scanner sc = new Scanner(f);
            int n = sc.nextInt();
            sc.nextLine();                 // Sửa 3: xóa ký tự '\\n' thừa sau nextInt()
            String title = sc.nextLine();
            PrintWriter pw = new PrintWriter("out.txt");
            pw.println(n + ": " + title);
            sc.close();
            pw.close();                    // Sửa 4: flush & đóng PrintWriter!
        } catch (FileNotFoundException e) { // Sửa 2: xử lý FileNotFoundException
            System.out.println("Error: " + e.getMessage());
        }
    }
}`,
    solutionNotes: [
      'Lỗi 1: thiếu `import java.io.*;` và `import java.util.Scanner;`.',
      'Lỗi 2: `new Scanner(f)` và `new PrintWriter(...)` ném checked `FileNotFoundException` nhưng không có `try-catch` hay `throws`.',
      'Lỗi 3: thiếu `sc.nextLine();` sau `sc.nextInt()` làm `title` bị nhận chuỗi rỗng `""`.',
      'Lỗi 4: không gọi `pw.close()` (hay `pw.flush()`) khiến dữ liệu không được đẩy từ buffer xuống `out.txt`.'
    ],
    rubric: [
      { id: 'r1', label: 'Bổ sung đúng import cho File, PrintWriter, FileNotFoundException và Scanner', points: 0.2 },
      { id: 'r2', label: 'Xử lý ngoại lệ FileNotFoundException bằng try-catch hoặc throws', points: 0.25 },
      { id: 'r3', label: 'Thêm sc.nextLine() để xả ký tự xuống dòng sau nextInt()', points: 0.3 },
      { id: 'r4', label: 'Gọi pw.close() (và sc.close()) để đẩy buffer xuống file', points: 0.25 }
    ]
  },

  // ==================== CHAPTER 11 ====================
  {
    id: 'e11-1',
    chapter: 11,
    type: 'code',
    source: 'Lecture 11 – Slide 11–14 & 21',
    title: 'In bảng dữ liệu định dạng (format) & Ghi nối tiếp (Append) bằng BufferedWriter',
    maxPoints: 1.0,
    prompt:
      '1) Viết câu lệnh `System.out.format(...)` in một dòng bảng sinh viên có định dạng chính xác: `| 00015 | Alex           | 1C18 | 6.5 |` (với `id = 15` rộng 5 đệm số 0, `name = "Alex"` rộng 15 căn trái, `className = "1C18"` rộng 5 căn phải, `score = 6.5` rộng 4 lấy 1 chữ số thập phân, kèm xuống dòng chuẩn hệ điều hành).\n2) Viết đoạn mã mở file `log.txt` ở chế độ GHI NỐI TIẾP (không xóa nội dung cũ) dùng `FileWriter` + `BufferedWriter` để ghi thêm 1 dòng `"Updated successfully"` và đóng file.',
    starterCode: `// Phần 1: System.out.format(...)
int id = 15; String name = "Alex"; String cls = "1C18"; double score = 6.5;

// Phần 2: Append vào log.txt bằng BufferedWriter
`,
    hint: 'Phần 1 xem Lecture 11 Slide 11: `"| %05d | %-15s|%5s |%4.1f |%n"`. Phần 2: `new FileWriter("log.txt", true)` bọc trong `BufferedWriter`, gọi `write()`, `newLine()`, `close()`.',
    solutionCode: `// Phần 1: In dòng bảng định dạng
System.out.format("| %05d | %-15s|%5s |%4.1f |%n", id, name, cls, score);

// Phần 2: Ghi nối tiếp (append) bằng FileWriter + BufferedWriter
try {
    FileWriter fw = new FileWriter("log.txt", true);
    BufferedWriter bw = new BufferedWriter(fw);
    bw.write("Updated successfully");
    bw.newLine();
    bw.close();
} catch (IOException e) {
    System.out.println("Write error: " + e.getMessage());
}`,
    solutionNotes: [
      '`%05d` → `00015`; `%-15s` → `"Alex           "` (căn trái); `%5s` → `" 1C18"` (căn phải); `%4.1f` → `" 6.5"`; `%n` → newline chuẩn OS.',
      'Tham số `true` trong `new FileWriter("log.txt", true)` kích hoạt chế độ append.'
    ],
    rubric: [
      { id: 'r1', label: 'Format đúng 4 specifier: %05d, %-15s, %5s, %4.1f và %n', points: 0.4 },
      { id: 'r2', label: 'Mở FileWriter với cờ append = true (new FileWriter("log.txt", true))', points: 0.25 },
      { id: 'r3', label: 'Bọc BufferedWriter, gọi write(), newLine() và close()', points: 0.2 },
      { id: 'r4', label: 'Xử lý IOException bằng try-catch hoặc throws', points: 0.15 }
    ]
  },
  {
    id: 'e11-2',
    chapter: 11,
    type: 'code',
    source: 'Tutorial 11 – Activity 1, 2 & 3 / Lecture 11 Slide 24–31',
    title: 'Lưu & Đọc ArrayList<String> bằng Serialization (ObjectOutputStream / ObjectInputStream)',
    maxPoints: 1.0,
    prompt:
      'Viết 2 phương thức static chuẩn Tutorial 10/11:\n1) `saveList(ArrayList<String> list, String fileName)`: tuần tự hóa (serialize) `list` ra file nhị phân dùng `FileOutputStream` & `ObjectOutputStream`.\n2) `loadList(String fileName)`: đọc và giải tuần tự (deserialize) trả về `ArrayList<String>` dùng `FileInputStream` & `ObjectInputStream`.',
    starterCode: `import java.io.*;
import java.util.ArrayList;

public class ObjectSerializer {
    public static void saveList(ArrayList<String> list, String fileName) throws Exception {
        // ...
    }

    public static ArrayList<String> loadList(String fileName) throws Exception {
        // ...
    }
}`,
    hint: 'Ghi: `ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream(fileName)); oos.writeObject(list); oos.close();`. Đọc: nhớ ép kiểu `(ArrayList<String>) ois.readObject()`.',
    solutionCode: `import java.io.*;
import java.util.ArrayList;

public class ObjectSerializer {
    public static void saveList(ArrayList<String> list, String fileName) throws IOException {
        FileOutputStream fos = new FileOutputStream(fileName);
        ObjectOutputStream oos = new ObjectOutputStream(fos);
        oos.writeObject(list);
        oos.close();
    }

    @SuppressWarnings("unchecked")
    public static ArrayList<String> loadList(String fileName) throws IOException, ClassNotFoundException {
        FileInputStream fis = new FileInputStream(fileName);
        ObjectInputStream ois = new ObjectInputStream(fis);
        ArrayList<String> list = (ArrayList<String>) ois.readObject();
        ois.close();
        return list;
    }
}`,
    solutionNotes: [
      '`ois.readObject()` trả về kiểu `Object` nên bắt buộc phải ép kiểu `(ArrayList<String>)` và có thể ném `ClassNotFoundException`.',
      'Nhớ đóng stream `oos.close()` và `ois.close()`.'
    ],
    rubric: [
      { id: 'r1', label: 'saveList: tạo đúng FileOutputStream và ObjectOutputStream', points: 0.25 },
      { id: 'r2', label: 'saveList: gọi oos.writeObject(list) và oos.close()', points: 0.25 },
      { id: 'r3', label: 'loadList: tạo đúng FileInputStream và ObjectInputStream', points: 0.2 },
      { id: 'r4', label: 'loadList: gọi ois.readObject() kèm ép kiểu (ArrayList<String>), đóng ois và return', points: 0.3 }
    ]
  },

  // ==================== CHAPTER 12 ====================
  {
    id: 'e12-1',
    chapter: 12,
    type: 'code',
    source: 'Tutorial 12 – Activity 1 & 2 / Lecture 12 Slide 8–16',
    title: 'Viết lớp RedCrossPanel (extends JPanel) & JFrame hiển thị căn giữa',
    maxPoints: 1.0,
    prompt:
      'Viết chương trình Swing gồm:\n1) Lớp `RedCrossPanel` kế thừa `JPanel`: đặt kích thước mong muốn `450 x 450` bằng `setPreferredSize(new Dimension(450, 450))` trong constructor; ghi đè `@Override public void paintComponent(Graphics g)` vẽ hình tròn đỏ kín đường kính 450 chạm viền panel, và vẽ dấu cộng màu trắng căn chính giữa gồm thanh dọc `110 x 300` và thanh ngang `300 x 110`.\n2) Hàm `main` tạo `JFrame`, thêm `RedCrossPanel`, gọi `pack()`, căn giữa màn hình, đặt thoát chương trình khi đóng cửa sổ và hiện cửa sổ.',
    starterCode: `import javax.swing.*;
import java.awt.*;

public class RedCrossPanel extends JPanel {
    // Constructor & paintComponent
}

// Hàm main tạo JFrame`,
    hint: 'Góc trên-trái thanh dọc: `x = (450 - 110) / 2 = 170`, `y = (450 - 300) / 2 = 75`. Thanh ngang: `x = 75`, `y = 170`. Đừng quên đổi `g.setColor(Color.WHITE)` trước khi vẽ 2 hình chữ nhật!',
    solutionCode: `import javax.swing.*;
import java.awt.*;

public class RedCrossPanel extends JPanel {
    public RedCrossPanel() {
        setPreferredSize(new Dimension(450, 450));
    }

    @Override
    public void paintComponent(Graphics g) {
        g.setColor(Color.RED);
        g.fillOval(0, 0, 450, 450);

        g.setColor(Color.WHITE);
        g.fillRect((450 - 110) / 2, (450 - 300) / 2, 110, 300); // thanh dọc (170, 75, 110, 300)
        g.fillRect((450 - 300) / 2, (450 - 110) / 2, 300, 110); // thanh ngang (75, 170, 300, 110)
    }

    public static void main(String[] args) {
        JFrame f = new JFrame("Red Cross");
        f.add(new RedCrossPanel(), BorderLayout.CENTER);
        f.pack();
        f.setLocationRelativeTo(null);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        f.setVisible(true);
    }
}`,
    solutionNotes: [
      'Thứ tự vẽ rất quan trọng: phải vẽ hình tròn đỏ TRƯỚC, rồi mới vẽ dấu cộng trắng ĐÈ LÊN TRÊN!',
      '`f.pack()` tự co cửa sổ theo `preferredSize` của `RedCrossPanel`.'
    ],
    rubric: [
      { id: 'r1', label: 'Khai báo extends JPanel và đặt setPreferredSize(new Dimension(450, 450)) trong constructor', points: 0.2 },
      { id: 'r2', label: 'Override đúng public void paintComponent(Graphics g) và vẽ hình tròn đỏ fillOval(0, 0, 450, 450)', points: 0.25 },
      { id: 'r3', label: 'Đổi sang Color.WHITE và tính đúng tọa độ 2 thanh fillRect (170,75,110,300) & (75,170,300,110)', points: 0.3 },
      { id: 'r4', label: 'Thiết lập đủ JFrame: add, pack(), setLocationRelativeTo(null), EXIT_ON_CLOSE, setVisible(true)', points: 0.25 }
    ]
  },
  {
    id: 'e12-2',
    chapter: 12,
    type: 'theory',
    source: 'Lecture 12 – Slide 5–21 & Tutorial 12 Activity 4–5',
    title: 'Giải thích Overriding paintComponent, Cắt ảnh Sprite & Cơ chế Hoạt hình Swing',
    maxPoints: 1.0,
    prompt:
      'Trả lời ngắn gọn 3 ý trọng tâm của Lecture 12 & Tutorial 12:\n1) Thế nào là ghi đè phương thức (Method Overriding) khi viết `class MyPanel extends JPanel`? Tại sao ta không tự gọi `paintComponent(g)` trong `main`?\n2) Cho tệp ảnh `sprites.png` kích thước `396 x 244` gồm 3 khung hoạt hình xếp ngang bằng nhau. Viết các câu lệnh nạp ảnh bằng `ImageIO.read()` và cắt lấy khung hình thứ `k` (`k = 0, 1, 2`) bằng `getSubimage()`.\n3) Nêu vai trò của 3 lệnh: `g.clearRect(0, 0, getWidth(), getHeight())`, `repaint()` và `Thread.sleep(millis)` trong lập trình hoạt hình 2D.',
    hint: 'Mỗi khung có chiều rộng `396 / 3 = 132`, cao `244`, tọa độ `x = k * 132`, `y = 0`.',
    solutionCode: `// Ý 2: Đọc và cắt khung hình thứ k (0, 1, 2) từ sprites.png (396 x 244)
BufferedImage sheet = ImageIO.read(new File("sprites.png"));
int frameW = 132; // 396 / 3
int frameH = 244;
BufferedImage frame = sheet.getSubimage(k * frameW, 0, frameW, frameH);
// Trong paintComponent: g.drawImage(frame, x, y, null);`,
    solutionNotes: [
      '1) Overriding là khai báo lại trong lớp con (subclass) một phương thức có CÙNG chữ ký với phương thức ở lớp cha (superclass). Ta không tự gọi `paintComponent` vì hệ thống Swing tự động gọi nó khi hiển thị hoặc vẽ lại và tự cung cấp đối tượng `Graphics g`.',
      '2) Nạp ảnh bằng `ImageIO.read(new File("sprites.png"))` và cắt khung `k` bằng `sheet.getSubimage(k * 132, 0, 132, 244)`.',
      '3) `clearRect(...)` xóa sạch hình khung trước để tránh chồng đè; `repaint()` yêu cầu Swing vẽ lại panel với trạng thái mới; `Thread.sleep(millis)` tạo độ trễ kiểm soát tốc độ khung hình (FPS, vd ~333ms cho 3 FPS).'
    ],
    rubric: [
      { id: 'r1', label: 'Giải thích đúng Method Overriding (subclass/superclass, cùng chữ ký) và lý do không tự gọi paintComponent', points: 0.3 },
      { id: 'r2', label: 'Viết đúng ImageIO.read(new File(...)) trả về BufferedImage', points: 0.2 },
      { id: 'r3', label: 'Tính đúng kích thước khung 132x244 và gọi getSubimage(k * 132, 0, 132, 244)', points: 0.25 },
      { id: 'r4', label: 'Nêu đúng vai trò cả 3 lệnh clearRect, repaint() và Thread.sleep(millis)', points: 0.25 }
    ]
  }
];
