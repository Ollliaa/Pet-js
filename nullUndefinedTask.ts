type UserInput = {
  nickname?: string | null;
  firstName?: string | null;
};

function resolveNickname(input: UserInput, fallback: string): string {
  // 1. Обработка nickname с проверкой null/undefined через ?? и trim
  let nick: string | null = null;

  if (input.nickname ?? null !== null) {
    // nickname не null/undefined
    const trimmedNick = input.nickname!.trim(); // ! чтобы компилятор не ругался, т.к. знаем что не null
    if (trimmedNick !== '') {
      nick = trimmedNick;
    }
  }

  // 2. Обработка firstName:
  // если firstName == null/undefined --> "" (через ??)
  // затем trim()
  let first = (input.firstName ?? '').trim();

  // 3. Формируем итог:
  // Если nick валидный (не null) - вернуть его + пробел + first если first не пустая
  // иначе если first не пустой - вернуть first
  // иначе fallback

  if (nick !== null) {
    if (first !== '') {
      return nick + ' ' + first;
    } else {
      return nick;
    }
  } else {
    if (first !== '') {
      return first;
    } else {
      return fallback;
    }
  }
}
console.log(resolveNickname({ nickname: '  Neo  ', firstName: '  Alice ' }, 'Guest'));
console.log(resolveNickname({ nickname: '  Neo  ' }, 'Guest'));
console.log(resolveNickname({ nickname: '   ', firstName: '  Alice ' }, 'Guest'));
console.log(resolveNickname({ nickname: null, firstName: '   ' }, 'Guest'));
console.log(resolveNickname({}, 'Guest'));
console.log(resolveNickname({ nickname: '', firstName: null }, 'Guest'));
