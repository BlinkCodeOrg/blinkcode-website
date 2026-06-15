import DocsCallout from '../../components/docs/DocsCallout';
import DocsChecklist from '../../components/docs/DocsChecklist';
import DocsCodeBlock from '../../components/docs/DocsCodeBlock';
import DocsMetricGrid from '../../components/docs/DocsMetricGrid';
import DocsSection from '../../components/docs/DocsSection';
import DocsTable from '../../components/docs/DocsTable';

export default function PermissionsDocs() {
  return (
    <>
      <DocsMetricGrid metrics={[
        { value: '128 KiB', label: 'Максимальный main' },
        { value: '512 KiB', label: 'Максимальный README' },
        { value: '256 KiB', label: 'Максимальная icon' },
        { value: '100 ms', label: 'VM timeout' },
      ]} />
      <DocsSection id="permissions" title="Разрешения schema v1">
        <DocsTable columns={['Permission', 'Разрешает']} rows={[
          [<code>commands</code>, 'registerCommand'],
          [<code>feature:markdown-preview</code>, 'Markdown Preview'],
          [<code>feature:spell-checker</code>, 'Spell Checker'],
          [<code>feature:theme-import</code>, 'Theme Import'],
        ]} />
        <p>Неизвестное permission отклоняет весь manifest. Дубликаты удаляются validator.</p>
      </DocsSection>
      <DocsSection id="sandbox" title="VM sandbox">
        <div className="docs-card-grid">
          <article><strong>Нет Node.js</strong><p>process, require, module, Buffer и built-ins отсутствуют.</p></article>
          <article><strong>Нет браузера</strong><p>window, document, fetch и WebSocket отсутствуют.</p></article>
          <article><strong>Нет codegen</strong><p>eval, new Function и WebAssembly запрещены.</p></article>
          <article><strong>Изоляция отказов</strong><p>Ошибка package не останавливает соседние расширения.</p></article>
        </div>
        <DocsCodeBlock language="javascript" code={`const context = vm.createContext(
  { blinkcode: api },
  {
    codeGeneration: { strings: false, wasm: false },
    name: manifest.id,
  },
);`} />
      </DocsSection>
      <DocsSection id="secrets" title="Секреты и пользовательские данные">
        <DocsCallout type="warning" title="Secret storage API пока нет">
          Не помещайте tokens в manifest, runtime, README или package files. Расширение, которому нужен OAuth, API key или сеть, нельзя корректно реализовать на schema v1.
        </DocsCallout>
      </DocsSection>
      <DocsSection id="review" title="Security review checklist">
        <DocsChecklist items={[
          'Каждое permission используется runtime.',
          'В package нет .env, приватных ключей и credentials.',
          'SVG не содержит scripts и внешних ресурсов.',
          'Entry file не использует недокументированные globals.',
          'README честно описывает возможности и ограничения.',
          <><code>bcode validate</code> завершается успешно.</>,
        ]} />
      </DocsSection>
    </>
  );
}
