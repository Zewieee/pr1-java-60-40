import { TutorialActivity } from '../types';

export const TUTORIALS_PART_1: TutorialActivity[] = [
  // ==================== TUTORIAL 1 (4 activities) ====================
  {
    id: 't1-a1',
    tutorial: 1,
    activity: 'Activity 1',
    deliverable: 'PrintMyAge.java',
    title: 'Calculate & Print Your Age',
    promptEn: 'Write a program named PrintMyAge to calculate your age by subtracting your birth year from 2021 and print 3 lines matching the sample output.',
    memoryTipVi: '3 dòng output = 3 lệnh System.out.println(); có thể đặt trực tiếp phép toán `2021 - 2002` bên trong println().',
    solutionCode: `public class PrintMyAge {
    public static void main(String[] args) {
        int birthYear = 2002;
        int currentYear = 2021;
        System.out.println("I was born in " + birthYear + ". This year is " + currentYear + ".");
        System.out.println("Therefore, my age is:");
        System.out.println(currentYear - birthYear);
    }
}`,
    explanationVi: [
      'Tên file bắt buộc là `PrintMyAge.java` (trùng tên `public class`).',
      'Toán tử `+` nối chuỗi với biến `int` tự động.'
    ]
  },
  {
    id: 't1-a2',
    tutorial: 1,
    activity: 'Activity 2',
    deliverable: 'BMI.java',
    title: 'Calculate Body Mass Index (BMI)',
    promptEn: 'Declare 2 real-number variables for weight (kg) and height (m), calculate BMI = weight / height^2, and print 3 lines using 3 println statements.',
    memoryTipVi: 'LUÔN bọc ngoặc mẫu số `weight / (height * height)` và dùng kiểu `double` (không dùng `float` để tránh lỗi thiếu hậu tố `f`).',
    solutionCode: `public class BMI {
    public static void main(String[] args) {
        double weight = 51.0;
        double height = 1.63;
        double bmi = weight / (height * height);
        System.out.println("My weight: " + weight + " (kg)");
        System.out.println("My height: " + height + " (m)");
        System.out.println("My BMI: " + bmi + " (kg/m2)");
    }
}`,
    explanationVi: [
      'Nếu quên ngoặc `weight / height * height`, Java tính `(weight / height) * height = weight` → sai công thức.'
    ]
  },
  {
    id: 't1-a3',
    tutorial: 1,
    activity: 'Activity 3',
    deliverable: 'TriangleArea.java',
    title: 'Area of a Triangle',
    promptEn: 'Define base b = 3 and height hb = 1.5 directly in code, calculate and display the area of the triangle (2.25).',
    memoryTipVi: 'Công thức `(base * height) / 2.0` — nhớ chia `2.0` để tránh bẫy chia nguyên nếu cả `base` và `height` là `int`.',
    solutionCode: `public class TriangleArea {
    public static void main(String[] args) {
        double b = 3;
        double hb = 1.5;
        double area = (b * hb) / 2.0;
        System.out.println("The triangle's base is 3 (cm) and height is 1.5 (cm).");
        System.out.println("Its area (cm2) is:");
        System.out.println(area);
    }
}`,
    explanationVi: ['Vì `hb = 1.5` là `double`, kết quả `3 * 1.5 / 2.0 = 2.25`.']
  },
  {
    id: 't1-a4',
    tutorial: 1,
    activity: 'Activity 4',
    deliverable: 'CoinConverter.java',
    title: 'Convert 483,274 xu to quan, dong, hao, xu',
    promptEn: 'Given 1 quan = 100 dong, 1 dong = 10 hao, 1 hao = 10 xu, convert 483274 xu into quan, dong, hao, and xu (expected: 48 quan, 32 dong, 7 hao, 4 xu).',
    memoryTipVi: 'Quy đổi về đơn vị nhỏ nhất: `quan = / 10000`, `dong = (% 10000) / 100`, `hao = (% 100) / 10`, `xu = % 10`.',
    solutionCode: `public class CoinConverter {
    public static void main(String[] args) {
        int total = 483274;
        int quan = total / 10000;
        int dong = (total % 10000) / 100;
        int hao  = (total % 100) / 10;
        int xu   = total % 10;
        System.out.println(total + " xu converts into:");
        System.out.println(quan + " quan, " + dong + " dong, " + hao + " hao, " + xu + " xu");
    }
}`,
    explanationVi: ['1 quan = 100 × 10 × 10 = 10,000 xu; tách lần lượt từ lớn xuống nhỏ bằng `/` và `%`.']
  },

  // ==================== TUTORIAL 2 (5 activities) ====================
  {
    id: 't2-a1',
    tutorial: 2,
    activity: 'Activity 1',
    deliverable: 'MaxOfThree.java',
    title: 'Largest of Three Integers',
    promptEn: 'Given three hardcoded integers a, b, and c (no Scanner needed), find and print the largest number.',
    memoryTipVi: 'Đặt `int max = a;`, rồi 2 câu `if (b > max) max = b; if (c > max) max = c;` — gọn và không bao giờ nhầm dấu `&&`!',
    solutionCode: `public class MaxOfThree {
    public static void main(String[] args) {
        int a = 3, b = 6, c = 2;
        int max = a;
        if (b > max) max = b;
        if (c > max) max = c;
        System.out.println("Among " + a + ", " + b + " and " + c + ", the largest is " + max + ".");
    }
}`,
    explanationVi: ['Cách đặt biến `max` hoạt động chính xác kể cả khi 2 hoặc 3 số bằng nhau.']
  },
  {
    id: 't2-a2',
    tutorial: 2,
    activity: 'Activity 2',
    deliverable: 'NumberClassifier.java',
    title: 'Classify Floating-Point Number (zero / small / large)',
    promptEn: 'Read or declare a floating-point number: print "zero" if 0; otherwise print positive/negative, adding "small" if |x| < 1 or "large" if |x| > 1,000,000 (note table uses 1,000; expected output shows 1,000,000).',
    memoryTipVi: 'Xử lý `x == 0` trước; nếu khác 0, ghép dần 2 mảnh `size` (`small`/`large`/`""`) + `sign` (`positive`/`negative`) dùng `Math.abs(x)`.',
    solutionCode: `import java.util.Scanner;

public class NumberClassifier {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double x = sc.nextDouble();
        if (x == 0) {
            System.out.println("The number is zero.");
        } else {
            String msg = "A ";
            double abs = Math.abs(x);
            if (abs < 1) msg += "small ";
            else if (abs > 1000000) msg += "large ";
            msg += (x > 0) ? "positive number." : "negative number.";
            System.out.println(msg);
        }
    }
}`,
    explanationVi: ['Sử dụng `Math.abs(x)` giúp gộp chung kiểm tra `small`/`large` cho cả số dương và âm thay vì viết 7 nhánh `if`.']
  },
  {
    id: 't2-a3',
    tutorial: 2,
    activity: 'Activity 3',
    deliverable: 'TeenagerCheck.java',
    title: 'Check Age Range (Kid / Teenager / Too Old)',
    promptEn: 'Ask user for age: < 13 prints "You\'re still a kid.", > 19 prints "You\'re too old!", and [13, 19] prints "Welcome, teenager!".',
    memoryTipVi: 'Chuỗi `if (age < 13) ... else if (age > 19) ... else ...` tự động khớp trọn đoạn `[13, 19]` ở nhánh `else`!',
    solutionCode: `import java.util.Scanner;

public class TeenagerCheck {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("What's your age? ");
        int age = sc.nextInt();
        if (age < 13) {
            System.out.println("You're still a kid.");
        } else if (age > 19) {
            System.out.println("You're too old!");
        } else {
            System.out.println("Welcome, teenager!");
        }
    }
}`,
    explanationVi: ['Kiểm tra biên 13 và 19: cả 13 và 19 đều rơi vào nhánh `else` ("Welcome, teenager!").']
  },
  {
    id: 't2-a4',
    tutorial: 2,
    activity: 'Activity 4',
    deliverable: 'LeapYear.java',
    title: 'Leap Year Checker',
    promptEn: 'Write a program to check if a user-entered year is a leap year (366 days). Test against 1600, 1700, 2012, 2010, 2009.',
    memoryTipVi: 'Công thức 1 dòng bất bại: `(y % 400 == 0) || (y % 4 == 0 && y % 100 != 0)`.',
    solutionCode: `import java.util.Scanner;

public class LeapYear {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter the year: ");
        int y = sc.nextInt();
        boolean isLeap = (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0);
        if (isLeap) System.out.println("The year " + y + " is a leap year.");
        else System.out.println("The year " + y + " is not a leap year.");
    }
}`,
    explanationVi: ['1600 -> true; 1700 -> false (chia hết 100 nhưng không chia hết 400); 2012 -> true; 2010/2009 -> false.']
  },
  {
    id: 't2-a5',
    tutorial: 2,
    activity: 'Activity 5',
    deliverable: 'QuadraticEquation.java',
    title: 'Solve Quadratic Equation ax^2 + bx + c = 0',
    promptEn: 'Take 3 real numbers a, b, c from user and solve ax^2 + bx + c = 0 covering all cases (0/1/2/infinite roots) using Math.sqrt().',
    memoryTipVi: 'Luôn kiểm tra `a == 0` trước khi tính `delta = b*b - 4*a*c`, và nhớ bọc ngoặc mẫu số `(2 * a)`!',
    solutionCode: `import java.util.Scanner;

public class QuadraticEquation {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Please enter a: "); double a = sc.nextDouble();
        System.out.print("Please enter b: "); double b = sc.nextDouble();
        System.out.print("Please enter c: "); double c = sc.nextDouble();
        if (a == 0 && b == 0 && c == 0) {
            System.out.println("There's nothing to be solved.");
        } else if (a == 0 && b == 0) {
            System.out.println("The equation has no root.");
        } else if (a == 0) {
            System.out.println("One root: x = " + (-c / b));
        } else {
            double d = b * b - 4 * a * c;
            if (d < 0) System.out.println("The equation has no real root.");
            else {
                double dsqrt = Math.sqrt(d);
                double x1 = (-b + dsqrt) / (2 * a);
                double x2 = (-b - dsqrt) / (2 * a);
                System.out.println("The equation has two roots:");
                System.out.println("x1 = " + x1 + ", x2 = " + x2);
            }
        }
    }
}`,
    explanationVi: ['Test `a=2, b=2, c=-4`: `d = 4 - (-32) = 36`, `dsqrt = 6`, `x1 = 1.0`, `x2 = -2.0`.']
  },

  // ==================== TUTORIAL 3 (5 activities) ====================
  {
    id: 't3-a1',
    tutorial: 3,
    activity: 'Activity 1',
    deliverable: 'BMIRounded.java',
    title: 'BMI with Scanner & 2-Decimal Rounding',
    promptEn: 'Ask user for weight (kg) and height (m) via Scanner, compute BMI, and round to at most 2 decimal places.',
    memoryTipVi: 'Làm tròn 2 số lẻ cực nhanh: `System.out.printf("Your BMI: %.2f (kg/m2)%n", bmi);` hoặc `Math.round(bmi * 100.0) / 100.0`.',
    solutionCode: `import java.util.Scanner;

public class BMIRounded {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter your weight (kg): ");
        double w = sc.nextDouble();
        System.out.print("Enter your height (m): ");
        double h = sc.nextDouble();
        double bmi = w / (h * h);
        System.out.printf("Your BMI: %.2f (kg/m2)%n", bmi);
    }
}`,
    explanationVi: ['Với `56 / (1.63 * 1.63) = 21.077195...` → `%.2f` in đúng `21.08`.']
  },
  {
    id: 't3-a2',
    tutorial: 3,
    activity: 'Activity 2',
    deliverable: 'BasicForLoop.java',
    title: 'Print Natural Numbers 1 to 10',
    promptEn: 'Use a for loop to print natural numbers from 1 to 10, one per line.',
    memoryTipVi: 'Đếm từ 1 tới 10: `for (int i = 1; i <= 10; i++)` (dùng `<= 10`!).',
    solutionCode: `public class BasicForLoop {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            System.out.println(i);
        }
    }
}`,
    explanationVi: ['Vòng lặp chạy 10 lần với `i = 1..10`, sau vòng lặp `i` tăng thành `11` mới dừng.']
  },
  {
    id: 't3-a3',
    tutorial: 3,
    activity: 'Activity 3',
    deliverable: 'FactorialCalculator.java',
    title: 'Calculate Factorial (n!) Using For Loop',
    promptEn: 'Calculate factorial of a user-entered integer using a for loop, noting 0! = 1 and n! = n * (n - 1)!.',
    memoryTipVi: 'Nhân dồn luôn khởi tạo `long fact = 1;` (KHÔNG phải 0!) để đúng cả `0! = 1` và tránh tràn số `int`.',
    solutionCode: `import java.util.Scanner;

public class FactorialCalculator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("What integer you want to calculate factorial for?");
        int n = sc.nextInt();
        long fact = 1;
        for (int i = 1; i <= n; i++) {
            fact *= i;
        }
        System.out.println("Factorial of " + n + " is " + fact);
    }
}`,
    explanationVi: ['Với `n = 11`: `11! = 39916800`. Khi `n = 0`, vòng lặp chạy 0 lần và giữ nguyên `fact = 1`.']
  },
  {
    id: 't3-a4',
    tutorial: 3,
    activity: 'Activity 4',
    deliverable: 'PrimeCheck.java',
    title: 'Check If a Positive Integer Is Prime',
    promptEn: 'Read a positive integer c and check whether c % n != 0 for all 1 < n < c.',
    memoryTipVi: 'Đặt cờ `boolean isPrime = (c > 1);`, nếu gặp `c % i == 0` thì `isPrime = false; break;`.',
    solutionCode: `import java.util.Scanner;

public class PrimeCheck {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int c = sc.nextInt();
        boolean isPrime = c > 1;
        for (int n = 2; n < c; n++) {
            if (c % n == 0) {
                isPrime = false;
                break;
            }
        }
        System.out.println(isPrime ? "It is a prime number." : "It is not a prime number.");
    }
}`,
    explanationVi: ['`break` giúp dừng ngay khi tìm thấy ước đầu tiên mà không cần duyệt hết tới `c - 1`.']
  },
  {
    id: 't3-a5',
    tutorial: 3,
    activity: 'Activity 5',
    deliverable: 'SavingsCalculator.java',
    title: 'Compound Savings Balance After y Years',
    promptEn: 'Read initial money, years y, and annual interest rate x (%). Re-invest interest each year using a for loop.',
    memoryTipVi: 'Mỗi năm lãi nhập gốc: `money += money * (rate / 100.0);` lặp đúng `y` lần!',
    solutionCode: `import java.util.Scanner;

public class SavingsCalculator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("How much money? ");
        double money = sc.nextDouble();
        System.out.print("How many years do you want to deposit your money? ");
        int years = sc.nextInt();
        System.out.print("What's the interest rate (%)? ");
        double rate = sc.nextDouble();
        for (int i = 0; i < years; i++) {
            money += money * (rate / 100.0);
        }
        System.out.printf("After %d years, you'll receive %.2f%n", years, money);
    }
}`,
    explanationVi: ['Test: `15300`, `10` năm, `6.8%` → `29539.55` khớp chính xác mẫu của Tutorial 3!']
  },

  // ==================== TUTORIAL 4 (7 activities) ====================
  {
    id: 't4-a1',
    tutorial: 4,
    activity: 'Activity 1',
    deliverable: 'Fibonacci.java',
    title: 'Print Fibonacci Series up to n',
    promptEn: 'Print the Fibonacci series (starting 0, 1; each next number equals the sum of the previous two) up to a user-entered limit.',
    memoryTipVi: '3 biến xoay vòng: `int next = a + b; a = b; b = next;` với khởi tạo `a = 0, b = 1`.',
    solutionCode: `import java.util.Scanner;

public class Fibonacci {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter limit: ");
        int limit = sc.nextInt();
        int a = 0, b = 1;
        while (a <= limit) {
            System.out.print(a + " ");
            int next = a + b;
            a = b;
            b = next;
        }
        System.out.println();
    }
}`,
    explanationVi: ['Với `limit = 20`: in `0 1 1 2 3 5 8 13`.']
  },
  {
    id: 't4-a2',
    tutorial: 4,
    activity: 'Activity 2',
    deliverable: 'AmstrongNumbers.java',
    title: 'All 3-Digit Armstrong Numbers (100..999)',
    promptEn: 'Find and print all 3-digit Armstrong numbers between 100 and 999 (sum of cubes of digits equals the number itself).',
    memoryTipVi: 'Tách 3 chữ số: `n/100`, `(n/10)%10`, `n%10` → 4 số đúng là `153, 370, 371, 407`.',
    solutionCode: `public class AmstrongNumbers {
    public static void main(String[] args) {
        for (int n = 100; n <= 999; n++) {
            int d1 = n / 100;
            int d2 = (n / 10) % 10;
            int d3 = n % 10;
            if (d1*d1*d1 + d2*d2*d2 + d3*d3*d3 == n) {
                System.out.println(n);
            }
        }
    }
}`,
    explanationVi: ['Chú ý tên deliverable trong đề là `AmstrongNumbers.java`.']
  },
  {
    id: 't4-a3',
    tutorial: 4,
    activity: 'Activity 3',
    deliverable: 'ArrayPractice.java',
    title: 'Basic 1D Array Operations (a–g)',
    promptEn: 'Allocate int[10], set first=17, last=29, fill middle with -1, add 1 to every element, print one per line, then print comma-separated on one line.',
    memoryTipVi: 'In cách nhau bởi dấu phẩy KHÔNG bị thừa dấu phẩy cuối: `if (i > 0) System.out.print(", "); System.out.print(a[i]);`.',
    solutionCode: `public class ArrayPractice {
    public static void main(String[] args) {
        int[] a = new int[10];
        a[0] = 17;
        a[a.length - 1] = 29;
        for (int i = 1; i < a.length - 1; i++) a[i] = -1;
        for (int i = 0; i < a.length; i++) a[i] += 1;

        for (int x : a) System.out.println(x);

        for (int i = 0; i < a.length; i++) {
            if (i > 0) System.out.print(", ");
            System.out.print(a[i]);
        }
        System.out.println();
    }
}`,
    explanationVi: ['Sau khi +1 mọi phần tử: mảng trở thành `18, 0, 0, 0, 0, 0, 0, 0, 0, 30`.']
  },
  {
    id: 't4-a4',
    tutorial: 4,
    activity: 'Activity 4',
    deliverable: 'ReverseStringArray.java',
    title: 'Reverse String Array In-Place (No Second Array)',
    promptEn: 'Declare a String array, print it, reverse its elements in-place WITHOUT creating another array, and print it again.',
    memoryTipVi: 'Chạy ĐÚNG NỬA MẢNG (`i < arr.length / 2`), hoán đổi `arr[i]` với `arr[arr.length - 1 - i]`.',
    solutionCode: `import java.util.Arrays;

public class ReverseStringArray {
    public static void main(String[] args) {
        String[] arr = {"Java", "Python", "C++", "Go", "Rust"};
        System.out.println("Before: " + Arrays.toString(arr));
        for (int i = 0; i < arr.length / 2; i++) {
            String tmp = arr[i];
            arr[i] = arr[arr.length - 1 - i];
            arr[arr.length - 1 - i] = tmp;
        }
        System.out.println("After:  " + Arrays.toString(arr));
    }
}`,
    explanationVi: ['Nếu lỡ chạy tới `i < arr.length` sẽ đảo ngược 2 lần quay về như cũ!']
  },
  {
    id: 't4-a5',
    tutorial: 4,
    activity: 'Activity 5',
    deliverable: 'ArrayPhoneBook.java',
    title: 'Case-Insensitive Partial-Match Phone Book',
    promptEn: 'Use two parallel arrays (names & phones). Allow user to search by full or partial name (case-insensitive) and print matching phone or not-found message.',
    memoryTipVi: 'Tìm chuỗi con không phân biệt hoa thường: `names[i].toLowerCase().contains(query.toLowerCase())` (hoặc `.indexOf(...) != -1`).',
    solutionCode: `import java.util.Scanner;

public class ArrayPhoneBook {
    public static void main(String[] args) {
        String[] names  = {"Michael Myers", "Ash Williams", "Sarah Connor"};
        String[] phones = {"333-8000", "333-2323", "333-9911"};
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter name to look up:");
        String q = sc.nextLine();
        boolean found = false;
        for (int i = 0; i < names.length; i++) {
            if (names[i].toLowerCase().indexOf(q.toLowerCase()) != -1) {
                System.out.println("A result is found for \\"" + names[i] + "\\".");
                System.out.println("The phone number is: " + phones[i]);
                found = true;
            }
        }
        if (!found) System.out.println("No result is found for \\"" + q + "\\".");
    }
}`,
    explanationVi: ['Hai mảng song song chia sẻ cùng chỉ số `i`: `names[i]` đi với `phones[i]`.']
  },
  {
    id: 't4-a6',
    tutorial: 4,
    activity: 'Activity 6 (Extra)',
    deliverable: 'ArraySequences.java',
    title: 'Fill Arrays with 7 Number Patterns (a–g)',
    promptEn: 'Fill arrays with: (a) 1..10, (b) 0,2..20, (c) squares 1,4..100, (d) ten 0s, (e) {1,4,9,16,9,7,4,9,11}, (f) 0,1 alternating, (g) 0..4 repeated.',
    memoryTipVi: 'Nhớ 2 công thức modulo kinh điển: xen kẽ `0, 1` là `i % 2`; lặp chu kỳ `0..4` là `i % 5`!',
    solutionCode: `public class ArraySequences {
    public static void main(String[] args) {
        int[] a = new int[10]; for (int i = 0; i < 10; i++) a[i] = i + 1;
        int[] b = new int[11]; for (int i = 0; i < 11; i++) b[i] = i * 2;
        int[] c = new int[10]; for (int i = 0; i < 10; i++) c[i] = (i + 1) * (i + 1);
        int[] d = new int[10]; // defaults to all 0s
        int[] e = {1, 4, 9, 16, 9, 7, 4, 9, 11};
        int[] f = new int[10]; for (int i = 0; i < 10; i++) f[i] = i % 2;
        int[] g = new int[10]; for (int i = 0; i < 10; i++) g[i] = i % 5;
    }
}`,
    explanationVi: ['`d` không cần vòng lặp vì `new int[10]` tự khởi tạo toàn `0`.']
  },
  {
    id: 't4-a7',
    tutorial: 4,
    activity: 'Activity 7 (Extra)',
    deliverable: 'ArrayMinMax.java',
    title: 'Compute Min & Max Simultaneously in One Loop',
    promptEn: 'Write Java code for a single loop that simultaneously computes both the maximum and minimum of an array.',
    memoryTipVi: 'LUÔN gán `min = arr[0]; max = arr[0];` (cấm gán 0 kẻo sai mảng toàn số dương/âm!).',
    solutionCode: `public class ArrayMinMax {
    public static void main(String[] args) {
        int[] arr = {12, -5, 42, 7, 99, -18, 3};
        int min = arr[0], max = arr[0];
        for (int i = 1; i < arr.length; i++) {
            if (arr[i] < min) min = arr[i];
            if (arr[i] > max) max = arr[i];
        }
        System.out.println("Min = " + min + ", Max = " + max);
    }
}`,
    explanationVi: ['Duyệt từ `i = 1` đến hết mảng, cập nhật cả 2 biến trong cùng 1 lượt.']
  },

  // ==================== TUTORIAL 5 (6 activities) ====================
  {
    id: 't5-a1',
    tutorial: 5,
    activity: 'Activity 1',
    deliverable: 'DecToBin.java',
    title: 'Static Method toBinary(int) Without Integer.toBinaryString',
    promptEn: 'Read an integer and output its binary form via a static method `toBinary(int n)` using repeated division by 2 (do NOT use Integer.toBinaryString).',
    memoryTipVi: 'Chia 2 lấy dư và ghép vào ĐẦU: `bin = (n % 2) + bin; n /= 2;` (hoặc `StringBuilder.append(n%2)` rồi `reverse()`). Nhớ xử lý `n == 0 -> "0"`.',
    solutionCode: `import java.util.Scanner;

public class DecToBin {
    public static String toBinary(int n) {
        if (n == 0) return "0";
        StringBuilder sb = new StringBuilder();
        while (n > 0) {
            sb.append(n % 2);
            n /= 2;
        }
        return sb.reverse().toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(toBinary(n));
    }
}`,
    explanationVi: ['Với `75` → dư lần lượt `1,1,0,1,0,0,1` → đảo ngược ra `1001011`.']
  },
  {
    id: 't5-a2',
    tutorial: 5,
    activity: 'Activity 2',
    deliverable: 'ArrayShiftTest.java',
    title: 'Rotate Array Left by One Position (shiftArrayLeft)',
    promptEn: 'Write a static method `shiftArrayLeft` that rotates array elements left by 1, moving the first element to the end.',
    memoryTipVi: '3 bước: (1) lưu `first = a[0]`, (2) kéo `a[i] = a[i+1]` tới `length - 2`, (3) đặt `a[length - 1] = first`.',
    solutionCode: `import java.util.Arrays;

public class ArrayShiftTest {
    public static void shiftArrayLeft(int[] a) {
        if (a.length <= 1) return;
        int first = a[0];
        for (int i = 0; i < a.length - 1; i++) {
            a[i] = a[i + 1];
        }
        a[a.length - 1] = first;
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        shiftArrayLeft(arr);
        System.out.println(Arrays.toString(arr)); // [2, 3, 4, 5, 1]
    }
}`,
    explanationVi: ['Vì mảng truyền theo tham chiếu (reference), hàm `void` sửa trực tiếp lên mảng `arr` gốc!']
  },
  {
    id: 't5-a3',
    tutorial: 5,
    activity: 'Activity 3',
    deliverable: 'FloatArrayInspect.java',
    title: 'Modular Float Array Inspector (average, min, max, range)',
    promptEn: 'Read floating-point values into an array via a method, then compute and print average, smallest, largest, and range (max - min) via separate methods.',
    memoryTipVi: 'Tách 1 hàm cho mỗi chỉ số; `range = max(a) - min(a)` tái sử dụng luôn 2 hàm `max` và `min`!',
    solutionCode: `import java.util.Scanner;

public class FloatArrayInspect {
    public static double[] readArray(Scanner sc) {
        System.out.print("Enter values separated by spaces: ");
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        double[] a = new double[parts.length];
        for (int i = 0; i < parts.length; i++) a[i] = Double.parseDouble(parts[i]);
        return a;
    }
    public static double average(double[] a) {
        double sum = 0; for (double v : a) sum += v; return sum / a.length;
    }
    public static double min(double[] a) {
        double m = a[0]; for (double v : a) if (v < m) m = v; return m;
    }
    public static double max(double[] a) {
        double m = a[0]; for (double v : a) if (v > m) m = v; return m;
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double[] vals = readArray(sc);
        double lo = min(vals), hi = max(vals);
        System.out.printf("Avg=%.2f, Min=%.2f, Max=%.2f, Range=%.2f%n", average(vals), lo, hi, hi - lo);
    }
}`,
    explanationVi: ['Đọc cả dòng rồi `.split("\\s+")` + `Double.parseDouble` đúng yêu cầu "prompting only a single time".']
  },
  {
    id: 't5-a4',
    tutorial: 5,
    activity: 'Activity 4',
    deliverable: 'PlayWithString.java',
    title: 'String Inspection with Helper Methods (a–e)',
    promptEn: 'Read a string and print: (a) uppercase letters only, (b) every 2nd letter ignoring non-letters, (c) vowels replaced by _, (d) vowel count, (e) vowel positions.',
    memoryTipVi: 'Tạo 4 helper ASCII chuẩn Lecture 5: `isUpper (65..90)`, `isLower (97..122)`, `toLower (+32)`, `isVowel (a,e,i,o,u,y)`.',
    solutionCode: `import java.util.Scanner;

public class PlayWithString {
    public static boolean isUpper(char c) { return c >= 'A' && c <= 'Z'; }
    public static boolean isLower(char c) { return c >= 'a' && c <= 'z'; }
    public static boolean isLetter(char c) { return isUpper(c) || isLower(c); }
    public static char toLower(char c) { return isUpper(c) ? (char)(c + 32) : c; }
    public static boolean isVowel(char c) {
        char lc = toLower(c);
        return lc=='a'||lc=='e'||lc=='i'||lc=='o'||lc=='u'||lc=='y';
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        StringBuilder upper = new StringBuilder(), second = new StringBuilder(), masked = new StringBuilder(), pos = new StringBuilder();
        int letterCount = 0, vowelCount = 0;

        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (isUpper(c)) upper.append(c);
            if (isLetter(c)) {
                if (letterCount % 2 == 0) second.append(c);
                letterCount++;
            }
            if (isVowel(c)) {
                masked.append('_');
                vowelCount++;
                pos.append(i).append(' ');
            } else {
                masked.append(c);
            }
        }
        System.out.println("a) Uppercase: " + upper);
        System.out.println("b) Every 2nd letter: " + second);
        System.out.println("c) Vowels -> _: " + masked);
        System.out.println("d) Vowel count: " + vowelCount);
        System.out.println("e) Vowel positions: " + pos);
    }
}`,
    explanationVi: ['Câu (b) đếm riêng `letterCount` trên các chữ cái, bỏ qua dấu phẩy và dấu cách (`"abc, defg"` → `aceg`).']
  },
  {
    id: 't5-a5',
    tutorial: 5,
    activity: 'Activity 5',
    deliverable: 'Palindrome.java',
    title: 'Check Palindrome Number (Arithmetic & String Approaches)',
    promptEn: 'Write a Java method to check if a number is a palindrome (e.g., 121 -> true, 321 -> false) and test it in main.',
    memoryTipVi: 'Cách nhanh nhất phòng thi: `String s = String.valueOf(n); return s.equals(new StringBuilder(s).reverse().toString());` (hoặc đảo số học `rev = rev*10 + n%10`).',
    solutionCode: `public class Palindrome {
    public static boolean isPalindrome(int n) {
        if (n < 0) return false;
        int orig = n, rev = 0;
        while (n > 0) {
            rev = rev * 10 + n % 10;
            n /= 10;
        }
        return orig == rev;
    }

    public static void main(String[] args) {
        System.out.println(isPalindrome(121)); // true
        System.out.println(isPalindrome(321)); // false
    }
}`,
    explanationVi: ['Cách đảo số học không cần tạo đối tượng String và chỉ mất 5 dòng code.']
  },
  {
    id: 't5-a6',
    tutorial: 5,
    activity: 'Activity 6',
    deliverable: 'FilledAndHollowSquare.java',
    title: 'Side-by-Side Filled & Hollow Square',
    promptEn: 'Read integer n and display a filled n x n asterisk square next to a hollow n x n square using a separate method.',
    memoryTipVi: 'Mỗi dòng: in `n` dấu `*` + 1 dấu cách + hình vuông rỗng (`*` ở viền `r==0 || r==n-1 || c==0 || c==n-1`, còn lại khoảng trắng).',
    solutionCode: `import java.util.Scanner;

public class FilledAndHollowSquare {
    public static void drawSquares(int n) {
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) System.out.print("*");
            System.out.print(" ");
            for (int c = 0; c < n; c++) {
                boolean border = (r == 0 || r == n - 1 || c == 0 || c == n - 1);
                System.out.print(border ? "*" : " ");
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        drawSquares(sc.nextInt());
    }
}`,
    explanationVi: ['Với `n = 5`, khớp chính xác từng dấu `*` và khoảng trắng mẫu của Tutorial 5.']
  },

  // ==================== TUTORIAL 6 (4 activities) ====================
  {
    id: 't6-a1',
    tutorial: 6,
    activity: 'Activity 1',
    deliverable: 'BankAccount.java + BankAccountDemo.java',
    title: 'Extend BankAccount (interest, holderName, toString, transfer)',
    promptEn: 'Extend BankAccount with holderName, interestRate, annualInterest(), toString() ("Mathew, -$17.50"), and transfer(BankAccount other, double amount) with a $0.5 fee.',
    memoryTipVi: '3 bẫy hay quên: (1) `transactions = 1` trong constructor; (2) dấu `-` đứng TRƯỚC `$` khi âm; (3) `transfer` phải kiểm tra `balance < amount + 0.5`.',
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
    public void deposit(double amount)  { balance += amount; transactions++; }
    public void withdraw(double amount) { balance -= amount; transactions++; }
    public void monthlyFee()            { this.withdraw(10); }
    public void annualInterest()        { balance += balance * interestRate; }

    public String toString() {
        return balance < 0
            ? String.format("%s, -$%.2f", holderName, -balance)
            : String.format("%s, $%.2f", holderName, balance);
    }

    public void transfer(BankAccount other, double amount) {
        if (this.balance < amount + 0.5) {
            System.out.println("Insufficient funds for transfer + $0.5 fee!");
            return;
        }
        this.withdraw(amount + 0.5);
        other.deposit(amount);
    }
}`,
    explanationVi: ['Tài khoản gửi trừ `amount + 0.5`, tài khoản nhận cộng đúng `amount`.']
  },
  {
    id: 't6-a2',
    tutorial: 6,
    activity: 'Activity 2',
    deliverable: 'Car.java + CarDemo.java',
    title: 'Implement Car Class (drive, addGas, getGasInTank)',
    promptEn: 'Implement Car with fuelEfficiency (passed to constructor) and initial fuel = 0. Provide addGas(double), drive(double distance), and getGasInTank().',
    memoryTipVi: 'Xăng tiêu thụ = `distance / fuelEfficiency` (vd: đi 100 dặm với 50 dặm/gallon tốn `100 / 50 = 2` gallon).',
    solutionCode: `public class Car {
    double fuelEfficiency;
    double gasInTank;

    public Car(double fuelEfficiency) {
        this.fuelEfficiency = fuelEfficiency;
        this.gasInTank = 0;
    }
    public void addGas(double amount) { this.gasInTank += amount; }
    public void drive(double distance) { this.gasInTank -= distance / fuelEfficiency; }
    public double getGasInTank() { return this.gasInTank; }

    public static void main(String[] args) {
        Car myHybrid = new Car(50);
        myHybrid.addGas(20);
        myHybrid.drive(100);
        System.out.println("Gas left: " + myHybrid.getGasInTank()); // 18.0
    }
}`,
    explanationVi: ['20 gallon - (100 / 50) = 18.0 gallon còn lại.']
  },
  {
    id: 't6-a3',
    tutorial: 6,
    activity: 'Activity 3',
    deliverable: 'FactorGenerator.java + FactorPrinter.java',
    title: 'Prime Factor Generator Class',
    promptEn: 'Implement FactorGenerator(int numberToFactor) with hasMoreFactors() and nextFactor(), plus FactorPrinter main class (150 -> 2 3 5 5).',
    memoryTipVi: 'Lưu `number` và `factor = 2`: `hasMoreFactors()` chỉ cần `return number > 1;`; `nextFactor()` tăng `factor++` tới khi `number % factor == 0`, chia `number /= factor` rồi trả `factor`!',
    solutionCode: `public class FactorGenerator {
    private int number;
    private int factor = 2;

    public FactorGenerator(int numberToFactor) {
        this.number = numberToFactor;
    }
    public boolean hasMoreFactors() {
        return number > 1;
    }
    public int nextFactor() {
        while (number % factor != 0) {
            factor++;
        }
        number /= factor;
        return factor;
    }
}
// FactorPrinter main:
// FactorGenerator fg = new FactorGenerator(150);
// while (fg.hasMoreFactors()) System.out.print(fg.nextFactor() + " "); // 2 3 5 5`,
    explanationVi: ['Tự động chỉ dừng ở thừa số nguyên tố vì mọi ước nhỏ hơn đã bị chia triệt để trước đó!']
  },
  {
    id: 't6-a4',
    tutorial: 6,
    activity: 'Activity 4',
    deliverable: 'List.java + ListDemo.java',
    title: 'Custom Dynamic Array List Class (els, size, add, remove, get)',
    promptEn: 'Create a List class backed by `int[] els` (initially empty) and `int size` (0), with void add(int), void remove(int index), and int get(int index).',
    memoryTipVi: 'add: `new int[size + 1]` copy hết rồi gán cuối; remove: `new int[size - 1]` dùng 2 chỉ số `i, j` bỏ qua `i == index`.',
    solutionCode: `public class List {
    int[] els;
    int size;

    public List() {
        els = new int[0];
        size = 0;
    }
    public void add(int val) {
        int[] next = new int[size + 1];
        for (int i = 0; i < size; i++) next[i] = els[i];
        next[size] = val;
        els = next;
        size++;
    }
    public void remove(int index) {
        if (index < 0 || index >= size) return;
        int[] next = new int[size - 1];
        for (int i = 0, j = 0; i < size; i++) {
            if (i != index) next[j++] = els[i];
        }
        els = next;
        size--;
    }
    public int get(int index) { return els[index]; }
}`,
    explanationVi: ['Đây chính là nguyên lý hoạt động bên trong của `ArrayList` ở Chương 8.']
  }
];
