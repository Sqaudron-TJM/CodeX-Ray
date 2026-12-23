const missions = [
    {
        title: "Trace the variable",
        level: "EASY",
        q: "What will the program print?",
        code: {
            Python: "points = 4\npoints = points + 3\nprint(points)",
            C: "int points = 4;\npoints = points + 3;\nprintf(\"%d\", points);",
            Java: "int points = 4;\npoints = points + 3;\nSystem.out.println(points);"
        },
        choices: ["4", "7", "3", "43"],
        answer: 1,
        hint: "Add 3 to the value already stored in points.",
        why: "points starts at 4. The next line stores 4 + 3, which is 7. The print statement displays 7."
    },

    {
        title: "Empty-list safety",
        level: "EASY",
        q: "What should a program do before calculating an average?",
        code: {
            Python: "numbers = []\naverage = sum(numbers) / len(numbers)",
            C: "int count = 0;\nfloat average = (float)total / count;",
            Java: "int[] numbers = {};\ndouble average = (double)total / numbers.length;"
        },
        choices: [
            "Divide by zero",
            "Check whether there is at least one value",
            "Always return 100",
            "Ignore the list"
        ],
        answer: 1,
        hint: "Think about what happens when the number of items is zero.",
        why: "An average needs a non-zero count. Check whether the list is empty and show a helpful message if it is."
    },

    {
        title: "Reference detective",
        level: "MEDIUM",
        q: "In Python, what does this print?",
        code: {
            Python: "first = [2, 4]\nsecond = first\nsecond.append(6)\nprint(first)",
            C: "// Pointer example:\nint a[] = {2, 4};\nint *first = a;\nint *second = first;\nsecond[1] = 6;\nprintf(\"%d\", first[1]);",
            Java: "int[] first = {2, 4};\nint[] second = first;\nsecond[1] = 6;\nSystem.out.println(first[1]);"
        },
        choices: ["[2, 4]", "[2, 4, 6]", "[6]", "Error"],
        answer: 1,
        hint: "Do first and second refer to two separate lists, or the same list?",
        why: "second = first makes both Python names refer to the same list. Appending through second changes the list that first also refers to."
    },

    {
        title: "Equality or assignment?",
        level: "EASY",
        q: "Which operator checks whether two values are equal in Python, C and Java?",
        code: {
            Python: "if age == 18:\n    print(\"18\")",
            C: "if (age == 18) {\n    printf(\"18\");\n}",
            Java: "if (age == 18) {\n    System.out.println(\"18\");\n}"
        },
        choices: ["=", "==", "+", "!="],
        answer: 1,
        hint: "One equals sign stores a value. The comparison operator uses two.",
        why: "= is assignment. == compares two values and produces a true or false result."
    },

    {
        title: "Index out of bounds",
        level: "MEDIUM",
        q: "A list has 4 items. Which is the last valid index?",
        code: {
            Python: "items = [10, 20, 30, 40]\nprint(items[?])",
            C: "int items[] = {10,20,30,40};\nprintf(\"%d\", items[?]);",
            Java: "int[] items = {10,20,30,40};\nSystem.out.println(items[?]);"
        },
        choices: ["4", "3", "1", "5"],
        answer: 1,
        hint: "Counting indexes starts at zero, not one.",
        why: "The four positions are 0, 1, 2 and 3. The last valid index is 3."
    },

    {
        title: "Loop count",
        level: "MEDIUM",
        q: "How many times does this loop run?",
        code: {
            Python: "for i in range(1, 4):\n    print(i)",
            C: "for (int i = 1; i < 4; i++) {\n    printf(\"%d\", i);\n}",
            Java: "for (int i = 1; i < 4; i++) {\n    System.out.println(i);\n}"
        },
        choices: ["2", "3", "4", "5"],
        answer: 1,
        hint: "The values are 1, 2 and 3. It stops before 4.",
        why: "The loop runs for i = 1, 2 and 3. When i becomes 4, i < 4 is false."
    },

    {
        title: "Integer division",
        level: "MEDIUM",
        q: "In C and Java, what is the result of 5 / 2 when both values are integers?",
        code: {
            Python: "# Python: 5 // 2 gives 2\n# Python: 5 / 2 gives 2.5",
            C: "int answer = 5 / 2;\nprintf(\"%d\", answer);",
            Java: "int answer = 5 / 2;\nSystem.out.println(answer);"
        },
        choices: ["2.5", "2", "3", "0"],
        answer: 1,
        hint: "Integer division drops the fractional part.",
        why: "When both operands are integers in C and Java, integer division gives 2. Use a floating-point type if you need 2.5. Python's / and // behave differently."
    },

    {
        title: "Spot the mutation",
        level: "MEDIUM",
        q: "What is the value of total after the loop?",
        code: {
            Python: "total = 0\nfor n in [1, 2, 3]:\n    total += n\nprint(total)",
            C: "int total = 0;\nint a[] = {1,2,3};\nfor (int i=0; i<3; i++) total += a[i];",
            Java: "int total = 0;\nint[] a = {1,2,3};\nfor (int n : a) total += n;"
        },
        choices: ["3", "5", "6", "123"],
        answer: 2,
        hint: "The loop adds every number to the running total.",
        why: "0 + 1 + 2 + 3 = 6. The variable total keeps the updated sum after each loop round."
    },

    {
        title: "Boolean logic",
        level: "MEDIUM",
        q: "When is the condition age >= 13 AND age <= 19 true?",
        code: {
            Python: "age = 16\nprint(age >= 13 and age <= 19)",
            C: "int age = 16;\nprintf(\"%d\", age >= 13 && age <= 19);",
            Java: "int age = 16;\nSystem.out.println(age >= 13 && age <= 19);"
        },
        choices: [
            "For every age",
            "Only for ages from 13 to 19 inclusive",
            "Only when age is 13",
            "Never"
        ],
        answer: 1,
        hint: "AND means both comparisons must be true.",
        why: "The first comparison checks the lower limit and the second checks the upper limit. Both must be true, including 13 and 19."
    },

    {
        title: "Find the bug",
        level: "EASY",
        q: "What is wrong with this condition if we want to count positive numbers?",
        code: {
            Python: "if number >= 0:\n    count += 1",
            C: "if (number >= 0) {\n    count++;\n}",
            Java: "if (number >= 0) {\n    count++;\n}"
        },
        choices: [
            "It counts zero as positive",
            "It ignores all positive numbers",
            "It counts only negative numbers",
            "Nothing is wrong"
        ],
        answer: 0,
        hint: "Zero is not greater than zero.",
        why: "Positive means strictly greater than zero. Use > 0 rather than >= 0 so zero is not counted."
    },

    {
        title: "Function result",
        level: "MEDIUM",
        q: "What does double(5) return?",
        code: {
            Python: "def double(n):\n    return n * 2\nprint(double(5))",
            C: "int doubleNumber(int n) {\n    return n * 2;\n}\nprintf(\"%d\", doubleNumber(5));",
            Java: "static int doubleNumber(int n) {\n    return n * 2;\n}\nSystem.out.println(doubleNumber(5));"
        },
        choices: ["5", "7", "10", "25"],
        answer: 2,
        hint: "The function multiplies its input by 2.",
        why: "The function receives 5, calculates 5 × 2 and returns 10 to the calling code."
    },

    {
        title: "Choose a good test",
        level: "HARD",
        q: "You wrote a program to find the largest number. Which test is most useful for checking whether it handles negative values correctly?",
        code: {
            Python: "largest = 0\nfor n in numbers:\n    if n > largest:\n        largest = n",
            C: "int largest = 0;\nfor (int i=0; i<count; i++)\n    if (a[i] > largest) largest = a[i];",
            Java: "int largest = 0;\nfor (int n : numbers)\n    if (n > largest) largest = n;"
        },
        choices: [
            "1, 2, 3",
            "10, 20, 30",
            "-8, -3, -10",
            "5, 5, 5"
        ],
        answer: 2,
        hint: "Try an input that could make the starting value of zero cause trouble.",
        why: "If all numbers are negative, starting largest at 0 can produce an answer that is not even in the list. Testing -8, -3, -10 exposes that bug."
    }
];


