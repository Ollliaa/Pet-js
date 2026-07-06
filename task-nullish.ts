type UserSettings = {
  theme?: string | null;
  pageSize?: number | null;
  showHints?: boolean | null;
  nickname?: string | null;
};

type Result = {
  theme: string;
  pageSize: number;
  showHints: boolean;
  nickname: string;
};

const defaultUserSettings: Result = {
  theme: 'dark',
  pageSize: 5,
  showHints: false,
  nickname: 'Guest',
};

function processUserSettings(settings: UserSettings): Result {
  return {
    theme: settings.theme ?? defaultUserSettings.theme,
    pageSize: settings.pageSize ?? defaultUserSettings.pageSize,
    showHints: settings.showHints ?? defaultUserSettings.showHints,
    nickname: settings.nickname ?? defaultUserSettings.nickname,
  };
}
console.log(processUserSettings({}));
// { theme: 'dark', pageSize: 5, showHints: false, nickname: 'Guest' }

console.log(
  processUserSettings({ theme: 'light', pageSize: 20, showHints: true, nickname: 'Alex' }),
);
// { theme: 'light', pageSize: 20, showHints: true, nickname: 'Alex' }

console.log(processUserSettings({ theme: null, pageSize: null, showHints: null, nickname: null }));
// { theme: 'dark', pageSize: 5, showHints: false, nickname: 'Guest' }

console.log(
  processUserSettings({
    theme: undefined,
    pageSize: undefined,
    showHints: undefined,
    nickname: undefined,
  }),
);
// { theme: 'dark', pageSize: 5, showHints: false, nickname: 'Guest' }

console.log(processUserSettings({ theme: '', pageSize: 0, showHints: false, nickname: '' }));
// { theme: '', pageSize: 0, showHints: false, nickname: '' }

console.log(
  processUserSettings({ theme: null, pageSize: 0, showHints: undefined, nickname: 'Neo' }),
);
// { theme: 'dark', pageSize: 0, showHints: false, nickname: 'Neo' }
