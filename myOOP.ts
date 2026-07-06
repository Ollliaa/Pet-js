class TestCase {
  id: string;
  title: string;
  steps: string[];
  priority: string;
  isAutomated: boolean;

  constructor(id: string, title: string, steps: string[], priority: string, isAutomated: boolean) {
    if (!title || title.trim() === '') {
      throw new Error('Title не должен быть пустым');
    }
    this.id = id;
    this.title = title;
    this.steps = steps;
    this.priority = priority;
    this.isAutomated = false;
  }

  markAutomated() {
    this.isAutomated = true;
  }
}

class TestCaseRepository {
  testCases: TestCase[];
  constructor(testCases: TestCase[]) {
    this.testCases = testCases;
  }

  create(testCase: TestCase): void {
    if (this.testCases.some((tc) => tc.id === testCase.id)) {
      throw new Error(`TestCase с id ${testCase.id} уже существует`);
    }
    this.testCases.push(testCase);
  }

  getTestCases(): TestCase[] {
    return this.testCases;
  }
}

const repo = new TestCaseRepository([]);
const tc1 = new TestCase('1', 'Тест кейс №1', ['шаг 1', 'шаг 2', 'шаг 3'], 'low', false);
const tc2 = new TestCase('2', 'Тест-кейс №2', ['шаг1', 'шаг2', 'шаг3'], 'medium', false);
const tc3 = new TestCase('3', 'Тест-кейс №3', ['шаг1', 'шаг2', 'шаг3'], 'high', false);

repo.create(tc1);
repo.create(tc2);
repo.create(tc3);

tc2.markAutomated();
//console.log(repo.getTestCases());

const testCases = repo.getTestCases();
console.log(repo.getTestCases());
console.log(testCases.filter((tc) => tc.priority === 'high'));
console.log(testCases.filter((tc) => tc.priority === 'medium'));
console.log(testCases.filter((tc) => tc.priority === 'low'));
console.log(testCases.filter((tc) => tc.isAutomated === true));
console.log(testCases.filter((tc) => tc.title === ''));
console.log(testCases.map((tc) => tc.title));
