import { TutorialActivity } from '../types';

export const TUTORIALS_PART_2: TutorialActivity[] = [
  // ==================== TUTORIAL 7 (5 activities) ====================
  {
    id: 't7-a1',
    tutorial: 7,
    activity: 'Activity 1',
    deliverable: 'Employee.java + EmployeeTester.java',
    title: 'Implement Employee Class with raiseSalary(byPercent)',
    promptEn: 'Implement Employee(String employeeName, double currentSalary) with getName(), getSalary(), and raiseSalary(double byPercent), plus EmployeeTester.',
    memoryTipVi: 'Tăng lương theo %: `this.salary += this.salary * byPercent / 100.0;` (50000 tăng 10% -> 55000).',
    solutionCode: `public class Employee {
    private String name;
    private double salary;

    public Employee(String employeeName, double currentSalary) {
        this.name = employeeName;
        this.salary = currentSalary;
    }
    public String getName() { return name; }
    public double getSalary() { return salary; }
    public void raiseSalary(double byPercent) {
        this.salary += this.salary * (byPercent / 100.0);
    }

    public static void main(String[] args) {
        Employee em = new Employee("Harry Jones", 50000);
        em.raiseSalary(10);
        System.out.println(em.getName() + " is paid $" + em.getSalary() + "/month");
    }
}`,
    explanationVi: ['Chú ý chia `100.0` (không chia `100` nếu tham số là `int`) để không mất phần thập phân.']
  },
  {
    id: 't7-a2',
    tutorial: 7,
    activity: 'Activity 2',
    deliverable: 'RecursiveDec2Bin.java',
    title: 'Recursive Decimal to Binary Converter',
    promptEn: 'Implement a RECURSIVE method to convert a decimal integer into a binary string.',
    memoryTipVi: 'Chỉ đúng 2 dòng đệ quy: `if (n < 2) return "" + n;` và `return toBin(n / 2) + (n % 2);`!',
    solutionCode: `import java.util.Scanner;

public class RecursiveDec2Bin {
    public static String toBin(int n) {
        if (n < 2) return String.valueOf(n);
        return toBin(n / 2) + (n % 2);
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(toBin(sc.nextInt()));
    }
}`,
    explanationVi: ['Đặt `toBin(n / 2)` đứng TRƯỚC `+ (n % 2)` tự động ghép bit theo đúng chiều từ trái sang phải!']
  },
  {
    id: 't7-a3',
    tutorial: 7,
    activity: 'Activity 3',
    deliverable: 'RecursiveStringReverse.java',
    title: 'Recursive String Reversal',
    promptEn: 'Write and run a recursive method to reverse a user-entered string ("helloworld" -> "dlrowolleh").',
    memoryTipVi: 'Cắt ký tự đầu đem xuống cuối: `if (s.length() <= 1) return s; return reverse(s.substring(1)) + s.charAt(0);`.',
    solutionCode: `import java.util.Scanner;

public class RecursiveStringReverse {
    public static String reverse(String s) {
        if (s.length() <= 1) return s;
        return reverse(s.substring(1)) + s.charAt(0);
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a string: ");
        String s = sc.nextLine();
        System.out.println("The reverse string is: " + reverse(s));
    }
}`,
    explanationVi: ['Base case `s.length() <= 1` xử lý an toàn cả chuỗi rỗng lẫn 1 ký tự.']
  },
  {
    id: 't7-a4',
    tutorial: 7,
    activity: 'Activity 4',
    deliverable: 'ThousandSeparatingComma.java',
    title: 'Read [1000..999999] with Exception Handling & Add Comma',
    promptEn: 'Read an integer between 1,000 and 999,999 using try-catch validation and print it with a thousand-separating comma (23456 -> 23,456).',
    memoryTipVi: 'Bọc `try-catch` trong `while`, nhớ `sc.nextLine();` trong `catch`. Chèn dấu phẩy siêu gọn: `System.out.printf("%,d%n", n);` hoặc `n/1000 + "," + String.format("%03d", n%1000)`.',
    solutionCode: `import java.util.Scanner;

public class ThousandSeparatingComma {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = 0;
        while (true) {
            try {
                System.out.print("Please enter an integer between 1000 and 999999: ");
                n = sc.nextInt();
                if (n >= 1000 && n <= 999999) break;
                System.out.println("Number out of range!");
            } catch (Exception e) {
                System.out.println("Invalid integer!");
                sc.nextLine();
            }
        }
        System.out.printf("%d,%03d%n", n / 1000, n % 1000);
    }
}`,
    explanationVi: ['Dùng `%03d` cho 3 chữ số cuối đảm bảo số như `1005` in đúng `1,005` chứ không bị thành `1,5`!']
  },
  {
    id: 't7-a5',
    tutorial: 7,
    activity: 'Activity 5',
    deliverable: 'PasswordStrength.java',
    title: 'Password Strength Scorer (1–6 Points)',
    promptEn: 'Score password strength: length 8..12 (+1) or >12 (+2), has uppercase (+1), lowercase (+1), digit (+1), symbol (+1). Rate: 1-2 weak, 3-4 medium, 5-6 strong.',
    memoryTipVi: 'Dùng 4 cờ boolean `hasUp, hasLow, hasDig, hasSym` duyệt 1 vòng qua từng `char c = pw.charAt(i)`, rồi cộng tổng điểm!',
    solutionCode: `import java.util.Scanner;

public class PasswordStrength {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a new password: ");
        String pw = sc.nextLine();

        int pts = 0;
        if (pw.length() > 12) pts += 2;
        else if (pw.length() >= 8) pts += 1;

        boolean up = false, low = false, dig = false, sym = false;
        for (int i = 0; i < pw.length(); i++) {
            char c = pw.charAt(i);
            if (c >= 'A' && c <= 'Z') up = true;
            else if (c >= 'a' && c <= 'z') low = true;
            else if (c >= '0' && c <= '9') dig = true;
            else sym = true;
        }
        if (up) pts++;
        if (low) pts++;
        if (dig) pts++;
        if (sym) pts++;

        String label = (pts <= 2) ? "weak" : (pts <= 4) ? "medium" : "strong";
        System.out.println("Strength: " + pts + " (" + label + ")");
    }
}`,
    explanationVi: ['Test `"peterX124%_beTTy"` (16 ký tự = 2đ + hoa + thường + số + ký hiệu = 6đ strong) khớp mẫu!']
  },

  // ==================== TUTORIAL 8 (4 activities) ====================
  {
    id: 't8-a1',
    tutorial: 8,
    activity: 'Activity 1',
    deliverable: 'EngVieDictionary.java',
    title: 'English–Vietnamese Dictionary (HashMap + Repeat Loop)',
    promptEn: 'Store words & meanings in Map<String, String> (HashMap). Prompt user for an English word, print meaning or "Meaning not found", then ask 1 (yes) / 2 (no) to continue.',
    memoryTipVi: 'Lặp `do { ... } while (choice == 1);` — nhớ `sc.nextLine();` sau `sc.nextInt()` khi đọc `choice`!',
    solutionCode: `import java.util.*;

public class EngVieDictionary {
    public static void main(String[] args) {
        Map<String, String> dict = new HashMap<>();
        dict.put("apple", "quả táo");
        dict.put("cat", "con mèo");
        dict.put("computer", "máy tính");

        Scanner sc = new Scanner(System.in);
        int choice;
        do {
            System.out.print("Enter an English word: ");
            String w = sc.nextLine().trim().toLowerCase();
            if (dict.containsKey(w)) System.out.println("Meaning: " + dict.get(w));
            else System.out.println("Meaning not found");

            System.out.print("Look up another word? (1=yes, 2=no): ");
            choice = sc.nextInt();
            sc.nextLine(); // clear newline!
        } while (choice == 1);
    }
}`,
    explanationVi: ['Chuyển key và input về `toLowerCase()` để tra từ không bị sai vì viết hoa/thường.']
  },
  {
    id: 't8-a2',
    tutorial: 8,
    activity: 'Activity 2',
    deliverable: 'BuildVocabulary.java',
    title: 'Extract Unique Case-Insensitive Vocabulary from File (Set)',
    promptEn: 'Read an English text file, split into words, ignore case, and print all unique words using a Set (HashSet/TreeSet).',
    memoryTipVi: 'Đọc từng dòng → `toLowerCase().split("[^a-z]+")` → bỏ vào `TreeSet<String>` để vừa loại trùng vừa xếp A–Z!',
    solutionCode: `import java.io.File;
import java.util.*;

public class BuildVocabulary {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(new File("paragraph.txt"));
        Set<String> vocab = new TreeSet<>();
        while (sc.hasNextLine()) {
            String[] words = sc.nextLine().toLowerCase().split("[^a-z]+");
            for (String w : words) {
                if (!w.isEmpty()) vocab.add(w);
            }
        }
        sc.close();
        for (String w : vocab) System.out.println(w);
    }
}`,
    explanationVi: ['`split("[^a-z]+")` tự loại luôn dấu chấm, dấu phẩy và khoảng trắng.']
  },
  {
    id: 't8-a3',
    tutorial: 8,
    activity: 'Activity 3',
    deliverable: 'ScoreChecker.java',
    title: 'Student Score Lookup (Map<String, Double>)',
    promptEn: 'Store student names and scores in Map<String, Double>, ask for a student name, and display their score or "Score not found".',
    memoryTipVi: 'Dùng Wrapper `Double` (không dùng `double`!) trong `Map<String, Double>` và kiểm tra `containsKey(name)`.',
    solutionCode: `import java.util.*;

public class ScoreChecker {
    public static void main(String[] args) {
        Map<String, Double> scores = new HashMap<>();
        scores.put("Alex", 8.5);
        scores.put("An", 9.0);
        scores.put("Binh", 7.25);

        Scanner sc = new Scanner(System.in);
        System.out.print("Enter student name: ");
        String name = sc.nextLine();
        if (scores.containsKey(name)) System.out.println("Score: " + scores.get(name));
        else System.out.println("Score not found");
    }
}`,
    explanationVi: ['Giống `EngVieDictionary` nhưng kiểu value là `Double` và chỉ tra 1 lần.']
  },
  {
    id: 't8-a4',
    tutorial: 8,
    activity: 'Activity 4',
    deliverable: 'ClassManager.java',
    title: 'Menu-Driven Class Manager (Map<String, List<String>>)',
    promptEn: 'Use Map<String, List<String>> with a menu: (1) Add student to a class, (2) Display all students in a class (or "Class not found").',
    memoryTipVi: 'Quy tắc vàng với `Map<K, List<V>>`: luôn `if (!map.containsKey(cls)) map.put(cls, new ArrayList<>());` rồi mới `.get(cls).add(st)`!',
    solutionCode: `import java.util.*;

public class ClassManager {
    public static void main(String[] args) {
        Map<String, List<String>> classes = new HashMap<>();
        Scanner sc = new Scanner(System.in);
        int opt = 0;
        while (opt != 3) {
            System.out.println("1. Add student  2. Display class  3. Quit");
            opt = sc.nextInt(); sc.nextLine();
            if (opt == 1) {
                System.out.print("Class name: "); String cls = sc.nextLine();
                System.out.print("Student name: "); String st = sc.nextLine();
                if (!classes.containsKey(cls)) classes.put(cls, new ArrayList<>());
                classes.get(cls).add(st);
            } else if (opt == 2) {
                System.out.print("Class name: "); String cls = sc.nextLine();
                if (!classes.containsKey(cls)) System.out.println("Class not found");
                else for (String s : classes.get(cls)) System.out.println("- " + s);
            }
        }
    }
}`,
    explanationVi: ['Bài mẫu kinh điển cực hay rơi vào câu Tự luận 40%!']
  },

  // ==================== TUTORIAL 9 (3 activities) ====================
  {
    id: 't9-a1',
    tutorial: 9,
    activity: 'Activity 1',
    deliverable: 'SelectionSortDemo.java',
    title: 'Selection Sort from Tutorial 9 Pseudocode (Output Array B)',
    promptEn: 'Implement static method selectionSort(int[] A) matching Tutorial 9 pseudocode: allocate array B of size |A|, find min index p in i..|A|-1, set B[i] = A[p] and A[p] = A[i], return B.',
    memoryTipVi: 'Điểm đặc biệt của mã giả T9: KHÔNG swap truyền thống mà gán `B[i] = A[p]; A[p] = A[i];` rồi `return B;`!',
    solutionCode: `import java.util.Arrays;

public class SelectionSortDemo {
    public static int[] selectionSort(int[] a) {
        int[] b = new int[a.length];
        for (int i = 0; i < a.length; i++) {
            int p = i;
            for (int j = i + 1; j < a.length; j++) {
                if (a[j] < a[p]) p = j;
            }
            b[i] = a[p];
            a[p] = a[i];
        }
        return b;
    }

    public static void main(String[] args) {
        int[] a = {53, 65, 57, 19, 91, 89};
        System.out.println(Arrays.toString(selectionSort(a)));
    }
}`,
    explanationVi: ['Dịch thẳng 1-1 từ 12 dòng mã giả trong Tutorial 9 trang 1!']
  },
  {
    id: 't9-a2',
    tutorial: 9,
    activity: 'Activity 2',
    deliverable: 'BinarySearchDemo.java',
    title: 'Recursive Binary Search from Pseudocode',
    promptEn: 'Implement static int binarySearch(int[] A, int k, int low, int high) from Tutorial 9 pseudocode and test it in main.',
    memoryTipVi: '4 dòng nhớ trong 3 giây: `if (high < low) return -1;` → `mid = (low + high) / 2` → `==` trả `mid`, `>` gọi `(low, mid-1)`, `<` gọi `(mid+1, high)`.',
    solutionCode: `public class BinarySearchDemo {
    public static int binarySearch(int[] a, int k, int low, int high) {
        if (high < low) return -1;
        int mid = (low + high) / 2;
        if (a[mid] == k) return mid;
        else if (a[mid] > k) return binarySearch(a, k, low, mid - 1);
        else return binarySearch(a, k, mid + 1, high);
    }

    public static void main(String[] args) {
        int[] sorted = {5, 19, 31, 42, 47, 50, 53, 57, 64, 65, 89, 91};
        System.out.println("Index of 42: " + binarySearch(sorted, 42, 0, sorted.length - 1)); // 3
    }
}`,
    explanationVi: ['Mảng truyền vào BẮT BUỘC đã sắp tăng dần và gọi ban đầu với `low = 0, high = sorted.length - 1`.']
  },
  {
    id: 't9-a3',
    tutorial: 9,
    activity: 'Activity 3',
    deliverable: 'ArrayIntersectionDemo.java',
    title: 'Intersection of Two Finite Sets (Intersect)',
    promptEn: 'Implement static Set<Integer> intersect(Set<Integer> A, Set<Integer> B): swap A and B if |A| > |B|, then add every x in A that belongs to B into C.',
    memoryTipVi: 'Hoán đổi để `A` là tập nhỏ hơn, rồi `for (int x : a) if (b.contains(x)) c.add(x);`.',
    solutionCode: `import java.util.*;

public class ArrayIntersectionDemo {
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

    public static void main(String[] args) {
        Set<Integer> a = new HashSet<>(Arrays.asList(1, 3, 5, 7, 9));
        Set<Integer> b = new HashSet<>(Arrays.asList(2, 3, 5, 8));
        System.out.println("Intersection: " + intersect(a, b)); // [3, 5]
    }
}`,
    explanationVi: ['`b.contains(x)` trên `HashSet` rất nhanh nên duyệt trên tập nhỏ tối ưu hóa thời gian chạy.']
  },

  // ==================== TUTORIAL 10 (5 activities) ====================
  {
    id: 't10-a1',
    tutorial: 10,
    activity: 'Activity 1',
    deliverable: 'BasicFileIO.java',
    title: 'Write "Hello, World!" to hello.txt & Read Back',
    promptEn: 'Open hello.txt, store "Hello, World!", close it, reopen the same file, read the message into a String, and print it.',
    memoryTipVi: 'Ghi: `PrintWriter` → `println` → `close()` (QUÊN close là đọc ra rỗng!). Đọc: `Scanner(new File("hello.txt"))` → `nextLine()` → `close()`.',
    solutionCode: `import java.io.*;
import java.util.Scanner;

public class BasicFileIO {
    public static void main(String[] args) throws FileNotFoundException {
        PrintWriter pw = new PrintWriter("hello.txt");
        pw.println("Hello, World!");
        pw.close();

        Scanner sc = new Scanner(new File("hello.txt"));
        String msg = sc.nextLine();
        sc.close();
        System.out.println(msg);
    }
}`,
    explanationVi: ['File được tạo tự động ngay tại thư mục gốc của project (working directory).']
  },
  {
    id: 't10-a2',
    tutorial: 10,
    activity: 'Activity 2',
    deliverable: 'RemoveBlanks.java',
    title: 'Remove Blank Lines from input.txt to output.txt',
    promptEn: 'Read input.txt, remove any blank lines, and write the non-blank lines to output.txt.',
    memoryTipVi: 'Điều kiện lọc dòng có chữ chuẩn nhất: `if (!line.trim().isEmpty()) pw.println(line);`.',
    solutionCode: `import java.io.*;
import java.util.Scanner;

public class RemoveBlanks {
    public static void main(String[] args) throws FileNotFoundException {
        Scanner sc = new Scanner(new File("input.txt"));
        PrintWriter pw = new PrintWriter("output.txt");
        while (sc.hasNextLine()) {
            String line = sc.nextLine();
            if (!line.trim().isEmpty()) {
                pw.println(line);
            }
        }
        sc.close();
        pw.close();
    }
}`,
    explanationVi: ['`.trim().isEmpty()` xử lý cả dòng trống hoàn toàn lẫn dòng chỉ gồm khoảng trắng/tab.']
  },
  {
    id: 't10-a3',
    tutorial: 10,
    activity: 'Activity 3 & T11 Act 2',
    deliverable: 'SaveObject.java',
    title: 'Serialize ArrayList<String> to data.bin (ObjectOutputStream)',
    promptEn: 'Create an ArrayList<String>, add 3 Strings, and write the ArrayList object to data.bin using ObjectOutputStream.',
    memoryTipVi: 'Công thức 3 dòng: `ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream("data.bin")); oos.writeObject(list); oos.close();`.',
    solutionCode: `import java.io.*;
import java.util.ArrayList;

public class SaveObject {
    public static void main(String[] args) throws IOException {
        ArrayList<String> list = new ArrayList<>();
        list.add("Java");
        list.add("Programming 1");
        list.add("HANU FIT");

        ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream("data.bin"));
        oos.writeObject(list);
        oos.close();
    }
}`,
    explanationVi: ['Trùng với Tutorial 11 Activity 2 — cực kỳ dễ ra trong phần File I/O tự luận!']
  },
  {
    id: 't10-a4',
    tutorial: 10,
    activity: 'Activity 4 & T11 Act 3',
    deliverable: 'LoadObject.java',
    title: 'Deserialize ArrayList<String> from data.bin (ObjectInputStream)',
    promptEn: 'Use ObjectInputStream to load the ArrayList<String> from data.bin and display all Strings on screen.',
    memoryTipVi: 'KHÔNG BAO GIỜ QUÊN ÉP KIỂU: `(ArrayList<String>) ois.readObject()`!',
    solutionCode: `import java.io.*;
import java.util.ArrayList;

public class LoadObject {
    @SuppressWarnings("unchecked")
    public static void main(String[] args) throws Exception {
        ObjectInputStream ois = new ObjectInputStream(new FileInputStream("data.bin"));
        ArrayList<String> list = (ArrayList<String>) ois.readObject();
        ois.close();
        for (String s : list) System.out.println(s);
    }
}`,
    explanationVi: ['Trùng với Tutorial 11 Activity 3. `readObject()` ném `ClassNotFoundException` và `IOException`.']
  },
  {
    id: 't10-a5',
    tutorial: 10,
    activity: 'Activity 5',
    deliverable: 'LineNumbers.java',
    title: 'Prefix Each Line of mary.txt with Line Numbers',
    promptEn: 'Read mary.txt and write each line to mary2.txt preceded by "1. ", "2. ", etc.',
    memoryTipVi: 'Biến đếm `int no = 1;` tăng `no++` sau mỗi `pw.println(no + ". " + sc.nextLine());`.',
    solutionCode: `import java.io.*;
import java.util.Scanner;

public class LineNumbers {
    public static void main(String[] args) throws FileNotFoundException {
        Scanner sc = new Scanner(new File("mary.txt"));
        PrintWriter pw = new PrintWriter("mary2.txt");
        int lineNo = 1;
        while (sc.hasNextLine()) {
            pw.println(lineNo + ". " + sc.nextLine());
            lineNo++;
        }
        sc.close();
        pw.close();
    }
}`,
    explanationVi: ['Đảm bảo đóng đủ `sc.close()` và `pw.close()`.']
  },

  // ==================== TUTORIAL 11 (1 new + Save/Load above) ====================
  {
    id: 't11-a1',
    tutorial: 11,
    activity: 'Activity 1',
    deliverable: 'MenuDriven.java',
    title: 'Modular Menu-Driven Console Program',
    promptEn: 'Build a modular console menu with 5 options ([1] Add, [2] List, [3] Edit, [4] Remove, [5] Quit) repeating until user chooses 5; each option invokes a method.',
    memoryTipVi: 'Khung menu chuẩn: `while (choice != 5)` + `switch (choice)` gọi hàm riêng + `sc.nextLine();` xả `\\n` sau `nextInt()`!',
    solutionCode: `import java.util.Scanner;

public class MenuDriven {
    public static void addItem()    { System.out.println("Adding a new item..."); }
    public static void listItems()  { System.out.println("Listing all items..."); }
    public static void editItem()   { System.out.println("Editing an item..."); }
    public static void removeItem() { System.out.println("Removing an item..."); }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = 0;
        while (n != 5) {
            System.out.println("[1] Add item\\n[2] Item list\\n[3] Edit an item\\n[4] Remove an item\\n[5] Quit");
            System.out.print("Choose an option: ");
            n = sc.nextInt();
            sc.nextLine(); // clear newline in input buffer
            switch (n) {
                case 1: addItem(); break;
                case 2: listItems(); break;
                case 3: editItem(); break;
                case 4: removeItem(); break;
                case 5: System.out.println("Goodbye!"); break;
                default: System.out.println("Invalid option!");
            }
        }
    }
}`,
    explanationVi: ['Kiến trúc mỗi nhánh gọi 1 phương thức riêng gọi là chương trình mô-đun (**modular program**).']
  },

  // ==================== TUTORIAL 12 (5 activities) ====================
  {
    id: 't12-a1',
    tutorial: 12,
    activity: 'Activity 1',
    deliverable: 'BlankWindow.java + BlankPanel.java',
    title: 'Centered JFrame Fitted to 480x360 Custom JPanel',
    promptEn: 'Create a custom JPanel with preferred size 480x360, add it to a JFrame, fit window using pack(), and center on screen.',
    memoryTipVi: 'Trong constructor `JPanel` gọi `setPreferredSize(new Dimension(480, 360))`; trong `JFrame` gọi `pack()` TRƯỚC `setLocationRelativeTo(null)`!',
    solutionCode: `import javax.swing.*;
import java.awt.*;

public class BlankPanel extends JPanel {
    public BlankPanel() {
        setPreferredSize(new Dimension(480, 360));
    }

    public static void main(String[] args) {
        JFrame f = new JFrame("Blank Window");
        f.add(new BlankPanel(), BorderLayout.CENTER);
        f.pack();
        f.setLocationRelativeTo(null);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        f.setVisible(true);
    }
}`,
    explanationVi: ['`pack()` tự động tính kích thước cửa sổ vừa khít với vùng nội dung `480x360` của panel.']
  },
  {
    id: 't12-a2',
    tutorial: 12,
    activity: 'Activity 2',
    deliverable: 'RedCrossDemo.java + RedCrossPanel.java',
    title: 'White Plus Sign on a 450x450 Red Circle',
    promptEn: 'Draw a 450x450 filled red circle touching panel borders and a centered white plus sign (vertical 110x300, horizontal 300x110).',
    memoryTipVi: 'Công thức căn giữa hình `(W, H)` trong khung `450`: `x = (450 - W) / 2`, `y = (450 - H) / 2`. Vẽ nền đỏ TRƯỚC, dấu cộng trắng SAU!',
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
}`,
    explanationVi: ['Thanh dọc: `(170, 75, 110, 300)`; thanh ngang: `(75, 170, 300, 110)`.']
  },
  {
    id: 't12-a3',
    tutorial: 12,
    activity: 'Activity 3',
    deliverable: 'PokemonTrainer.java + PokemonTrainerPanel.java',
    title: 'Display Image Centered in Window (ImageIO)',
    promptEn: 'Load pokemon_trainer.png using ImageIO.read() into a BufferedImage and draw it centered on the panel.',
    memoryTipVi: 'Căn giữa ảnh trong panel: `x = (getWidth() - img.getWidth()) / 2`, `y = (getHeight() - img.getHeight()) / 2`.',
    solutionCode: `import javax.imageio.ImageIO;
import javax.swing.*;
import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.File;

public class PokemonTrainerPanel extends JPanel {
    private BufferedImage img;

    public PokemonTrainerPanel() throws Exception {
        img = ImageIO.read(new File("pokemon_trainer.png"));
        setPreferredSize(new Dimension(480, 360));
    }

    @Override
    public void paintComponent(Graphics g) {
        g.clearRect(0, 0, getWidth(), getHeight());
        int x = (getWidth() - img.getWidth()) / 2;
        int y = (getHeight() - img.getHeight()) / 2;
        g.drawImage(img, x, y, null);
    }
}`,
    explanationVi: ['Đọc ảnh 1 lần trong constructor (không đọc trong `paintComponent` để tránh chậm I/O!).']
  },
  {
    id: 't12-a4',
    tutorial: 12,
    activity: 'Activity 4 (Optional)',
    deliverable: 'WalkingAnimation.java + WalkingAnimationPanel.java',
    title: '3-Frame Sprite Walking Animation (getSubimage)',
    promptEn: 'sprites.png (396x244) has 3 equal horizontal frames (132x244 each). Animate walking at ~3 FPS using getSubimage(), repaint(), and Thread.sleep().',
    memoryTipVi: 'Cắt khung thứ `k`: `sheet.getSubimage(k * 132, 0, 132, 244)`; xoay vòng `k = (k + 1) % 3` mỗi `Thread.sleep(333)`!',
    solutionCode: `import javax.imageio.ImageIO;
import javax.swing.*;
import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.File;

public class WalkingAnimationPanel extends JPanel {
    private BufferedImage[] frames = new BufferedImage[3];
    private int idx = 0;

    public WalkingAnimationPanel() throws Exception {
        BufferedImage sheet = ImageIO.read(new File("sprites.png"));
        for (int i = 0; i < 3; i++) frames[i] = sheet.getSubimage(i * 132, 0, 132, 244);
        setPreferredSize(new Dimension(300, 300));
    }

    public void nextFrame() {
        idx = (idx + 1) % 3;
        repaint();
    }

    @Override
    public void paintComponent(Graphics g) {
        g.clearRect(0, 0, getWidth(), getHeight());
        g.drawImage(frames[idx], 84, 28, null);
    }
}
// In main loop: while (true) { panel.nextFrame(); Thread.sleep(333); }`,
    explanationVi: ['`396 / 3 = 132`; 3 khung hình/giây ≈ nghỉ `1000 / 3 = 333 ms`.']
  },
  {
    id: 't12-a5',
    tutorial: 12,
    activity: 'Activity 5 (Optional)',
    deliverable: 'BouncingBall.java + BouncingBallPanel.java',
    title: 'Horizontal Bouncing Red Ball',
    promptEn: 'Animate a red ball bouncing horizontally between the left and right edges of a JPanel, reversing direction upon hitting either edge.',
    memoryTipVi: 'Đụng biên trái `x <= 0` HOẶC biên phải `x + size >= getWidth()` → đảo hướng `dx = -dx;`!',
    solutionCode: `import javax.swing.*;
import java.awt.*;

public class BouncingBallPanel extends JPanel {
    private int x = 50, y = 150, size = 40, dx = 5;

    public BouncingBallPanel() {
        setPreferredSize(new Dimension(480, 360));
    }

    public void step() {
        x += dx;
        if (x <= 0 || x + size >= getWidth()) {
            dx = -dx;
        }
        repaint();
    }

    @Override
    public void paintComponent(Graphics g) {
        g.clearRect(0, 0, getWidth(), getHeight());
        g.setColor(Color.RED);
        g.fillOval(x, y, size, size);
    }
}
// In main loop: while (true) { panel.step(); Thread.sleep(16); }`,
    explanationVi: ['Biên phải tính bằng `x + size >= getWidth()` (tính cả đường kính quả bóng chứ không chỉ tọa độ góc trái `x`!).']
  }
];