let active = 0;
let selected = null;

const arenaLanguage = document.getElementById("arenaLanguage");
const list = document.getElementById("missionList");


function rank(x) {
    return x >= 250
        ? "Code Master"
        : x >= 120
            ? "Debugger"
            : x >= 50
                ? "Problem Solver"
                : "Rookie";
}


function updateStats() {
    const xp = CRX.getXP();
    const done = CRX.getDone();

    document.getElementById("xp").textContent = xp + " XP";
    document.getElementById("rank").textContent = rank(xp);

    document.getElementById("completed").textContent =
        done.filter(x => x.startsWith("mission-")).length + " / 12";

    document.getElementById("progress").style.width =
        (done.filter(x => x.startsWith("mission-")).length / 12 * 100) + "%";
}


function renderList() {
    list.innerHTML = missions.map((m, i) =>
        `<div class="mission ${i === active ? "active" : ""}" data-i="${i}"><b>${String(i + 1).padStart(2, "0")} · ${m.title}</b><small>${m.level} ${CRX.getDone().includes("mission-" + i) ? " · COMPLETED" : ""}</small></div>`
    ).join("");

    list.querySelectorAll(".mission").forEach(el =>
        el.onclick = () => {
            active = Number(el.dataset.i);
            render();
        }
    );
}


