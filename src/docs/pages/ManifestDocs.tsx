import DocsCodeBlock from '../../components/docs/DocsCodeBlock';
import DocsSection from '../../components/docs/DocsSection';
import DocsTable from '../../components/docs/DocsTable';

const fields = [
  ['schemaVersion', 'number', 'Да', 'Только 1'],
  ['id', 'string', 'Да', 'Уникальный publisher.extension'],
  ['name', 'string', 'Да', 'Техническое имя'],
  ['displayName', 'string', 'Да', 'Название в интерфейсе'],
  ['publisher', 'string', 'Да', 'Издатель'],
  ['version', 'string', 'Да', 'Semantic Version'],
  ['description', 'string', 'Да', 'Короткое описание'],
  ['main / readme / icon', 'string', 'Да', 'Файлы в корне package'],
  ['license', 'string', 'Нет', 'Например MIT или Apache-2.0'],
  ['categories', 'string[]', 'Нет', 'До восьми категорий'],
  ['permissions', 'string[]', 'Нет', 'Явные runtime permissions'],
  ['resources', 'object', 'Нет', 'HTTP(S) ссылки'],
  ['contributes', 'object', 'Нет', 'Declaration команд'],
];

export default function ManifestDocs() {
  return (
    <>
      <DocsSection id="reference" title="Справочник полей">
        <DocsTable columns={['Поле', 'Тип', 'Обязательно', 'Назначение']} rows={fields.map(row => [<code>{row[0]}</code>, row[1], row[2], row[3]])} />
      </DocsSection>
      <DocsSection id="full-example" title="Полный manifest">
        <DocsCodeBlock language="json" title="bcode.json" code={`{
  "schemaVersion": 1,
  "id": "acme.productivity",
  "name": "productivity",
  "displayName": "Acme Productivity",
  "publisher": "acme",
  "version": "1.2.0",
  "description": "Focused productivity commands.",
  "main": "extension.js",
  "readme": "README.md",
  "icon": "icon.svg",
  "license": "MIT",
  "publishedAt": "2026-06-01T00:00:00.000Z",
  "lastUpdatedAt": "2026-06-14T12:00:00.000Z",
  "lastReleasedAt": "2026-06-14T12:00:00.000Z",
  "categories": ["Other"],
  "permissions": ["commands"],
  "resources": {
    "repository": "https://github.com/acme/productivity",
    "issues": "https://github.com/acme/productivity/issues",
    "license": "https://github.com/acme/productivity/blob/main/LICENSE",
    "publisher": "https://github.com/acme"
  },
  "contributes": {
    "commands": [{
      "command": "acme.productivity.about",
      "title": "Productivity: About"
    }]
  }
}`} />
      </DocsSection>
      <DocsSection id="identity" title="Identity и версии">
        <p><code>id</code> соответствует выражению <code>^[a-z0-9][a-z0-9.-]{'{2,79}'}$</code>. После первого выпуска не меняйте id: BlinkCode воспримет его как новый package.</p>
        <p>Версии поддерживают <code>1.2.3</code> и prerelease вроде <code>2.0.0-beta.1</code>. Build metadata через <code>+</code> текущим validator не поддерживается.</p>
      </DocsSection>
      <DocsSection id="resources" title="Resources и даты">
        <DocsTable columns={['Ключ', 'Назначение']} rows={[
          [<code>repository</code>, 'Исходный код'],
          [<code>issues</code>, 'Bug tracker'],
          [<code>license</code>, 'Полный текст лицензии'],
          [<code>publisher</code>, 'Страница издателя'],
          [<code>marketplace</code>, 'Внешняя landing page'],
        ]} />
        <p>Все resources должны быть HTTP(S). Даты задаются в ISO 8601 UTC. <code>publishedAt</code> сохраняйте неизменным, а <code>lastReleasedAt</code> обновляйте при выпуске версии.</p>
      </DocsSection>
      <DocsSection id="computed" title="Поля, которые вычисляет IDE">
        <p>Не добавляйте вручную installed, enabled, featured, activationError, installedAt, packageSizeBytes, cacheSizeBytes, iconDataUrl и readme content.</p>
      </DocsSection>
    </>
  );
}
