import DocsCallout from '../../components/docs/DocsCallout';
import DocsChecklist from '../../components/docs/DocsChecklist';
import DocsCodeBlock from '../../components/docs/DocsCodeBlock';
import DocsFileTree from '../../components/docs/DocsFileTree';
import DocsMetricGrid from '../../components/docs/DocsMetricGrid';
import DocsSection from '../../components/docs/DocsSection';
import DocsSteps from '../../components/docs/DocsSteps';

export default function OverviewDocs() {
  return (
    <>
      <DocsMetricGrid metrics={[
        { value: 'v1', label: 'Версия schema' },
        { value: '2', label: 'Runtime API' },
        { value: '4', label: 'Permissions' },
        { value: '100 ms', label: 'Лимит активации' },
      ]} />
      <DocsSection id="concept" title="Что такое расширение" description="Автономный пакет, который подключает команды и встроенные возможности BlinkCode.">
        <p>Расширение BlinkCode состоит из manifest, entry file, README и иконки. Официальный каталог хранится на GitHub: IDE получает индекс и скачивает проверенные файлы через HTTPS, а установленный пакет сохраняется локально для офлайн-работы.</p>
        <DocsFileTree folder="acme-extension" files={[
          { kind: 'json', name: 'bcode.json', note: 'identity, permissions, contributions' },
          { kind: 'code', name: 'extension.js', note: 'изолированный runtime entry' },
          { kind: 'text', name: 'README.md', note: 'страница расширения в IDE' },
          { kind: 'image', name: 'icon.svg', note: 'иконка до 256 KiB' },
        ]} />
        <DocsCallout title="Документирован только реальный API">
          Раздел описывает BlinkCode 0.4.x и schemaVersion 1. Недоступные возможности не выдаются за будущие или скрытые API.
        </DocsCallout>
      </DocsSection>
      <DocsSection id="capabilities" title="Возможности schema v1">
        <div className="docs-card-grid">
          <article><strong>Commands</strong><p>Сообщение пользователю или открытие настроек.</p></article>
          <article><strong>Built-in features</strong><p>Markdown Preview, Spell Checker и Theme Import.</p></article>
          <article><strong>GitHub marketplace</strong><p>Удаленный официальный каталог плюс встроенные, локальные и приватные пакеты.</p></article>
          <article><strong>Safe activation</strong><p>VM sandbox, permissions, timeout и изоляция ошибок.</p></article>
        </div>
        <DocsCodeBlock language="javascript" code={`blinkcode.registerCommand('acme.sample.about', {
  type: 'showMessage',
  message: 'Sample is active.',
});

blinkcode.registerFeature('markdown-preview');`} />
      </DocsSection>
      <DocsSection id="lifecycle" title="Жизненный цикл">
        <DocsSteps steps={[
          { title: 'Catalog discovery', description: 'BlinkCode объединяет официальный GitHub-каталог, встроенные и пользовательские marketplace roots.' },
          { title: 'Manifest validation', description: 'Проверяются identity, semver, paths, permissions и resources.' },
          { title: 'Presentation loading', description: 'README и icon читаются безопасно, размеры вычисляются автоматически.' },
          { title: 'Sandbox activation', description: 'Entry file получает только глобальный объект blinkcode.' },
          { title: 'Contribution matching', description: 'Runtime commands сопоставляются с contributes.commands.' },
          { title: 'UI snapshot', description: 'IDE получает extensions, activeFeatures, commands и activationError.' },
        ]} />
      </DocsSection>
      <DocsSection id="limits" title="Чего расширение не получает">
        <DocsChecklist
          variant="negative"
          items={[
            'Node.js globals: process, require, module и Buffer.',
            'Файловую систему, сеть, DOM, React и Electron.',
            'Произвольные панели, webview, LSP и фоновые процессы.',
            'Прямой запуск VSIX без преобразования формата.',
          ]}
        />
      </DocsSection>
    </>
  );
}
