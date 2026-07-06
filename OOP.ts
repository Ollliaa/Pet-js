/* class TestCase {
  id: string;
  title: string;
  steps: string[];
  priority: 'low' | 'medium' | 'high';
  isAutomated: boolean;

  constructor(id: string, title: string, steps: string[], priority: 'low' | 'medium' | 'high') {
    if (!title || title.trim() === '') {
      throw new Error('Title не может быть пустым');
    }
    this.id = id;
    this.title = title;
    this.steps = steps;
    this.priority = priority;
    this.isAutomated = false; // по умолчанию автоматизация выключена
  }

  markAutomated() {
    this.isAutomated = true;
  }
}
class TestCaseRepository {
  private testCases: TestCase[] = [];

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
// Создаём репозиторий
const repo = new TestCaseRepository();

// Создаём 3 кейса разного приоритета
const tc1 = new TestCase('1', 'Тест на авторизацию', ['шаг 1', 'шаг 2'], 'high');
const tc2 = new TestCase('2', 'Тест на регистрацию', ['шаг 1', 'шаг 2'], 'medium');
const tc3 = new TestCase('3', 'Тест на выход из системы', ['шаг 1', 'шаг 2'], 'low');

// Добавляем их в репозиторий
repo.create(tc1);
repo.create(tc2);
repo.create(tc3);

// Помечаем один из кейсов как автоматизированный
tc2.markAutomated();

// Выводим тесты по приоритетам
console.log(
  'High приоритет:',
  repo.getTestCases().filter((tc) => tc.priority === 'high'),
);
console.log(
  'Medium приоритет:',
  repo.getTestCases().filter((tc) => tc.priority === 'medium'),
);
console.log(
  'Low приоритет:',
  repo.getTestCases().filter((tc) => tc.priority === 'low'),
);

// Выводим автоматизированные тесты
console.log(
  'Автоматизированные тесты:',
  repo.getTestCases().filter((tc) => tc.isAutomated),
);

// Выводим названия всех тест кейсов
console.log(
  'Названия тестов:',
  repo.getTestCases().map((tc) => tc.title),
);
 */
