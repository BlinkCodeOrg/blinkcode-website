import DocsCallout from '../../components/docs/DocsCallout';
import DocsCodeBlock from '../../components/docs/DocsCodeBlock';
import DocsSection from '../../components/docs/DocsSection';
import DocsSteps from '../../components/docs/DocsSteps';
import DocsTable from '../../components/docs/DocsTable';

export default function DebuggingDocs() {
  return (
    <>
      <DocsSection id="cycle" title="Цикл проверки">
        <DocsCodeBlock language="bash" code={`bcode validate .
bcode install .`} />
        <DocsSteps steps={[
          { title: 'Проверьте представление', description: 'Откройте metadata и README в detail preview.' },
          { title: 'Установите пакет', description: 'Установите и включите расширение.' },
          { title: 'Запустите команды', description: 'Проверьте каждую command из manifest.' },
          { title: 'Проверьте отключение', description: 'Убедитесь, что contributions исчезают после Disable.' },
          { title: 'Проверьте удаление', description: 'Снова включите пакет, затем удалите его.' },
        ]} />
      </DocsSection>
      <DocsSection id="errors" title="Диагностика ошибок">
        <DocsTable columns={['Ошибка', 'Что проверить']} rows={[
          [<code>Invalid extension id</code>, 'Формат publisher.extension-name'],
          [<code>Invalid extension version</code>, 'Semver без v и build metadata'],
          [<code>Missing permission</code>, 'Matching permission в manifest'],
          [<code>Unsupported command action</code>, 'Только showMessage/openSettings'],
          [<code>Extension main is too large</code>, 'Main меньше 128 KiB'],
          ['VM timeout', 'Нет loops и тяжелой top-level работы'],
          ['Команда не отображается', 'Совпадают declaration и registration'],
        ]} />
      </DocsSection>
      <DocsSection id="tests" title="Автоматические тесты package">
        <DocsCodeBlock language="javascript" title="tests/manifest.test.mjs" code={`import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const manifest = JSON.parse(
  fs.readFileSync(new URL('../bcode.json', import.meta.url), 'utf8'),
);

test('manifest identity is stable', () => {
  assert.equal(manifest.schemaVersion, 1);
  assert.equal(manifest.id, 'acme.sample');
});

test('commands use package namespace', () => {
  for (const item of manifest.contributes.commands) {
    assert.ok(item.command.startsWith(manifest.id + '.'));
  }
});`} />
        <DocsCodeBlock language="bash" code={`node --test tests/*.test.mjs
bcode validate .`} />
      </DocsSection>
      <DocsSection id="ci" title="CI pipeline">
        <DocsCodeBlock language="yaml" title=".github/workflows/extension.yml" code={`name: Validate extension
on: [push, pull_request]
jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install -g @lovlydev/blinkcode-cli
      - run: node --test tests/*.test.mjs
      - run: bcode validate .`} />
      </DocsSection>
      <DocsSection id="ready" title="Готовность к выпуску">
        <DocsCallout type="success" title="Definition of done">
          Validate и тесты проходят, UI lifecycle проверен вручную, README соответствует фактам, permissions минимальны, package не содержит secrets и не зависит от недокументированных API.
        </DocsCallout>
      </DocsSection>
    </>
  );
}