function render() {
    const m = missions[active];

    selected = null;

    document.getElementById("missionTitle").textContent =
        `Mission ${String(active + 1).padStart(2, "0")} · ${m.title}`;

    document.getElementById("level").textContent = m.level;
    document.getElementById("question").textContent = m.q;

    document.getElementById("challengeCode").textContent =
        m.code[arenaLanguage.value];

    document.getElementById("missionPrompt").textContent =
        "Read the example in the selected language, then predict what it does.";

    document.getElementById("choices").innerHTML = m.choices.map((c, i) =>
        `<button class="choice" data-i="${i}">${String.fromCharCode(65 + i)}. ${c}</button>`
    ).join("");

    document.querySelectorAll(".choice").forEach(el =>
        el.onclick = () => {
            selected = Number(el.dataset.i);

            document.querySelectorAll(".choice").forEach(x =>
                x.classList.toggle("selected", x === el)
            );
        }
    );

    document.getElementById("hintArea").textContent = "";

    document.getElementById("feedback").textContent =
        "Choose an answer, then check it.";

    document.getElementById("check").disabled =
        CRX.getDone().includes("mission-" + active);

    document.getElementById("check").textContent =
        CRX.getDone().includes("mission-" + active)
            ? "Completed ✓"
            : "Check answer";

    renderList();
    updateStats();
}


arenaLanguage.onchange = () => {
    document.getElementById("challengeCode").textContent =
        missions[active].code[arenaLanguage.value];
};


document.getElementById("hint").onclick = () =>
    document.getElementById("hintArea").textContent =
        "Hint: " + missions[active].hint;


document.getElementById("check").onclick = () => {
    if (selected === null) {
        document.getElementById("feedback").textContent =
            "Choose an answer first.";
        return;
    }

    const m = missions[active];
    const ok = selected === m.answer;
    const done = CRX.getDone().includes("mission-" + active);

    const el = document.getElementById("feedback");

    el.className = "result " + (ok ? "good" : "bad");

    if (ok) {
        if (!done) CRX.addXP(20);

        CRX.markDone("mission-" + active);

        el.innerHTML =
            "<b>Correct! +20 XP</b><br>" + CRX.escape(m.why);

        document.getElementById("check").disabled = true;

        document.getElementById("check").textContent =
            "Completed ✓";

    } else {
        el.innerHTML =
            "<b>Not quite yet.</b><br>" + CRX.escape(m.why);
    }

    renderList();
    updateStats();
};


document.getElementById("nextMission").onclick = () => {
    active = (active + 1) % missions.length;
    render();
};


render();
