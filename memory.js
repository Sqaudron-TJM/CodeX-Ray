const examples = [
    {
        id: "variables",
        name: "Changing a variable",
        concept: "Variables",
        intro: "A variable is like a labelled box. When a new value is assigned, the box now holds the new value.",
        take: "Remember: = means 'store this value'. It does not mean 'is equal to' in the maths sense.",
        code: {
            Python: "score = 10\nscore = score + 5\nprint(score)",
            C: "#include <stdio.h>\nint main(void) {\n    int score = 10;\n    score = score + 5;\n    printf(\"%d\", score);\n    return 0;\n}",
            Java: "public class Main {\n    public static void main(String[] args) {\n        int score = 10;\n        score = score + 5;\n        System.out.println(score);\n    }\n}"
        },
        steps: [
            [
                "CREATE score",
                "A box named score is created and stores 10.",
                { score: "10" }
            ],
            [
                "UPDATE score",
                "score + 5 means 10 + 5. The old value is replaced.",
                { score: "15" }
            ],
            [
                "PRINT",
                "The program displays the value stored in score.",
                { score: "15", Output: "15" }
            ]
        ]
    },

    {
        id: "swap",
        name: "Swapping two values",
        concept: "Temporary variable",
        intro: "A temporary variable is a spare box. It helps us swap two values without losing either one.",
        take: "A temporary variable saves one value while the other box is being updated.",
        code: {
            Python: "a = 3\nb = 8\ntemp = a\na = b\nb = temp\nprint(a, b)",
            C: "#include <stdio.h>\nint main(void) {\n    int a = 3, b = 8, temp;\n    temp = a;\n    a = b;\n    b = temp;\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
            Java: "public class Main {\n    public static void main(String[] args) {\n        int a = 3, b = 8, temp;\n        temp = a;\n        a = b;\n        b = temp;\n        System.out.println(a + \" \" + b);\n    }\n}"
        },
        steps: [
            [
                "START",
                "Two variables begin with different values.",
                { a: "3", b: "8" }
            ],
            [
                "SAVE a",
                "Copy the value of a into temp before changing a.",
                { a: "3", b: "8", temp: "3" }
            ],
            [
                "COPY b TO a",
                "a now receives the value stored in b.",
                { a: "8", b: "8", temp: "3" }
            ],
            [
                "COPY temp TO b",
                "b receives the saved value. The swap is complete.",
                { a: "8", b: "3", temp: "3", Output: "8 3" }
            ]
        ]
    },

    {
        id: "condition",
        name: "Making a decision",
        concept: "If / else",
        intro: "A condition is a question with a True or False answer. The program chooses which block to run.",
        take: "The if block runs only when its condition is True. Otherwise, else runs.",
        code: {
            Python: "temperature = 32\nif temperature > 30:\n    print(\"Hot day\")\nelse:\n    print(\"Nice day\")",
            C: "#include <stdio.h>\nint main(void) {\n    int temperature = 32;\n    if (temperature > 30) {\n        printf(\"Hot day\");\n    } else {\n        printf(\"Nice day\");\n    }\n    return 0;\n}",
            Java: "public class Main {\n    public static void main(String[] args) {\n        int temperature = 32;\n        if (temperature > 30) {\n            System.out.println(\"Hot day\");\n        } else {\n            System.out.println(\"Nice day\");\n        }\n    }\n}"
        },
        steps: [
            [
                "SET VALUE",
                "temperature stores 32.",
                { temperature: "32" }
            ],
            [
                "CHECK CONDITION",
                "Is 32 greater than 30? Yes, so the condition is True.",
                { temperature: "32", Condition: "True" }
            ],
            [
                "RUN IF BLOCK",
                "The program prints Hot day. The else block is skipped.",
                { temperature: "32", Condition: "True", Output: "Hot day" }
            ]
        ]
    },

    {
        id: "loop",
        name: "Counting with a loop",
        concept: "Loops",
        intro: "A loop repeats instructions. This example counts from 1 to 3.",
        take: "A loop needs a starting point, a condition and a change that eventually stops it.",
        code: {
            Python: "for number in range(1, 4):\n    print(number)",
            C: "#include <stdio.h>\nint main(void) {\n    for (int number = 1; number <= 3; number++) {\n        printf(\"%d\\\\n\", number);\n    }\n    return 0;\n}",
            Java: "public class Main {\n    public static void main(String[] args) {\n        for (int number = 1; number <= 3; number++) {\n            System.out.println(number);\n        }\n    }\n}"
        },
        steps: [
            [
                "FIRST ROUND",
                "number starts at 1. The condition allows the loop to run.",
                { number: "1", Output: "1" }
            ],
            [
                "SECOND ROUND",
                "number increases by 1 and becomes 2.",
                { number: "2", Output: "1, 2" }
            ],
            [
                "THIRD ROUND",
                "number becomes 3. The loop runs once more.",
                { number: "3", Output: "1, 2, 3" }
            ],
            [
                "STOP",
                "number becomes 4. The condition number <= 3 is False.",
                { number: "4", Output: "1, 2, 3", Loop: "Finished" }
            ]
        ]
    },

    {
        id: "array",
        name: "Adding array values",
        concept: "Arrays / lists",
        intro: "An array (or Python list) stores several values under one name. Each value has a position called an index.",
        take: "In Python, C and Java, the first array position is index 0.",
        code: {
            Python: "marks = [70, 80, 90]\ntotal = 0\nfor mark in marks:\n    total = total + mark\nprint(total)",
            C: "#include <stdio.h>\nint main(void) {\n    int marks[] = {70, 80, 90};\n    int total = 0;\n    for (int i = 0; i < 3; i++) {\n        total = total + marks[i];\n    }\n    printf(\"%d\", total);\n    return 0;\n}",
            Java: "public class Main {\n    public static void main(String[] args) {\n        int[] marks = {70, 80, 90};\n        int total = 0;\n        for (int i = 0; i < marks.length; i++) {\n            total = total + marks[i];\n        }\n        System.out.println(total);\n    }\n}"
        },
        steps: [
            [
                "CREATE LIST",
                "Three marks are stored at positions 0, 1 and 2.",
                { "marks[0]": "70", "marks[1]": "80", "marks[2]": "90", total: "0" }
            ],
            [
                "ADD FIRST",
                "Add 70 to total.",
                { total: "70", "marks[0]": "70" }
            ],
            [
                "ADD SECOND",
                "Add 80. The running total becomes 150.",
                { total: "150", "marks[1]": "80" }
            ],
            [
                "ADD THIRD",
                "Add 90. The final total is 240.",
                { total: "240", Output: "240" }
            ]
        ]
    },

    {
        id: "search",
        name: "Finding a number",
        concept: "Searching",
        intro: "A simple search checks each item until it finds the value it wants.",
        take: "The loop checks one item at a time. If no item matches, the value is not found.",
        code: {
            Python: "numbers = [4, 7, 2, 9]\ntarget = 2\nfound = False\nfor n in numbers:\n    if n == target:\n        found = True\nprint(found)",
            C: "#include <stdio.h>\nint main(void) {\n    int numbers[] = {4, 7, 2, 9};\n    int target = 2, found = 0;\n    for (int i = 0; i < 4; i++) {\n        if (numbers[i] == target) found = 1;\n    }\n    printf(\"%d\", found);\n    return 0;\n}",
            Java: "public class Main {\n    public static void main(String[] args) {\n        int[] numbers = {4, 7, 2, 9};\n        int target = 2;\n        boolean found = false;\n        for (int n : numbers) {\n            if (n == target) found = true;\n        }\n        System.out.println(found);\n    }\n}"
        },
        steps: [
            [
                "START SEARCH",
                "Look for the number 2 in the list.",
                { List: "[4, 7, 2, 9]", Target: "2", Found: "False" }
            ],
            [
                "CHECK 4",
                "4 is not equal to 2. Keep looking.",
                { Checked: "4", Found: "False" }
            ],
            [
                "CHECK 7",
                "7 is not equal to 2. Keep looking.",
                { Checked: "7", Found: "False" }
            ],
            [
                "CHECK 2",
                "The current value matches the target. Set found to True.",
                { Checked: "2", Found: "True" }
            ],
            [
                "FINISH",
                "The program reports that the target exists.",
                { Found: "True", Output: "True" }
            ]
        ]
    },

    {
        id: "function",
        name: "Using a function",
        concept: "Functions",
        intro: "A function is a named set of instructions that can be used whenever needed.",
        take: "A return statement sends a result back to the place where the function was called.",
        code: {
            Python: "def double(number):\n    return number * 2\n\nanswer = double(6)\nprint(answer)",
            C: "#include <stdio.h>\nint doubleNumber(int number) {\n    return number * 2;\n}\nint main(void) {\n    int answer = doubleNumber(6);\n    printf(\"%d\", answer);\n    return 0;\n}",
            Java: "public class Main {\n    static int doubleNumber(int number) {\n        return number * 2;\n    }\n    public static void main(String[] args) {\n        int answer = doubleNumber(6);\n        System.out.println(answer);\n    }\n}"
        },
        steps: [
            [
                "CALL FUNCTION",
                "The program calls double with the value 6.",
                { number: "6" }
            ],
            [
                "DO THE WORK",
                "The function calculates 6 × 2.",
                { number: "6", Calculation: "6 × 2 = 12" }
            ],
            [
                "RETURN RESULT",
                "The function sends 12 back to the main program.",
                { answer: "12" }
            ],
            [
                "PRINT",
                "The answer variable is displayed.",
                { answer: "12", Output: "12" }
            ]
        ]
    },

    {
        id: "reference",
        name: "Two names, one list",
        concept: "References",
        intro: "Both names refer to the same data. Assigning one name to another does not create a separate copy.",

        introByLang: {
            Python: "In Python, assigning one list variable to another makes both names refer to the same list object.",
            C: "In C, first and second are pointers to the same array. Both pointers access the same array elements.",
            Java: "In Java, assigning one array variable to another copies the reference, not the array. Both variables refer to the same array object."
        },

        take: "When two names refer to the same data, a change made through one name can be seen through the other. Python list references, C pointers and Java array references work in different ways.",

        takeByLang: {
            Python: "Both variables refer to the same list. Appending through second changes the list that first also refers to.",
            C: "Both pointers point to the same array. Updating an element through second changes the element seen through first.",
            Java: "Both variables hold a reference to the same array object. Updating an element through second changes the array seen through first."
        },

        code: {
            Python: "first = [1, 2]\nsecond = first\nsecond.append(3)\nprint(first)",
            C: "#include <stdio.h>\nint main(void) {\n    int values[] = {1, 2};\n    int *first = values;\n    int *second = first;\n    second[1] = 9;\n    printf(\"[%d, %d]\", first[0], first[1]);\n    return 0;\n}",
            Java: "import java.util.Arrays;\npublic class Main {\n    public static void main(String[] args) {\n        int[] first = {1, 2};\n        int[] second = first;\n        second[1] = 9;\n        System.out.println(Arrays.toString(first));\n    }\n}"
        },

        steps: [
            [
                "CREATE DATA",
                "A list or array is created with values 1 and 2.",
                { first: "[1, 2]" }
            ],
            [
                "SHARE REFERENCE",
                "The second name refers to the same data in this example.",
                { first: "[1, 2]", second: "same data" }
            ],
            [
                "CHANGE THROUGH second",
                "The shared data is changed. In this example the second value becomes 9.",
                { first: "[1, 9]", second: "[1, 9]" }
            ],
            [
                "OBSERVE",
                "Reading through first also shows the changed data.",
                { Output: "[1, 9]" }
            ]
        ],

        stepsByLang: {
            Python: [
                [
                    "CREATE LIST",
                    "A list is created with the values 1 and 2.",
                    { first: "[1, 2]" }
                ],
                [
                    "SHARE LIST",
                    "second is assigned to first, so both names refer to the same list.",
                    { first: "[1, 2]", second: "same list" }
                ],
                [
                    "APPEND THROUGH second",
                    "The value 3 is added to the shared list.",
                    { first: "[1, 2, 3]", second: "[1, 2, 3]" }
                ],
                [
                    "OBSERVE",
                    "Printing first shows the updated shared list.",
                    { Output: "[1, 2, 3]" }
                ]
            ],

            C: [
                [
                    "CREATE ARRAY",
                    "The array named values contains 1 and 2.",
                    { values: "[1, 2]" }
                ],
                [
                    "SHARE ADDRESS",
                    "first points to values, and second receives the same address.",
                    { first: "values", second: "same address" }
                ],
                [
                    "CHANGE THROUGH second",
                    "second[1] = 9 updates the second element of the shared array.",
                    { first: "[1, 9]", second: "[1, 9]" }
                ],
                [
                    "OBSERVE",
                    "Reading the array through first shows the updated element.",
                    { Output: "[1, 9]" }
                ]
            ],

            Java: [
                [
                    "CREATE ARRAY",
                    "The array object is created with the values 1 and 2.",
                    { first: "[1, 2]" }
                ],
                [
                    "SHARE REFERENCE",
                    "second receives the reference held by first. Both refer to the same array object.",
                    { first: "[1, 2]", second: "same array" }
                ],
                [
                    "CHANGE THROUGH second",
                    "second[1] = 9 updates the shared array's second element.",
                    { first: "[1, 9]", second: "[1, 9]" }
                ],
                [
                    "OBSERVE",
                    "Arrays.toString(first) displays the updated array.",
                    { Output: "[1, 9]" }
                ]
            ]
        }
    }
];


