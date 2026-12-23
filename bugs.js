const bugs = [
    {
        id: "max",
        name: "Find the largest number",
        level: "BEGINNER",
        intro: "Goal: find the largest number in a list. This version starts with the wrong value.",
        hint: "What if every number in the list is smaller than zero?",
        prompt: "Enter numbers separated by commas.",
        sample: "5, 2, 9, 1",
        explain: "The program starts largest at 0. If all inputs are negative, it incorrectly keeps 0. A better approach is to start with the first item in a non-empty list.",
        note: "Try: -8, -3, -10. A good maximum-finding program should return -3.",
        code: {
            Python: "numbers = [5, 2, 9, 1]\nlargest = 0  # BUG!\nfor n in numbers:\n    if n > largest:\n        largest = n\nprint(largest)",
            C: "#include <stdio.h>\nint main(void) {\n    int a[] = {5, 2, 9, 1};\n    int largest = 0; // BUG!\n    for (int i = 0; i < 4; i++) {\n        if (a[i] > largest) largest = a[i];\n    }\n    printf(\"%d\", largest);\n    return 0;\n}",
            Java: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {5, 2, 9, 1};\n        int largest = 0; // BUG!\n        for (int n : a) {\n            if (n > largest) largest = n;\n        }\n        System.out.println(largest);\n    }\n}"
        },
        run: (a) => {
            if (!a.length || a.some(Number.isNaN)) return {
                actual: "Invalid input",
                expected: "A non-empty list of numbers",
                ok: false
            };

            const actual = Math.max(0, ...a),
                expected = Math.max(...a);

            return {
                actual,
                expected,
                ok: actual === expected
            };
        }
    },

    {
        id: "even",
        name: "Check even or odd",
        level: "BEGINNER",
        intro: "Goal: tell whether a number is even or odd. Look carefully at the comparison.",
        hint: "The remainder after dividing by 2 should be exactly zero for an even number.",
        prompt: "Enter one whole number.",
        sample: "7",
        explain: "The buggy condition checks whether number % 2 equals 1 and then prints Even. That reverses the labels for odd and even numbers.",
        note: "Try both 8 and 7. Test more than one input before deciding a program works.",
        code: {
            Python: "number = 7\nif number % 2 == 1:  # BUG!\n    print(\"Even\")\nelse:\n    print(\"Odd\")",
            C: "#include <stdio.h>\nint main(void) {\n    int number = 7;\n    if (number % 2 == 1) { // BUG!\n        printf(\"Even\");\n    } else {\n        printf(\"Odd\");\n    }\n    return 0;\n}",
            Java: "public class Main {\n    public static void main(String[] args) {\n        int number = 7;\n        if (number % 2 == 1) { // BUG!\n            System.out.println(\"Even\");\n        } else {\n            System.out.println(\"Odd\");\n        }\n    }\n}"
        },
        run: (a) => {
            if (a.length !== 1 || !Number.isInteger(a[0])) return {
                actual: "Invalid input",
                expected: "One whole number",
                ok: false
            };

            return {
                actual: a[0] % 2 === 1 ? "Even" : "Odd",
                expected: a[0] % 2 === 0 ? "Even" : "Odd",
                ok: false
            };
        }
    },

    {
        id: "count",
        name: "Count positive numbers",
        level: "BEGINNER",
        intro: "Goal: count numbers greater than zero. The loop is fine, but the condition is too broad.",
        hint: "Zero is neither positive nor negative. Should it increase the count?",
        prompt: "Enter numbers separated by commas.",
        sample: "-2, 0, 4, 7",
        explain: "The buggy condition uses n >= 0, so zero is counted as positive. Use n > 0 instead.",
        note: "Try a list containing only zero to check the boundary.",
        code: {
            Python: "numbers = [-2, 0, 4, 7]\ncount = 0\nfor n in numbers:\n    if n >= 0:  # BUG!\n        count += 1\nprint(count)",
            C: "#include <stdio.h>\nint main(void) {\n    int a[] = {-2, 0, 4, 7}, count = 0;\n    for (int i = 0; i < 4; i++) {\n        if (a[i] >= 0) count++; // BUG!\n    }\n    printf(\"%d\", count);\n    return 0;\n}",
            Java: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {-2, 0, 4, 7};\n        int count = 0;\n        for (int n : a) if (n >= 0) count++; // BUG!\n        System.out.println(count);\n    }\n}"
        },
        run: (a) => {
            if (!a.length || a.some(Number.isNaN)) return {
                actual: "Invalid input",
                expected: "A list of numbers",
                ok: false
            };

            return {
                actual: a.filter(n => n >= 0).length,
                expected: a.filter(n => n > 0).length,
                ok: false
            };
        }
    },

    {
        id: "pal",
        name: "Palindrome checker",
        level: "BEGINNER",
        intro: "A palindrome reads the same forwards and backwards, such as level or radar.",
        hint: "Compare the original word with its reversed version. Check that the comparison is not accidentally case-sensitive.",
        prompt: "Enter one word.",
        sample: "Level",
        explain: "This version compares the word exactly as typed. 'Level' and 'leveL' are the same word ignoring case, but the program treats uppercase and lowercase as different. Convert to lowercase first.",
        note: "Try Level, radar and apple.",
        code: {
            Python: "word = \"Level\"\nreverse = word[::-1]\nif word == reverse:  # BUG!\n    print(\"Palindrome\")\nelse:\n    print(\"Not palindrome\")",
            C: "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char word[] = \"Level\";\n    int same = 1;\n    int len = strlen(word);\n    for (int i = 0; i < len / 2; i++)\n        if (word[i] != word[len-i-1]) same = 0; // BUG: case\n    printf(same ? \"Palindrome\" : \"Not palindrome\");\n    return 0;\n}",
            Java: "public class Main {\n    public static void main(String[] args) {\n        String word = \"Level\";\n        String reverse = new StringBuilder(word).reverse().toString();\n        System.out.println(word.equals(reverse) ? \"Palindrome\" : \"Not palindrome\"); // BUG!\n    }\n}"
        },
        run: (a) => {
            const w = a.join("").trim();

            if (!w) return {
                actual: "Invalid input",
                expected: "A word",
                ok: false
            };

            const actual = w === w.split("").reverse().join(""),
                expected = w.toLowerCase() === w.toLowerCase().split("").reverse().join("");

            return {
                actual: actual ? "Palindrome" : "Not palindrome",
                expected: expected ? "Palindrome" : "Not palindrome",
                ok: actual === expected
            };
        }
    },

    {
        id: "vowels",
        name: "Count the vowels",
        level: "BEGINNER",
        intro: "Count a, e, i, o and u in a word. This code forgets that capital letters can also be vowels.",
        hint: "What happens when the input contains A instead of a?",
        prompt: "Enter a word or short sentence.",
        sample: "Education",
        explain: "The program checks only lowercase vowels. Convert each character to lowercase before checking, or include uppercase vowels too.",
        note: "Try Education and EDUCATION. Both should give the same vowel count.",
        code: {
            Python: "word = \"Education\"\ncount = 0\nfor ch in word:\n    if ch in \"aeiou\":  # BUG!\n        count += 1\nprint(count)",
            C: "#include <stdio.h>\nint main(void) {\n    char word[] = \"Education\";\n    int count = 0;\n    for (int i = 0; word[i] != '\\0'; i++)\n        if (word[i]=='a'||word[i]=='e'||word[i]=='i'||word[i]=='o'||word[i]=='u') count++; // BUG!\n    printf(\"%d\", count);\n    return 0;\n}",
            Java: "public class Main {\n    public static void main(String[] args) {\n        String word = \"Education\";\n        int count = 0;\n        for (char ch : word.toCharArray()) {\n            if (\"aeiou\".indexOf(ch) >= 0) count++; // BUG!\n        }\n        System.out.println(count);\n    }\n}"
        },
        run: (a) => {
            const s = a.join("");

            if (!s) return {
                actual: "Invalid input",
                expected: "A word or sentence",
                ok: false
            };

            const actual = [...s].filter(c => "aeiou".includes(c)).length,
                expected = [...s.toLowerCase()].filter(c => "aeiou".includes(c)).length;

            return {
                actual,
                expected,
                ok: actual === expected
            };
        }
    },

    {
        id: "second",
        name: "Find the second largest",
        level: "INTERMEDIATE",
        intro: "Find the second-largest distinct number. This version can accidentally choose the same number twice.",
        hint: "Try a list where the largest value appears more than once.",
        prompt: "Enter numbers separated by commas.",
        sample: "9, 9, 7, 4",
        explain: "The second-largest value must be strictly smaller than the largest. Skip values equal to largest when updating second.",
        note: "Try 9, 9, 7, 4. The second-largest distinct value is 7.",
        code: {
            Python: "numbers = [9, 9, 7, 4]\nlargest = max(numbers)\nsecond = largest  # BUG!\nfor n in numbers:\n    if n > second and n != largest:\n        second = n\nprint(second)",
            C: "#include <stdio.h>\nint main(void) {\n    int a[] = {9, 9, 7, 4};\n    int largest = a[0], second = a[0]; // BUG!\n    for (int i = 0; i < 4; i++) {\n        if (a[i] > largest) { second = largest; largest = a[i]; }\n        else if (a[i] > second) second = a[i];\n    }\n    printf(\"%d\", second);\n    return 0;\n}",
            Java: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {9, 9, 7, 4};\n        int largest = a[0], second = a[0]; // BUG!\n        for (int n : a) {\n            if (n > largest) { second = largest; largest = n; }\n            else if (n > second) second = n;\n        }\n        System.out.println(second);\n    }\n}"
        },
        run: (a) => {
            const distinct = [...new Set(a)].sort((x, y) => y - x);

            if (a.length < 2 || distinct.length < 2 || a.some(Number.isNaN)) return {
                actual: "No valid second-largest value",
                expected: "At least two distinct numbers",
                ok: false
            };

            const largest = Math.max(...a);

            return {
                actual: largest,
                expected: distinct[1],
                ok: false
            };
        }
    },

    {
        id: "average",
        name: "Calculate an average",
        level: "INTERMEDIATE",
        intro: "Average = total divided by how many values there are. Watch out for integer division in C and Java.",
        hint: "Try values whose average is not a whole number, such as 2 and 3.",
        prompt: "Enter numbers separated by commas.",
        sample: "2, 3",
        explain: "In C and Java, dividing two integers can drop the decimal part. Convert one value to a decimal type before dividing. Python's / operator returns a decimal result.",
        note: "The correct average of 2 and 3 is 2.5.",
        code: {
            Python: "numbers = [2, 3]\ntotal = sum(numbers)\naverage = total // len(numbers)  # BUG!\nprint(average)",
            C: "#include <stdio.h>\nint main(void) {\n    int total = 2 + 3;\n    int average = total / 2; // BUG!\n    printf(\"%d\", average);\n    return 0;\n}",
            Java: "public class Main {\n    public static void main(String[] args) {\n        int total = 2 + 3;\n        int average = total / 2; // BUG!\n        System.out.println(average);\n    }\n}"
        },
        run: (a) => {
            if (!a.length || a.some(Number.isNaN)) return {
                actual: "Invalid input",
                expected: "A list of numbers",
                ok: false
            };

            const total = a.reduce((x, y) => x + y, 0);

            return {
                actual: Math.trunc(total / a.length),
                expected: total / a.length,
                ok: Math.trunc(total / a.length) === total / a.length
            };
        }
    },

    {
        id: "range",
        name: "Loop through every item",
        level: "BEGINNER",
        intro: "A loop can visit every item in a list. This one stops one item too early.",
        hint: "If a list has 4 items, its indexes are 0, 1, 2 and 3. What should the loop condition be?",
        prompt: "Enter numbers separated by commas.",
        sample: "4, 6, 8, 10",
        explain: "The condition i < length - 1 skips the last item. Use i < length so the final valid index is included.",
        note: "Try a list with just one item. It should still visit that item.",
        code: {
            Python: "numbers = [4, 6, 8, 10]\nfor i in range(len(numbers) - 1):  # BUG!\n    print(numbers[i])",
            C: "#include <stdio.h>\nint main(void) {\n    int a[] = {4, 6, 8, 10};\n    for (int i = 0; i < 3; i++) { // BUG!\n        printf(\"%d \", a[i]);\n    }\n    return 0;\n}",
            Java: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {4, 6, 8, 10};\n        for (int i = 0; i < a.length - 1; i++) { // BUG!\n            System.out.println(a[i]);\n        }\n    }\n}"
        },
        run: (a) => {
            if (!a.length || a.some(Number.isNaN)) return {
                actual: "Invalid input",
                expected: "A list of numbers",
                ok: false
            };

            return {
                actual: a.slice(0, -1).join(", "),
                expected: a.join(", "),
                ok: a.length <= 1
            };
        }
    },

    {
        id: "zero",
        name: "Handle an empty list",
        level: "INTERMEDIATE",
        intro: "Before finding an average, make sure the list has at least one value.",
        hint: "What is the length of an empty list? Can you divide by that number?",
        prompt: "Enter numbers separated by commas, or type empty.",
        sample: "empty",
        explain: "The program divides by the number of items without checking whether the list is empty. That can cause a division-by-zero error or an invalid result. Check the length first.",
        note: "A good program should handle unusual inputs, not just the example it was first tested with.",
        code: {
            Python: "numbers = []\naverage = sum(numbers) / len(numbers)  # BUG!\nprint(average)",
            C: "#include <stdio.h>\nint main(void) {\n    int count = 0, total = 0;\n    float average = (float) total / count; // BUG!\n    printf(\"%.1f\", average);\n    return 0;\n}",
            Java: "public class Main {\n    public static void main(String[] args) {\n        int[] numbers = {};\n        int total = 0;\n        double average = (double) total / numbers.length; // BUG!\n        System.out.println(average);\n    }\n}"
        },
        run: (a) => {
            if (!a.length) return {
                actual: "Error / undefined result",
                expected: "Show a message such as 'No values to average'",
                ok: false
            };

            const avg = a.reduce((x, y) => x + y, 0) / a.length;

            return {
                actual: avg,
                expected: avg,
                ok: true
            };
        }
    }
];

let active = 0;
const lang = document.getElementById("language"),
    sel = document.getElementById("bugSelect");

function load() {
    sel.innerHTML = bugs.map((b, i) => `<option value="${i}">${b.name}</option>`).join("");
}

function render() {
    const b = bugs[active];

    document.getElementById("bugCode").textContent = b.code[lang.value];
    document.getElementById("difficulty").textContent = b.level;
    document.getElementById("bugIntro").textContent = b.intro;
    document.getElementById("hintText").textContent = "";
    document.getElementById("explanation").hidden = true;
    document.getElementById("explanation").textContent = "";
    document.getElementById("testPrompt").textContent = b.prompt;
    document.getElementById("testInput").value = b.sample;
    document.getElementById("testResult").textContent = "Run a test to compare the program's result with the expected result.";
    document.getElementById("learningNote").textContent = b.note;
}

function parseInput() {
    const raw = document.getElementById("testInput").value.trim();

    if (active === 3 || active === 4) {
        return [raw];
    }

    if (active === 8 && raw.toLowerCase() === "empty") return [];

    if (!raw) return [];

    return raw.split(",").map(x => Number(x.trim()));
}

lang.onchange = render;

sel.onchange = () => {
    active = Number(sel.value);
    render();
};

document.getElementById("hintBtn").onclick = () => {
    document.getElementById("hintText").textContent = "Hint: " + bugs[active].hint;
};

document.getElementById("revealBtn").onclick = () => {
    const e = document.getElementById("explanation");

    e.hidden = false;
    e.textContent = bugs[active].explain;
};

document.getElementById("sampleBtn").onclick = () => {
    document.getElementById("testInput").value = bugs[active].sample;
};

document.getElementById("runTest").onclick = () => {
    const b = bugs[active],
        r = b.run(parseInput()),
        el = document.getElementById("testResult");

    el.className = "result " + (r.ok ? "good" : "bad");

    el.innerHTML = `<b>Program output:</b> ${CRX.escape(r.actual)}<br><b>Expected:</b> ${CRX.escape(r.expected)}<br><b>${r.ok ? "This test passes." : "This test exposes a problem (or needs a clearer edge-case check)."}</b>`;
};

load();
render();
