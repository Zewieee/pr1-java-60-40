import { EssayQuestion } from '../types';

export const ESSAYS: EssayQuestion[] = [
  // ==================== CHAPTER 1 ====================
  {
    id: 'e1-1',
    chapter: 1,
    type: 'code',
    source: 'Lecture 1 & Tutorial 1 – Activity 4',
    title: 'CoinConverter — Unit Conversion with / and %',
    maxPoints: 1.0,
    prompt:
      'Given the exchange rates: 1 quan = 100 dong, 1 dong = 10 hao, 1 hao = 10 xu.\nWrite a Java program named `CoinConverter` that declares `int totalXu = 483274;`, uses integer division (`/`) and modulo (`%`) to convert it, and prints:\n`483274 xu converts into:`\n`48 quan, 32 dong, 7 hao, 4 xu`',
    starterCode: `public class CoinConverter {
    public static void main(String[] args) {
        int totalXu = 483274;
        // Write your solution here
        
    }
}`,
    hint: 'Mẹo nhớ: 1 quan = 10000 xu, 1 dong = 100 xu, 1 hao = 10 xu. Chia lấy phần nguyên `/`, giữ phần dư `%` rồi chia tiếp cho đơn vị nhỏ hơn.',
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
      '483274 / 10000 = 48 quan (dư 3274); 3274 / 100 = 32 dong (dư 74); 74 / 10 = 7 hao (dư 4 xu).',
      'Mẹo: y hệt bài đổi 34932 giây sang `h, m, s` (`3600`, `60`).'
    ],
    rubric: [
      { id: 'r1', label: 'Đúng cấu trúc public class CoinConverter và main(String[] args)', points: 0.2 },
      { id: 'r2', label: 'Tính đúng quan (/ 10000) và dong ((% 10000) / 100)', points: 0.3 },
      { id: 'r3', label: 'Tính đúng hao (/ 10) và xu (% 10)', points: 0.3 },
      { id: 'r4', label: 'In đủ 2 dòng theo đúng định dạng yêu cầu', points: 0.2 }
    ]
  },
  {
    id: 'e1-2',
    chapter: 1,
    type: 'debug',
    source: 'Lecture 1 – Slide 21, 39, 61 & Tutorial 1',
    title: 'Spot and Fix 4 Syntax / Logic Errors',
    maxPoints: 1.0,
    prompt:
      'The following program is supposed to compute BMI and the area of a triangle (`base = 3, h = 5`, expected area `7.5`), but contains 4 errors (syntax and logic). Identify each error and write the corrected code:\n```java\npublic class Test1 {\n    public static void main(String[] args) {\n        double my-weight = 51.0;\n        double height = 1.63;\n        double bmi = my-weight / height * height;\n        int base = 3, h = 5;\n        double area = base * h / 2;\n        System.out.println("Area = " + area)\n    }\n}\n```',
    hint: 'Soát 4 thứ: (1) dấu `-` trong tên biến; (2) thiếu ngoặc `(height * height)`; (3) chia nguyên `15 / 2` ra `7.0`; (4) thiếu dấu `;` cuối dòng.',
    solutionCode: `public class Test1 {
    public static void main(String[] args) {
        double myWeight = 51.0;                       // Fix 1: valid identifier (no hyphen)
        double height = 1.63;
        double bmi = myWeight / (height * height);    // Fix 2: parentheses around denominator
        int base = 3, h = 5;
        double area = base * h / 2.0;                 // Fix 3: floating-point division (7.5)
        System.out.println("Area = " + area);         // Fix 4: missing semicolon
    }
}`,
    solutionNotes: [
      'Lỗi 1 (Syntax): `my-weight` vi phạm quy tắc identifier (cấm `-`).',
      'Lỗi 2 (Logic): thiếu ngoặc ở mẫu số `(height * height)`.',
      'Lỗi 3 (Logic): `base * h / 2` là chia nguyên (ra `7.0` thay vì `7.5`), phải dùng `/ 2.0`.',
      'Lỗi 4 (Syntax): thiếu dấu `;` cuối câu lệnh `println`.'
    ],
    rubric: [
      { id: 'r1', label: 'Sửa tên biến không hợp lệ my-weight -> myWeight', points: 0.25 },
      { id: 'r2', label: 'Thêm ngoặc tròn (height * height) trong công thức BMI', points: 0.25 },
      { id: 'r3', label: 'Sửa chia nguyên `/ 2` thành `/ 2.0` hoặc `(double)`', points: 0.25 },
      { id: 'r4', label: 'Bổ sung dấu `;` bị thiếu cuối lệnh println', points: 0.25 }
    ]
  },

  // ==================== CHAPTER 2 ====================
  {
    id: 'e2-1',
    chapter: 2,
    type: 'code',
    source: 'Tutorial 2 – Activity 5',
    title: 'Quadratic Equation Solver (ax^2 + bx + c = 0)',
    maxPoints: 1.0,
    prompt:
      'Write a Java program that reads 3 real numbers `a`, `b`, `c` from the keyboard using `Scanner` and solves `ax^2 + bx + c = 0`:\n- If a=0, b=0, c=0: print infinitely many solutions ("Nothing to be solved")\n- If a=0, b=0, c!=0: print no root\n- If a=0, b!=0: print one root x = -c / b\n- Otherwise compute `delta = b*b - 4*a*c`: if `< 0` print no real root; else print the root(s) using `Math.sqrt()`.',
    starterCode: `import java.util.Scanner;

public class QuadraticSolver {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read a, b, c and solve
        
    }
}`,
    hint: 'Chia 2 nhánh lớn: `if (a == 0)` (xử lý 3 trường hợp con) và `else` (tính `delta`, nhớ ngoặc `(2 * a)` ở mẫu số!).',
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
                if (c == 0) System.out.println("Nothing to be solved (infinitely many roots).");
                else System.out.println("The equation has no root.");
            } else {
                System.out.println("One root: x = " + (-c / b));
            }
        } else {
            double delta = b * b - 4 * a * c;
            if (delta < 0) {
                System.out.println("The equation has no real root.");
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
      'Bẫy hay mất điểm: quên ngoặc ở mẫu số `(2 * a)`!',
      'Dùng `sc.nextDouble()` cho 3 số thực.'
    ],
    rubric: [
      { id: 'r1', label: 'Import java.util.Scanner và đọc đúng 3 double a, b, c', points: 0.2 },
      { id: 'r2', label: 'Xử lý đủ 3 nhánh khi a == 0 (vô số nghiệm, vô nghiệm, bậc 1)', points: 0.3 },
      { id: 'r3', label: 'Tính đúng delta = b*b - 4*a*c và kiểm tra delta < 0', points: 0.25 },
      { id: 'r4', label: 'Tính nghiệm bằng Math.sqrt(delta) và có ngoặc (2 * a)', points: 0.25 }
    ]
  },
  {
    id: 'e2-2',
    chapter: 2,
    type: 'code',
    source: 'Tutorial 2 – Activity 4 & Lecture 2 Slide 42',
    title: 'Leap Year Checker & String == vs. .equals() Explanation',
    maxPoints: 1.0,
    prompt:
      '1) Write a static method `public static boolean isLeapYear(int y)` that returns `true` if `y` is a leap year (must pass test cases: 1600 -> true, 1700 -> false, 2012 -> true, 2010 -> false).\n2) Briefly explain why `String s = sc.nextLine(); if (s == "yes")` fails at runtime and show the correct fix.',
    starterCode: `public static boolean isLeapYear(int y) {
    // Write leap year logic
    
}`,
    hint: 'Mẹo 1 dòng: `return (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0);`. Với String: `==` so địa chỉ, phải dùng `.equals()`.',
    solutionCode: `public static boolean isLeapYear(int y) {
    return (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0);
}
// Fix for String comparison:
// if (s.equals("yes")) { ... }`,
    solutionNotes: [
      '1600 chia hết 400 (true); 1700 chia hết 100 không chia hết 400 (false); 2012 chia hết 4 không chia hết 100 (true).',
      'Phần 2: `==` chỉ so sánh địa chỉ tham chiếu (reference), còn `sc.nextLine()` tạo String object mới khác địa chỉ với `"yes"`. Sửa thành `s.equals("yes")`.'
    ],
    rubric: [
      { id: 'r1', label: 'Kiểm tra đúng chia hết 4 và không chia hết 100 (2012 -> true)', points: 0.25 },
      { id: 'r2', label: 'Kiểm tra đúng năm thế kỷ 100 / 400 (1700 -> false, 1600 -> true)', points: 0.35 },
      { id: 'r3', label: 'Giải thích rõ == so sánh địa chỉ tham chiếu (reference)', points: 0.2 },
      { id: 'r4', label: 'Sửa đúng sang s.equals("yes") hoặc equalsIgnoreCase', points: 0.2 }
    ]
  },

  // ==================== CHAPTER 3 ====================
  {
    id: 'e3-1',
    chapter: 3,
    type: 'trace',
    source: 'Lecture 3 – Slide 35',
    title: 'For-Loop Trace Table & Exact Output Prediction',
    maxPoints: 1.0,
    prompt:
      'Construct a complete Trace Table (columns: `Step`, `t`, `t < 16`, `x`) for the Java code below and state the exact two lines printed to the console:\n```java\nint t;\nint x = 3;\nfor (t = 0; t < 16; t = t + 3) {\n    x = x * 3;\n}\nSystem.out.println(x);\nSystem.out.println(t);\n```',
    hint: 'Mẹo: chạy `t = 0, 3, 6, 9, 12, 15` (6 lần nhân 3 → `3^7 = 2187`) và ĐỪNG QUÊN dòng cuối `t` tăng lên `18` làm `18 < 16` sai!',
    solutionTable: {
      caption: 'Complete Trace Table (Lecture 3 Slide 35)',
      headers: ['Step', 't', 't < 16', 'x (after loop body)'],
      rows: [
        ['Init / Iter 1', '0', 'true', '3 -> 9'],
        ['Iter 2', '3', 'true', '9 -> 27'],
        ['Iter 3', '6', 'true', '27 -> 81'],
        ['Iter 4', '9', 'true', '81 -> 243'],
        ['Iter 5', '12', 'true', '243 -> 729'],
        ['Iter 6', '15', 'true', '729 -> 2187'],
        ['Exit check', '18', 'false (STOP)', '2187']
      ]
    },
    solutionNotes: [
      'Line 1 output: `2187`',
      'Line 2 output: `18` (KHÔNG phải 15!).'
    ],
    rubric: [
      { id: 'r1', label: 'Liệt kê đủ 6 giá trị t thỏa điều kiện: 0, 3, 6, 9, 12, 15', points: 0.25 },
      { id: 'r2', label: 'Tính đúng chuỗi x: 9, 27, 81, 243, 729, 2187', points: 0.3 },
      { id: 'r3', label: 'Thể hiện rõ bước dừng khi t = 18 (18 < 16 là false)', points: 0.25 },
      { id: 'r4', label: 'Kết luận chính xác 2 dòng output: 2187 và 18', points: 0.2 }
    ]
  },
  {
    id: 'e3-2',
    chapter: 3,
    type: 'code',
    source: 'Tutorial 3 – Activity 3 & 4',
    title: 'Factorial Calculator & Prime Number Checker',
    maxPoints: 1.0,
    prompt:
      'Write two static methods using `for` loops:\n1) `public static long factorial(int n)` returning `n!` (note: `0! = 1`).\n2) `public static boolean isPrime(int c)` returning `true` if `c` is prime (`c > 1` and `c % n != 0` for all `1 < n < c`).',
    starterCode: `public class LoopMath {
    public static long factorial(int n) {
        // ...
    }

    public static boolean isPrime(int c) {
        // ...
    }
}`,
    hint: 'Khởi tạo `long res = 1;` cho factorial. Với `isPrime`: `if (c <= 1) return false;`, lặp `i` từ `2` tới `< c` (hoặc `i * i <= c`).',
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
        for (int i = 2; i < c; i++) {
            if (c % i == 0) return false;
        }
        return true;
    }
}`,
    solutionNotes: [
      'Dùng `long` cho `factorial` tránh tràn `int` khi `n >= 13`.',
      'Nhớ chặn `c <= 1` vì 0 và 1 KHÔNG phải số nguyên tố.'
    ],
    rubric: [
      { id: 'r1', label: 'factorial: khởi tạo result = 1 (đúng cả 0! = 1) và dùng long', points: 0.2 },
      { id: 'r2', label: 'factorial: vòng for nhân dồn đúng 1..n (hoặc 2..n)', points: 0.25 },
      { id: 'r3', label: 'isPrime: chặn biên c <= 1 trả false', points: 0.2 },
      { id: 'r4', label: 'isPrime: duyệt ước từ 2..c-1, gặp c % i == 0 trả false ngay, hết vòng trả true', points: 0.35 }
    ]
  },

  // ==================== CHAPTER 4 ====================
  {
    id: 'e4-1',
    chapter: 4,
    type: 'code',
    source: 'Tutorial 4 – Activity 4 & 7',
    title: 'In-Place Array Reverse & Simultaneous Min/Max',
    maxPoints: 1.0,
    prompt:
      'Write two static methods:\n1) `public static void reverseInPlace(String[] arr)`: reverse the order of elements in `arr` WITHOUT creating a second array.\n2) `public static void printMinMax(int[] a)`: compute BOTH the minimum and maximum of `a` using a SINGLE loop.',
    starterCode: `public class ArrayTasks {
    public static void reverseInPlace(String[] arr) {
        // Do NOT create another array!
    }

    public static void printMinMax(int[] a) {
        // Single loop only
    }
}`,
    hint: 'Đảo mảng chạy tới `i < arr.length / 2` rồi swap `arr[i]` với `arr[arr.length - 1 - i]`. Min/Max khởi tạo bằng `a[0]` (cấm gán 0!).',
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
        int min = a[0], max = a[0];
        for (int i = 1; i < a.length; i++) {
            if (a[i] < min) min = a[i];
            if (a[i] > max) max = a[i];
        }
        System.out.println("Min = " + min + ", Max = " + max);
    }
}`,
    solutionNotes: [
      'Nhớ `i < arr.length / 2` (chạy hết `arr.length` sẽ đảo 2 lần về y cũ!).',
      'Luôn khởi tạo `min = a[0]; max = a[0];`.'
    ],
    rubric: [
      { id: 'r1', label: 'reverseInPlace: dừng đúng ở i < arr.length / 2', points: 0.25 },
      { id: 'r2', label: 'reverseInPlace: hoán đổi đúng arr[i] và arr[arr.length - 1 - i] không tạo mảng mới', points: 0.25 },
      { id: 'r3', label: 'printMinMax: khởi tạo min = a[0] và max = a[0]', points: 0.25 },
      { id: 'r4', label: 'printMinMax: cập nhật đồng thời min và max trong 1 vòng lặp duy nhất', points: 0.25 }
    ]
  },
  {
    id: 'e4-2',
    chapter: 4,
    type: 'code',
    source: 'Tutorial 4 – Activity 2',
    title: 'Find All 3-Digit Armstrong Numbers (100..999)',
    maxPoints: 1.0,
    prompt:
      'A 3-digit Armstrong number equals the sum of the cubes of its digits (e.g., `371 = 3^3 + 7^3 + 1^3`). Write a Java program to find and print all Armstrong numbers between `100` and `999` inclusive.',
    starterCode: `public class ArmstrongNumbers {
    public static void main(String[] args) {
        // Loop 100..999
    }
}`,
    hint: 'Tách 3 chữ số: `a = n / 100`, `b = (n / 10) % 10`, `c = n % 10`. Kết quả có 4 số: 153, 370, 371, 407.',
    solutionCode: `public class ArmstrongNumbers {
    public static void main(String[] args) {
        for (int n = 100; n <= 999; n++) {
            int a = n / 100;
            int b = (n / 10) % 10;
            int c = n % 10;
            if (a * a * a + b * b * b + c * c * c == n) {
                System.out.println(n);
            }
        }
    }
}
// Output: 153, 370, 371, 407`,
    solutionNotes: ['4 số Armstrong 3 chữ số: 153, 370, 371, 407.'],
    rubric: [
      { id: 'r1', label: 'Vòng for duyệt đủ 100..999 (<= 999)', points: 0.2 },
      { id: 'r2', label: 'Tách đúng 3 chữ số bằng / 100, (n / 10) % 10, % 10', points: 0.35 },
      { id: 'r3', label: 'Tính tổng lập phương và so sánh == n', points: 0.25 },
      { id: 'r4', label: 'Biết kết quả đúng là 153, 370, 371, 407', points: 0.2 }
    ]
  },

  // ==================== CHAPTER 5 ====================
  {
    id: 'e5-1',
    chapter: 5,
    type: 'code',
    source: 'Tutorial 5 – Activity 1 & 2',
    title: 'Custom toBinary(int n) & shiftArrayLeft(int[] arr)',
    maxPoints: 1.0,
    prompt:
      '1) Write `public static String toBinary(int n)` to convert a non-negative integer into its binary string WITHOUT using `Integer.toBinaryString()`. Handle `n == 0`.\n2) Write `public static void shiftArrayLeft(int[] arr)` to rotate elements left by 1 position (first element moves to the end).',
    starterCode: `public class Chapter5Methods {
    public static String toBinary(int n) {
        // Do NOT use Integer.toBinaryString()
    }

    public static void shiftArrayLeft(int[] arr) {
        // Rotate left by 1
    }
}`,
    hint: '`toBinary`: chia 2 lấy dư lặp tới `n > 0`, append vào `StringBuilder` rồi `.reverse()`. `shiftArrayLeft`: lưu `first = arr[0]`, dịch trái `0..length-2`, đặt cuối.',
    solutionCode: `public class Chapter5Methods {
    public static String toBinary(int n) {
        if (n == 0) return "0";
        StringBuilder sb = new StringBuilder();
        while (n > 0) {
            sb.append(n % 2);
            n /= 2;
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
      'Test: `toBinary(75)` -> `"1001011"`, `toBinary(0)` -> `"0"`.',
      'Vòng lặp `shiftArrayLeft` dừng ở `arr.length - 1` để tránh `ArrayIndexOutOfBoundsException`.'
    ],
    rubric: [
      { id: 'r1', label: 'toBinary: xử lý biên n == 0 trả về "0"', points: 0.15 },
      { id: 'r2', label: 'toBinary: chia 2 lấy dư và đảo đúng thứ tự', points: 0.35 },
      { id: 'r3', label: 'shiftArrayLeft: lưu tạm arr[0] trước vòng lặp', points: 0.2 },
      { id: 'r4', label: 'shiftArrayLeft: dịch arr[i] = arr[i+1] với i < arr.length - 1 và đặt cuối', points: 0.3 }
    ]
  },
  {
    id: 'e5-2',
    chapter: 5,
    type: 'code',
    source: 'Tutorial 5 – Activity 5 & 6',
    title: 'Palindrome Number & Side-by-Side Filled/Hollow Square',
    maxPoints: 1.0,
    prompt:
      '1) Write `public static boolean isPalindrome(int n)` to check whether an integer reads the same backward (e.g., 121 -> true, 321 -> false).\n2) Write `public static void printSquares(int n)` to print a filled `n x n` asterisk square next to a hollow `n x n` square separated by 1 space.',
    starterCode: `public class ShapesAndPalindrome {
    public static boolean isPalindrome(int n) {
        // ...
    }

    public static void printSquares(int n) {
        // ...
    }
}`,
    hint: 'Đảo số: `rev = rev * 10 + n % 10; n /= 10;`. Hình vuông rỗng: in `*` khi `row == 0 || row == n-1 || col == 0 || col == n-1`, ngược lại in dấu cách.',
    solutionCode: `public class ShapesAndPalindrome {
    public static boolean isPalindrome(int n) {
        if (n < 0) return false;
        int original = n, reversed = 0;
        while (n > 0) {
            reversed = reversed * 10 + (n % 10);
            n /= 10;
        }
        return original == reversed;
    }

    public static void printSquares(int n) {
        for (int row = 0; row < n; row++) {
            for (int col = 0; col < n; col++) System.out.print("*");
            System.out.print(" ");
            for (int col = 0; col < n; col++) {
                if (row == 0 || row == n - 1 || col == 0 || col == n - 1) System.out.print("*");
                else System.out.print(" ");
            }
            System.out.println();
        }
    }
}`,
    solutionNotes: ['Nhớ lưu `original = n` trước khi chia `n /= 10` trong `isPalindrome`.'],
    rubric: [
      { id: 'r1', label: 'isPalindrome: lưu giá trị gốc original trước khi chia n', points: 0.2 },
      { id: 'r2', label: 'isPalindrome: đảo đúng chữ số/chuỗi và so sánh trả boolean', points: 0.3 },
      { id: 'r3', label: 'printSquares: in hình vuông đặc + 1 khoảng trắng', points: 0.2 },
      { id: 'r4', label: 'printSquares: điều kiện 4 cạnh biên của hình vuông rỗng chuẩn xác', points: 0.3 }
    ]
  },

  // ==================== CHAPTER 6 ====================
  {
    id: 'e6-1',
    chapter: 6,
    type: 'code',
    source: 'Tutorial 6 – Activity 1',
    title: 'Extend BankAccount Class (annualInterest, toString, transfer)',
    maxPoints: 1.0,
    prompt:
      'Extend `BankAccount` (`double balance; int transactions; deposit(); withdraw();`) with:\n1) Fields `String holderName` and `double interestRate`, initialized via constructor (`transactions = 1`).\n2) `annualInterest()` adding yearly interest to `balance`.\n3) `toString()` formatted as `"Benson, $117.25"` or `"Mathew, -$17.50"` (minus sign before `$` if negative).\n4) `transfer(BankAccount other, double amount)` with a `$0.5` fee; if balance is insufficient for `amount + 0.5`, print an error message and abort.',
    starterCode: `public class BankAccount {
    String holderName;
    double balance;
    double interestRate;
    int transactions;

    // Constructor & methods
}`,
    hint: 'Trong `toString()`: kiểm tra `balance < 0` để chèn `-$` và dùng `String.format("%.2f", -balance)`. Trong `transfer()`: kiểm tra `balance < amount + 0.5` trước.',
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
    solutionNotes: ['Dùng `this.` phân biệt thuộc tính với tham số. Tài khoản nguồn trừ `amount + 0.5`, tài khoản nhận cộng `amount`.'],
    rubric: [
      { id: 'r1', label: 'Đủ thuộc tính và Constructor gán holderName, balance, interestRate, transactions = 1', points: 0.25 },
      { id: 'r2', label: 'Đúng phương thức annualInterest()', points: 0.15 },
      { id: 'r3', label: 'Đúng toString() cả số dương ($117.25) lẫn âm (-$17.50) 2 số lẻ', points: 0.3 },
      { id: 'r4', label: 'Đúng transfer(): kiểm tra đủ tiền cả phí $0.5, báo lỗi nếu thiếu, trừ nguồn và cộng đích', points: 0.3 }
    ]
  },
  {
    id: 'e6-2',
    chapter: 6,
    type: 'code',
    source: 'Tutorial 6 – Activity 4 & Lecture 6 Slide 24–33',
    title: 'Dynamic Integer List Class & Reference Comparison Explanation',
    maxPoints: 1.0,
    prompt:
      '1) Implement class `List` backed by `int[] els` (initially empty length 0) and `int size` (initially 0) with methods `add(int val)`, `remove(int index)`, and `get(int index)`.\n2) Briefly explain why `tim1 == tim2` evaluates to `false` when both are created with `new Baby("Timmy", true)`.',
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
    hint: '`add`: tạo mảng mới `size + 1`, copy cũ sang, gán cuối, thay `els`. `remove(index)`: tạo mảng mới `size - 1`, copy bỏ qua `i == index`.',
    solutionCode: `public class List {
    int[] els;
    int size;

    public List() {
        this.els = new int[0];
        this.size = 0;
    }

    public void add(int val) {
        int[] newArr = new int[size + 1];
        for (int i = 0; i < size; i++) newArr[i] = els[i];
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
    solutionNotes: ['Phần 2: `tim1` và `tim2` là biến tham chiếu trỏ tới 2 vùng nhớ khác nhau do 2 lần gọi `new` → `==` so địa chỉ nên trả `false`.'],
    rubric: [
      { id: 'r1', label: 'Constructor khởi tạo els = new int[0], size = 0; get(index) đúng', points: 0.2 },
      { id: 'r2', label: 'add(val): tạo mảng size+1, copy cũ, gán cuối, cập nhật els và size++', points: 0.3 },
      { id: 'r3', label: 'remove(index): tạo mảng size-1, copy bỏ qua index, cập nhật els và size--', points: 0.3 },
      { id: 'r4', label: 'Giải thích đúng Reference và == so sánh địa chỉ', points: 0.2 }
    ]
  },

  // ==================== CHAPTER 7 ====================
  {
    id: 'e7-1',
    chapter: 7,
    type: 'code',
    source: 'Tutorial 7 – Activity 2 & 4',
    title: 'Exception-Safe Input Validation & Recursive Decimal-to-Binary',
    maxPoints: 1.0,
    prompt:
      '1) Write `public static int readValidNumber(Scanner sc)` that repeatedly prompts the user until they enter a valid integer in `[1000, 999999]`, handling invalid non-integer inputs using `try...catch` without crashing or infinite looping.\n2) Write a RECURSIVE method `public static String decToBin(int n)` converting a positive integer to its binary string.',
    starterCode: `public static int readValidNumber(Scanner sc) {
    // Use try-catch inside loop + range [1000..999999]
}

public static String decToBin(int n) {
    // Recursive implementation
}`,
    hint: 'Trong `catch`: BẮT BUỘC `sc.nextLine();` để xả buffer. Đệ quy: `if (n < 2) return "" + n; return decToBin(n / 2) + (n % 2);`.',
    solutionCode: `public static int readValidNumber(Scanner sc) {
    int n = 0;
    boolean valid = false;
    while (!valid) {
        try {
            System.out.print("Enter integer [1000..999999]: ");
            n = sc.nextInt();
            if (n >= 1000 && n <= 999999) valid = true;
            else System.out.println("Out of range!");
        } catch (Exception e) {
            System.out.println("Invalid integer!");
            sc.nextLine(); // clear bad token from buffer!
        }
    }
    return n;
}

public static String decToBin(int n) {
    if (n < 2) return String.valueOf(n);
    return decToBin(n / 2) + (n % 2);
}`,
    solutionNotes: ['Test `decToBin(5)` = `decToBin(2) + "1"` = `decToBin(1) + "0" + "1"` = `"101"`.'],
    rubric: [
      { id: 'r1', label: 'Vòng lặp bọc try...catch bắt InputMismatchException/Exception', points: 0.25 },
      { id: 'r2', label: 'Có sc.nextLine() trong catch chống lặp vô hạn và kiểm tra [1000..999999]', points: 0.25 },
      { id: 'r3', label: 'decToBin: đúng base case n < 2', points: 0.25 },
      { id: 'r4', label: 'decToBin: đúng lời gọi đệ quy decToBin(n / 2) + (n % 2)', points: 0.25 }
    ]
  },
  {
    id: 'e7-2',
    chapter: 7,
    type: 'theory',
    source: 'Lecture 7 – Slide 20–42',
    title: 'Method Overloading, Variable Scopes & StringBuilder',
    maxPoints: 1.0,
    prompt:
      'Answer the following 3 short questions concisely:\n1) Define Method Overloading. Why do `public int calc(int a)` and `public double calc(int x)` fail to compile in the same class?\n2) Name the 3 levels of variable scope in Java and explain why `for (int i = 0; i < 5; i++) {} System.out.println(i);` fails to compile.\n3) Why is `StringBuilder` preferred over `String` concatenation in loops? List 3 `StringBuilder` methods.',
    hint: 'Nhấn mạnh: signature = tên + kiểu tham số (không tính return type); 3 scope (Class, Method, Block); `append`, `insert`, `reverse`, `delete`, `toString`.',
    solutionNotes: [
      '1) Method overloading = nhiều method cùng tên nhưng KHÁC danh sách tham số. Kiểu trả về không thuộc method signature → trùng `calc(int)` nên lỗi biên dịch.',
      '2) 3 cấp scope: Class (global), Method (local), Block (`{ }`). Biến `i` khai báo trong `for` có block scope nên ra ngoài vòng lặp bị lỗi `cannot find symbol`.',
      '3) `String` tạo nhiều object mới mỗi lần nối `+`, tốn CPU/RAM; `StringBuilder` thay đổi trực tiếp trên bộ đệm nội bộ. Hàm tiêu biểu: `append()`, `insert()`, `reverse()`, `delete()`, `deleteCharAt()`, `toString()`.'
    ],
    rubric: [
      { id: 'r1', label: 'Định nghĩa đúng Overloading và nêu kiểu trả về không thuộc signature', points: 0.35 },
      { id: 'r2', label: 'Kể đủ 3 scope (Class, Method, Block) và giải thích lỗi biến i', points: 0.35 },
      { id: 'r3', label: 'Giải thích lý do hiệu năng của StringBuilder', points: 0.15 },
      { id: 'r4', label: 'Nêu đúng >= 3 phương thức của StringBuilder', points: 0.15 }
    ]
  },

  // ==================== CHAPTER 8 ====================
  {
    id: 'e8-1',
    chapter: 8,
    type: 'code',
    source: 'Tutorial 8 – Activity 4',
    title: 'ClassManager Using Map<String, List<String>>',
    maxPoints: 1.0,
    prompt:
      'Given `Map<String, List<String>> classes = new HashMap<>();`, implement two static methods:\n1) `addStudent(classes, className, studentName)`: add `studentName` to the class list (create a new `ArrayList<>()` if `className` is not yet in the map).\n2) `displayClass(classes, className)`: print all students in that class using an enhanced for loop, or print `"Class not found"` if absent.',
    starterCode: `import java.util.*;

public class ClassManager {
    public static void addStudent(Map<String, List<String>> classes, String className, String studentName) {
        // ...
    }

    public static void displayClass(Map<String, List<String>> classes, String className) {
        // ...
    }
}`,
    hint: 'Luôn kiểm tra `if (!classes.containsKey(className)) classes.put(className, new ArrayList<>());` trước khi gọi `.get(className).add(...)`!',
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
        for (String st : classes.get(className)) {
            System.out.println("- " + st);
        }
    }
}`,
    solutionNotes: ['Bẫy hay gặp: quên khởi tạo `ArrayList` cho lớp mới gây `NullPointerException`.'],
    rubric: [
      { id: 'r1', label: 'addStudent: kiểm tra !containsKey thì put ArrayList mới', points: 0.35 },
      { id: 'r2', label: 'addStudent: thêm sinh viên vào list của lớp', points: 0.2 },
      { id: 'r3', label: 'displayClass: kiểm tra lớp không tồn tại và in "Class not found"', points: 0.2 },
      { id: 'r4', label: 'displayClass: duyệt in danh sách bằng enhanced for loop', points: 0.25 }
    ]
  },
  {
    id: 'e8-2',
    chapter: 8,
    type: 'code',
    source: 'Lecture 8 – Slide 35 & Tutorial 8 Activity 2',
    title: 'Word Frequency Counter (HashMap) & Sorted Vocabulary (TreeSet)',
    maxPoints: 1.0,
    prompt:
      'Given `String text = "Java is fun and java is powerful";`, write a method `analyze(String text)` that:\n1) Counts the case-insensitive frequency of each word using `HashMap<String, Integer>`.\n2) Produces a sorted set of unique words (A–Z) using `TreeSet<String>`.',
    starterCode: `import java.util.*;

public class WordStats {
    public static void analyze(String text) {
        // Split words, ignore case, count with HashMap, sort unique with TreeSet
    }
}`,
    hint: '`text.toLowerCase().trim().split("\\\\s+")`. Đếm bằng `containsKey`, sắp duy nhất bằng `new TreeSet<>(freq.keySet())`.',
    solutionCode: `import java.util.*;

public class WordStats {
    public static void analyze(String text) {
        String[] words = text.toLowerCase().trim().split("\\\\s+");
        HashMap<String, Integer> wordFreqs = new HashMap<>();
        for (String w : words) {
            if (wordFreqs.containsKey(w)) wordFreqs.put(w, wordFreqs.get(w) + 1);
            else wordFreqs.put(w, 1);
        }
        TreeSet<String> vocab = new TreeSet<>(wordFreqs.keySet());
        System.out.println("Frequencies: " + wordFreqs);
        System.out.println("Sorted vocabulary: " + vocab);
    }
}`,
    solutionNotes: ['`HashMap` dùng Wrapper `Integer`; `TreeSet` tự loại trùng và sắp xếp A–Z.'],
    rubric: [
      { id: 'r1', label: 'Đổi toLowerCase() và tách từ bằng split()', points: 0.25 },
      { id: 'r2', label: 'Khai báo đúng HashMap<String, Integer>', points: 0.2 },
      { id: 'r3', label: 'Cập nhật tần suất đúng (containsKey -> get+1, else -> 1)', points: 0.3 },
      { id: 'r4', label: 'Dùng TreeSet<String> cho tập từ duy nhất đã sắp xếp', points: 0.25 }
    ]
  },

  // ==================== CHAPTER 9 ====================
  {
    id: 'e9-1',
    chapter: 9,
    type: 'trace',
    source: 'Lecture 9 – Slide 29–39',
    title: 'Trace Selection Sort & Recursive Binary Search',
    maxPoints: 1.0,
    prompt:
      '1) Show the array state after EACH outer pass of ascending **Selection Sort** on `{53, 65, 57, 19, 91, 89}` (state `i`, `min_pos`, and swapped indices).\n2) Trace **Binary Search** (0-based indices `0..11`) searching for `target = 42` in `{5, 19, 31, 42, 47, 50, 53, 57, 64, 65, 89, 91}`, listing `low`, `high`, `mid`, and `a[mid]` at each step.',
    hint: 'Selection Sort có `5` lượt (`i = 0..4`). Binary Search: `mid = (low + high) / 2` chia nguyên → tìm thấy ở bước 3 (`mid = 3`).',
    solutionTable: {
      caption: 'Selection Sort Passes & Binary Search Trace (0-based)',
      headers: ['Pass / Step', 'Indices (i / min_pos or low, high, mid)', 'Action / Comparison', 'Result / Array'],
      rows: [
        ['SelSort i=0', 'min_pos = 3 (19)', 'Swap a[0] & a[3]', '{19, 65, 57, 53, 91, 89}'],
        ['SelSort i=1', 'min_pos = 3 (53)', 'Swap a[1] & a[3]', '{19, 53, 57, 65, 91, 89}'],
        ['SelSort i=2', 'min_pos = 2 (57)', 'No change', '{19, 53, 57, 65, 91, 89}'],
        ['SelSort i=3', 'min_pos = 3 (65)', 'No change', '{19, 53, 57, 65, 91, 89}'],
        ['SelSort i=4', 'min_pos = 5 (89)', 'Swap a[4] & a[5]', '{19, 53, 57, 65, 89, 91}'],
        ['BinSearch #1', 'low=0, high=11 -> mid=5', 'a[5]=50 > 42 -> left (high=4)', 'Range [0..4]'],
        ['BinSearch #2', 'low=0, high=4 -> mid=2', 'a[2]=31 < 42 -> right (low=3)', 'Range [3..4]'],
        ['BinSearch #3', 'low=3, high=4 -> mid=3', 'a[3]=42 == 42 -> FOUND', 'Return 3 (3 steps)']
      ]
    },
    solutionNotes: ['Nhớ ghi rõ đang dùng chỉ số 0-based (Java) hay 1-based (pseudocode slide).'],
    rubric: [
      { id: 'r1', label: 'Selection Sort: đúng mảng sau lượt 1 và lượt 2', points: 0.3 },
      { id: 'r2', label: 'Selection Sort: đủ 5 lượt ra mảng tăng dần', points: 0.2 },
      { id: 'r3', label: 'Binary Search: tính đúng (low, high, mid) và hướng rẽ trái/phải từng bước', points: 0.35 },
      { id: 'r4', label: 'Binary Search: kết luận đúng vị trí và số bước (3 bước)', points: 0.15 }
    ]
  },
  {
    id: 'e9-2',
    chapter: 9,
    type: 'code',
    source: 'Tutorial 9 – Activity 2 & 3',
    title: 'Implement Recursive Binary Search & Set Intersection from Pseudocode',
    maxPoints: 1.0,
    prompt:
      'Translate the following two algorithms from Tutorial 9 pseudocode into Java:\n1) `public static int binarySearch(int[] a, int k, int low, int high)` (returns index of `k` or `-1` if absent).\n2) `public static Set<Integer> intersect(Set<Integer> a, Set<Integer> b)` returning `C = A ∩ B` (swap `a` and `b` if `|a| > |b|` before iterating).',
    starterCode: `import java.util.*;

public class AlgoImpl {
    public static int binarySearch(int[] a, int k, int low, int high) {
        // ...
    }

    public static Set<Integer> intersect(Set<Integer> a, Set<Integer> b) {
        // ...
    }
}`,
    hint: 'Base case BinarySearch: `if (high < low) return -1;`. Intersect: kiểm tra `a.size() > b.size()`, dùng `b.contains(x)`.',
    solutionCode: `import java.util.*;

public class AlgoImpl {
    public static int binarySearch(int[] a, int k, int low, int high) {
        if (high < low) return -1;
        int mid = (low + high) / 2;
        if (a[mid] == k) return mid;
        else if (a[mid] > k) return binarySearch(a, k, low, mid - 1);
        else return binarySearch(a, k, mid + 1, high);
    }

    public static Set<Integer> intersect(Set<Integer> a, Set<Integer> b) {
        Set<Integer> c = new HashSet<>();
        if (a.size() > b.size()) {
            Set<Integer> tmp = a; a = b; b = tmp;
        }
        for (int x : a) {
            if (b.contains(x)) c.add(x);
        }
        return c;
    }
}`,
    solutionNotes: ['Chú ý `high < low` (KHÔNG phải `<=`) và `mid - 1` / `mid + 1`.'],
    rubric: [
      { id: 'r1', label: 'binarySearch: base case high < low -> -1 và mid = (low + high) / 2', points: 0.25 },
      { id: 'r2', label: 'binarySearch: 3 nhánh ==, >, < chính xác', points: 0.3 },
      { id: 'r3', label: 'intersect: hoán đổi khi a.size() > b.size()', points: 0.2 },
      { id: 'r4', label: 'intersect: duyệt a, kiểm tra b.contains(x) và thêm vào c', points: 0.25 }
    ]
  },

  // ==================== CHAPTER 10 ====================
  {
    id: 'e10-1',
    chapter: 10,
    type: 'code',
    source: 'Tutorial 10 – Activity 2 & 5',
    title: 'Remove Blank Lines & Add Line Numbers (Scanner + PrintWriter)',
    maxPoints: 1.0,
    prompt:
      'Write a Java program using `Scanner` and `PrintWriter` that reads `input.txt`, removes all blank lines, and writes the non-blank lines to `output.txt` prefixed with line numbers (`1. <line>`, `2. <line>`, ...). Handle exceptions properly and close all resources.',
    starterCode: `import java.io.*;
import java.util.Scanner;

public class CleanAndNumberLines {
    public static void main(String[] args) {
        // Read input.txt -> remove blank lines -> write numbered lines to output.txt
    }
}`,
    hint: 'Dùng `while (sc.hasNextLine())`, lọc `!line.trim().isEmpty()`, nhớ `sc.close()` và `pw.close()`!',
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
    solutionNotes: ['Nhớ `pw.close()` để flush dữ liệu từ buffer xuống file!'],
    rubric: [
      { id: 'r1', label: 'Mở Scanner(new File) và PrintWriter trong try-catch FileNotFoundException', points: 0.25 },
      { id: 'r2', label: 'Duyệt while (sc.hasNextLine()) đọc từng dòng', points: 0.25 },
      { id: 'r3', label: 'Lọc dòng trống (!line.trim().isEmpty()) và ghi đúng "1. " + line', points: 0.3 },
      { id: 'r4', label: 'Đóng sc.close() và pw.close()', points: 0.2 }
    ]
  },
  {
    id: 'e10-2',
    chapter: 10,
    type: 'debug',
    source: 'Lecture 10 – Slide 17, 21–24',
    title: 'Debug File I/O with Scanner & PrintWriter (4 Bugs)',
    maxPoints: 1.0,
    prompt:
      'File `data.txt` contains line 1: `15`, line 2: `FIT-PR1`. The code below tries to read both lines and write them to `out.txt`, but contains 4 bugs. Identify and fix all 4:\n```java\npublic class FileBug {\n    public static void main(String[] args) {\n        File f = new File("data.txt");\n        Scanner sc = new Scanner(f);\n        int n = sc.nextInt();\n        String title = sc.nextLine();\n        PrintWriter pw = new PrintWriter("out.txt");\n        pw.println(n + ": " + title);\n    }\n}\n```',
    hint: '4 lỗi: (1) thiếu `import`; (2) chưa xử lý `FileNotFoundException`; (3) thiếu `sc.nextLine();` xóa `\\n` sau `nextInt()`; (4) quên `pw.close()`!',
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
            sc.nextLine();                 // Fix 3: consume leftover newline
            String title = sc.nextLine();
            PrintWriter pw = new PrintWriter("out.txt");
            pw.println(n + ": " + title);
            sc.close();
            pw.close();                    // Fix 4: flush & close PrintWriter
        } catch (FileNotFoundException e) { // Fix 2: handle checked exception
            System.out.println("Error: " + e.getMessage());
        }
    }
}`,
    solutionNotes: ['4 lỗi kinh điển nhất của Chương 10 File I/O.'],
    rubric: [
      { id: 'r1', label: 'Bổ sung đủ import java.io.* và java.util.Scanner', points: 0.2 },
      { id: 'r2', label: 'Bắt FileNotFoundException (try-catch hoặc throws)', points: 0.25 },
      { id: 'r3', label: 'Chèn sc.nextLine() giữa nextInt() và nextLine()', points: 0.3 },
      { id: 'r4', label: 'Gọi pw.close() (và sc.close())', points: 0.25 }
    ]
  },

  // ==================== CHAPTER 11 ====================
  {
    id: 'e11-1',
    chapter: 11,
    type: 'code',
    source: 'Lecture 11 – Slide 11 & 21',
    title: 'Formatted Table Output & Append Mode with BufferedWriter',
    maxPoints: 1.0,
    prompt:
      '1) Write a `System.out.format(...)` statement to print: `| 00015 | Alex           | 1C18 | 6.5 |` (where `id=15` width 5 zero-padded, `name="Alex"` width 15 left-aligned, `cls="1C18"` width 5 right-aligned, `score=6.5` width 4 precision 1, plus platform newline).\n2) Write code to APPEND `"Updated successfully"` to `log.txt` without erasing existing content using `FileWriter` + `BufferedWriter`.',
    starterCode: `int id = 15; String name = "Alex"; String cls = "1C18"; double score = 6.5;
// Part 1: System.out.format(...)

// Part 2: Append to log.txt using FileWriter(..., true) + BufferedWriter
`,
    hint: 'Format: `"| %05d | %-15s|%5s |%4.1f |%n"`. Append: `new FileWriter("log.txt", true)` bọc `BufferedWriter`.',
    solutionCode: `// Part 1
System.out.format("| %05d | %-15s|%5s |%4.1f |%n", id, name, cls, score);

// Part 2
try {
    FileWriter fw = new FileWriter("log.txt", true);
    BufferedWriter bw = new BufferedWriter(fw);
    bw.write("Updated successfully");
    bw.newLine();
    bw.close();
} catch (IOException e) {
    System.out.println("Write error: " + e.getMessage());
}`,
    solutionNotes: ['Chế độ append truyền `true` vào `FileWriter` chứ không phải `BufferedWriter`.'],
    rubric: [
      { id: 'r1', label: 'Đúng 4 specifier %05d, %-15s, %5s, %4.1f và %n', points: 0.4 },
      { id: 'r2', label: 'Mở FileWriter("log.txt", true) đúng cờ append', points: 0.25 },
      { id: 'r3', label: 'Bọc BufferedWriter, gọi write(), newLine() và close()', points: 0.2 },
      { id: 'r4', label: 'Xử lý IOException', points: 0.15 }
    ]
  },
  {
    id: 'e11-2',
    chapter: 11,
    type: 'code',
    source: 'Tutorial 10/11 & Lecture 11 Slide 24–31',
    title: 'Serialize & Deserialize ArrayList<String> to Binary File',
    maxPoints: 1.0,
    prompt:
      'Write two static methods:\n1) `saveList(ArrayList<String> list, String fileName)`: serialize `list` to a binary file using `FileOutputStream` and `ObjectOutputStream`.\n2) `loadList(String fileName)`: deserialize and return `ArrayList<String>` using `FileInputStream` and `ObjectInputStream`.',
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
    hint: 'Ghi: `ObjectOutputStream` + `writeObject(list)`. Đọc: `ObjectInputStream` + ép kiểu `(ArrayList<String>) ois.readObject()`.',
    solutionCode: `import java.io.*;
import java.util.ArrayList;

public class ObjectSerializer {
    public static void saveList(ArrayList<String> list, String fileName) throws IOException {
        ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream(fileName));
        oos.writeObject(list);
        oos.close();
    }

    @SuppressWarnings("unchecked")
    public static ArrayList<String> loadList(String fileName) throws IOException, ClassNotFoundException {
        ObjectInputStream ois = new ObjectInputStream(new FileInputStream(fileName));
        ArrayList<String> list = (ArrayList<String>) ois.readObject();
        ois.close();
        return list;
    }
}`,
    solutionNotes: ['Bắt buộc ép kiểu `(ArrayList<String>)` khi gọi `ois.readObject()`.'],
    rubric: [
      { id: 'r1', label: 'saveList: tạo FileOutputStream + ObjectOutputStream đúng', points: 0.25 },
      { id: 'r2', label: 'saveList: gọi writeObject(list) và close()', points: 0.25 },
      { id: 'r3', label: 'loadList: tạo FileInputStream + ObjectInputStream đúng', points: 0.2 },
      { id: 'r4', label: 'loadList: gọi readObject() kèm ép kiểu (ArrayList<String>), close() và return', points: 0.3 }
    ]
  },

  // ==================== CHAPTER 12 ====================
  {
    id: 'e12-1',
    chapter: 12,
    type: 'code',
    source: 'Tutorial 12 – Activity 1 & 2',
    title: 'Custom Swing RedCrossPanel & Centered JFrame Window',
    maxPoints: 1.0,
    prompt:
      '1) Create `RedCrossPanel extends JPanel`: set preferred size `450 x 450` in the constructor; override `paintComponent(Graphics g)` to draw a filled red circle touching all borders (`450 x 450`) and a centered white plus sign made of a `110 x 300` vertical bar and a `300 x 110` horizontal bar.\n2) In `main`, create a `JFrame`, add `RedCrossPanel`, call `pack()`, center on screen, set exit on close, and make it visible.',
    starterCode: `import javax.swing.*;
import java.awt.*;

public class RedCrossPanel extends JPanel {
    // Constructor & @Override paintComponent
}`,
    hint: 'Vẽ tròn đỏ TRƯỚC (`fillOval(0,0,450,450)`), đổi sang `Color.WHITE`, rồi vẽ 2 thanh `(170,75,110,300)` và `(75,170,300,110)`.',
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
        g.fillRect((450 - 110) / 2, (450 - 300) / 2, 110, 300);
        g.fillRect((450 - 300) / 2, (450 - 110) / 2, 300, 110);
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
    solutionNotes: ['Nhớ gọi `f.pack()` trước `f.setLocationRelativeTo(null)` để căn giữa chính xác!'],
    rubric: [
      { id: 'r1', label: 'extends JPanel + setPreferredSize(new Dimension(450, 450)) trong constructor', points: 0.2 },
      { id: 'r2', label: '@Override paintComponent(Graphics g) và vẽ tròn đỏ fillOval(0,0,450,450)', points: 0.25 },
      { id: 'r3', label: 'Đổi Color.WHITE và tính đúng tọa độ 2 thanh fillRect', points: 0.3 },
      { id: 'r4', label: 'Thiết lập đủ JFrame: add, pack(), setLocationRelativeTo(null), EXIT_ON_CLOSE, setVisible(true)', points: 0.25 }
    ]
  },
  {
    id: 'e12-2',
    chapter: 12,
    type: 'theory',
    source: 'Lecture 12 & Tutorial 12 Activity 4',
    title: 'Method Overriding, Sprite Sheet Cropping & Swing Animation',
    maxPoints: 1.0,
    prompt:
      'Answer these 3 short questions:\n1) What is Method Overriding in `class MyPanel extends JPanel`? Why do we never call `paintComponent(g)` directly from `main`?\n2) `sprites.png` is `396 x 244` pixels containing 3 equal horizontal animation frames. Write Java code using `ImageIO.read()` and `getSubimage()` to extract frame `k` (`k = 0, 1, 2`).\n3) Explain the roles of `g.clearRect(0, 0, getWidth(), getHeight())`, `repaint()`, and `Thread.sleep(millis)` in 2D animation.',
    hint: 'Mỗi khung sprite rộng `396 / 3 = 132`, cao `244`, tọa độ `x = k * 132, y = 0`.',
    solutionCode: `BufferedImage sheet = ImageIO.read(new File("sprites.png"));
int frameW = 132; // 396 / 3
int frameH = 244;
BufferedImage frame = sheet.getSubimage(k * frameW, 0, frameW, frameH);
// Inside paintComponent: g.drawImage(frame, x, y, null);`,
    solutionNotes: [
      '1) Overriding: lớp con khai báo lại phương thức cùng chữ ký lớp cha. Java tự gọi `paintComponent` và truyền `Graphics g`.',
      '2) `ImageIO.read(new File("sprites.png"))` + `sheet.getSubimage(k * 132, 0, 132, 244)`.',
      '3) `clearRect` xóa hình khung cũ; `repaint()` kích hoạt vẽ lại; `Thread.sleep(ms)` điều chỉnh tốc độ khung hình (FPS).'
    ],
    rubric: [
      { id: 'r1', label: 'Giải thích đúng Method Overriding và lý do không tự gọi paintComponent', points: 0.3 },
      { id: 'r2', label: 'Đúng ImageIO.read(new File(...)) -> BufferedImage', points: 0.2 },
      { id: 'r3', label: 'Tính đúng 132x244 và gọi getSubimage(k * 132, 0, 132, 244)', points: 0.25 },
      { id: 'r4', label: 'Nêu đúng vai trò clearRect, repaint(), Thread.sleep(ms)', points: 0.25 }
    ]
  }
];