const highlightLines = {
    "variables": {
        "Python": [[1], [2], [3]],
        "C": [[3], [4], [5]],
        "Java": [[3], [4], [5]]
    },

    "swap": {
        "Python": [[1, 2], [3], [4], [5, 6]],
        "C": [[3], [4], [5], [6, 7]],
        "Java": [[3], [4], [5], [6, 7]]
    },

    "condition": {
        "Python": [[1], [2], [2, 3], [4, 5]],
        "C": [[3], [4], [4, 5], [6, 7]],
        "Java": [[3], [4], [4, 5], [6, 7]]
    },

    "loop": {
        "Python": [[1, 2], [1, 2], [1, 2], [1]],
        "C": [[3], [4], [4], [4]],
        "Java": [[3], [4], [4], [4]]
    },

    "array": {
        "Python": [[1], [2, 3, 4], [4], [4, 5]],
        "C": [[3], [4], [5, 6], [5, 7]],
        "Java": [[3], [4], [5, 6], [5, 7]]
    },

    "search": {
        "Python": [[1, 2, 3], [4, 5], [4, 5], [5, 6], [7]],
        "C": [[3, 4], [5, 6], [5, 6], [6, 7], [9]],
        "Java": [[3, 4, 5], [6, 7], [6, 7], [7, 8], [10]]
    },

    "function": {
        "Python": [[1], [2], [4], [5]],
        "C": [[2, 3], [3], [6, 7], [8]],
        "Java": [[2, 3], [3], [7, 8], [9]]
    },

    "reference": {
        "Python": [[1], [2], [3], [4]],
        "C": [[3], [4, 5], [6], [7]],
        "Java": [[4], [5], [6], [7]]
    }
};


