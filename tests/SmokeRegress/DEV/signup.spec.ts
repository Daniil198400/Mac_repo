import { test, expect, APIRequestContext } from '@playwright/test';

// ===== НАСТРОЙКИ ПРОГОНА =====
const TOTAL_USERS = 500;          // сколько юзеров регать
const CONCURRENCY = 5;            // сколько запросов параллельно (не задирай: ловишь 429/блок IP)
const PASSWORD = 'Qwerty1!';
const SITE_ID = '5138631f-8d60-4327-b46c-8a4e41d68c93';
const SIGNUP_URL = 'https://api.luckystake.dev/player/crm/sign-up';

// Уникальный «тег запуска» — чтобы email-ы не пересекались с предыдущими прогонами.
// Получается вида: wiztest+1778573811-0001@gmail.com
const RUN_TAG = Date.now();

// Фингерпринт из curl. Скорее всего сервер не валидирует его жёстко (иначе не пустил бы дважды
// одну и ту же сессию). Если внезапно начнёт отдавать 4xx с упоминанием fingerprint —
// просто перегенерируй один раз через DevTools и подставь сюда новое значение.
const FINGERPRINT =
  'W;6.10.8;FVs5AGJjeHQrDz+n6CiuMQ==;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';

// Готовим тело — меняется только email.
function buildSignupBody(email: string) {
  return {
    isEmailNewsletter: true,
    allowPromotions: true,
    citizenship: 'US',
    language: 'ru',
    gender: 'other',
    address: { state: 'MA', addressCountryAlfa2: 'US' },
    birthDate: null,
    affiliateInformation: { fullUrl: 'https://luckystake.dev/', product: 1 },
    referralCode: '',
    currency: 'GC',
    email,
    password: PASSWORD,
    isUserAgreement: true,
    fingerprint: FINGERPRINT,
  };
}

// Формат email: wiztest+<RUN_TAG>-<NNNN>@gmail.com — уникален между прогонами
function makeEmail(index: number): string {
  const padded = String(index).padStart(4, '0');
  return `wiztest+${RUN_TAG}-${padded}@gmail.com`;
}

async function registerOne(
  request: APIRequestContext,
  index: number,
): Promise<{ ok: boolean; status: number; email: string; body?: string }> {
  const email = makeEmail(index);
  try {
    const resp = await request.post(SIGNUP_URL, {
      headers: {
        accept: 'application/json, text/plain, */*',
        'content-type': 'application/json',
        origin: 'https://luckystake.dev',
        referer: 'https://luckystake.dev/',
        'x-platform': 'web',
        'x-site-id': SITE_ID,
      },
      data: buildSignupBody(email),
      timeout: 30_000,
    });

    const ok = resp.ok();
    let body: string | undefined;
    if (!ok) {
      body = await resp.text().catch(() => '');
    }
    return { ok, status: resp.status(), email, body };
  } catch (e: any) {
    return { ok: false, status: 0, email, body: `EXCEPTION: ${e?.message ?? String(e)}` };
  }
}

test('@Regress bulk signup 500 users', async ({ request }) => {
  // Регистрация 500 юзеров с CONCURRENCY=5 займёт условно 1-3 минуты.
  // Закладываем 15 минут на запас.
  test.setTimeout(15 * 60_000);

  const results = {
    success: 0,
    failed: 0,
    successEmails: [] as string[],
    errors: [] as Array<{ email: string; status: number; body?: string }>,
  };

  let cursor = 0;

  // Воркер берёт следующий индекс, регает, повторяет, пока не кончатся индексы.
  async function worker(workerId: number) {
    while (true) {
      const idx = cursor++;
      if (idx >= TOTAL_USERS) return;

      const res = await registerOne(request, idx);
      if (res.ok) {
        results.success++;
        results.successEmails.push(res.email);
      } else {
        results.failed++;
        results.errors.push({ email: res.email, status: res.status, body: res.body });
      }

      // прогресс каждые 25 успехов
      const done = results.success + results.failed;
      if (done % 25 === 0) {
        console.log(
          `[w${workerId}] progress: ${done}/${TOTAL_USERS} (success ${results.success}, failed ${results.failed})`
        );
      }
    }
  }

  console.log(`Starting bulk signup: ${TOTAL_USERS} users, concurrency ${CONCURRENCY}, run tag ${RUN_TAG}`);
  const t0 = Date.now();
  await Promise.all(Array.from({ length: CONCURRENCY }, (_, i) => worker(i + 1)));
  const elapsed = ((Date.now() - t0) / 1000).toFixed(1);

  console.log('==================================================');
  console.log(`Готово за ${elapsed}s`);
  console.log(`Успешно:  ${results.success}/${TOTAL_USERS}`);
  console.log(`Упало:    ${results.failed}/${TOTAL_USERS}`);
  if (results.errors.length) {
    console.log('Первые 10 ошибок:');
    for (const e of results.errors.slice(0, 10)) {
      console.log(`  ${e.email} — status ${e.status} — ${e.body?.slice(0, 200)}`);
    }
  }

  // Прикладываем сводку в репорт Playwright
  test.info().attach('bulk-signup-summary.json', {
    contentType: 'application/json',
    body: Buffer.from(
      JSON.stringify(
        {
          runTag: RUN_TAG,
          total: TOTAL_USERS,
          success: results.success,
          failed: results.failed,
          elapsedSeconds: Number(elapsed),
          firstFiveSuccessEmails: results.successEmails.slice(0, 5),
          firstTenErrors: results.errors.slice(0, 10),
          password: PASSWORD,
        },
        null,
        2
      )
    ),
  });

  // Список всех успешных email-ов отдельным файлом — удобно потом импортить куда-нибудь
  test.info().attach('success-emails.txt', {
    contentType: 'text/plain',
    body: Buffer.from(results.successEmails.join('\n')),
  });

  // Считаем тест успешным, если зарегистрировали хотя бы 90% от плана.
  // Подкрути порог под себя — если нужно строго 500, ставь .toBe(TOTAL_USERS).
  expect(results.success).toBeGreaterThanOrEqual(Math.floor(TOTAL_USERS * 0.9));
});