const langEl = document.getElementById("language");
const programEl = document.getElementById("program");

let current = 0;
let step = 0;


function fillPrograms() {
    programEl.innerHTML = examples.map((e, i) =>
        `<option value="${i}">${e.name}</option>`
    ).join("");
}


function getCurrentSteps() {
    const e = examples[current];
    const lang = langEl.value;

    return e.stepsByLang?.[lang] || e.steps;
}


function render() {
    const e = examples[current];
    const lang = langEl.value;
    const steps = getCurrentSteps();

    const sourceEl = document.getElementById("source");

    const activeLines = (
        step > 0
            ? (highlightLines[e.id]?.[lang]?.[step - 1] || [])
            : []
    );

    sourceEl.innerHTML = e.code[lang]
        .split("\n")
        .map((line, i) =>
            `<span class="code-line${activeLines.includes(i + 1) ? " active-line" : ""}" data-line="${i + 1}"><span class="line-number">${i + 1}</span><span class="line-content">${CRX.escape(line) || " "}</span></span>`
        )
        .join("");

    document.getElementById("concept").textContent = e.concept;

    document.getElementById("programIntro").textContent =
        e.introByLang?.[lang] || e.intro;

    document.getElementById("takeaway").textContent =
        "Key idea: " + (e.takeByLang?.[lang] || e.take);

    const s = steps[Math.max(0, step - 1)];

    document.getElementById("stepLabel").textContent =
        `Step ${step} / ${steps.length}`;

    document.getElementById("stepTitle").textContent =
        s ? s[0] : "READY TO EXPLORE";

    document.getElementById("stepText").textContent =
        s ? s[1] : "Choose Next step to begin. Each step updates the memory boxes.";

    document.getElementById("memory").innerHTML = s
        ? Object.entries(s[2])
            .map(([k, v]) =>
                `<div class="memory-cell"><small>${CRX.escape(k)}</small><b>${CRX.escape(v)}</b></div>`
            )
            .join("")
        : '<div class="memory-cell"><small>Status</small><b>Waiting…</b></div>';

    if (step > 0) {
        const active = sourceEl.querySelector(".active-line");

        if (active) {
            active.scrollIntoView({
                block: "nearest",
                behavior: "smooth"
            });
        }
    }

    document.getElementById("next").disabled =
        step >= steps.length;

    document.getElementById("all").disabled =
        step >= steps.length;
}


function reset() {
    step = 0;
    render();
}


document.getElementById("next").onclick = () => {
    if (step < getCurrentSteps().length) {
        step++;
    }

    render();
};


document.getElementById("all").onclick = () => {
    step = getCurrentSteps().length;
    render();
};


document.getElementById("reset").onclick = reset;

langEl.onchange = render;

programEl.onchange = () => {
    current = Number(programEl.value);
    reset();
};


fillPrograms();
render();
