import DocsCallout from '../../components/docs/DocsCallout';
import DocsCodeBlock from '../../components/docs/DocsCodeBlock';
import DocsSection from '../../components/docs/DocsSection';
import DocsSteps from '../../components/docs/DocsSteps';
import DocsTable from '../../components/docs/DocsTable';

export default function PublishingDocs() {
  return (
    <>
      <DocsSection id="models" title="Варианты публикации">
        <div className="docs-card-grid">
          <article><strong>Public GitHub marketplace</strong><p>Проверенные расширения скачиваются из официального репозитория без отдельного сервера.</p></article>
          <article><strong>Built-in catalog</strong><p>Расширения, поставляемые вместе с BlinkCode.</p></article>
          <article><strong>Private catalog</strong><p>Git repository, shared folder или release artifact команды.</p></article>
        </div>
      </DocsSection>
      <DocsSection id="release" title="Release workflow">
        <DocsSteps steps={[
          { title: 'Обновите version', description: 'Следуйте Semantic Versioning.' },
          { title: 'Обновите даты', description: 'lastUpdatedAt и lastReleasedAt в ISO UTC.' },
          { title: 'Обновите README', description: 'Опишите только реально работающие изменения.' },
          { title: 'Запустите validate', description: <code>bcode validate .</code> },
          { title: 'Подготовьте каталог', description: <code>bcode publish . --catalog ../blinkcode-extensions</code> },
          { title: 'Откройте pull request', description: 'После CI и review расширение станет доступно всем пользователям.' },
          { title: 'Проверьте lifecycle', description: 'Install, Disable, Enable и Uninstall.' },
        ]} />
      </DocsSection>
      <DocsSection id="registry" title="marketplace.json">
        <DocsCodeBlock language="json" code={`{
  "schemaVersion": 1,
  "extensions": [{
    "id": "acme.sample",
    "directory": "acme-sample",
    "featured": false,
    "defaultInstalled": false
  }]
}`} />
        <p>CLI создает запись с <code>featured: false</code> и <code>defaultInstalled: false</code>. После merge IDE получает ее из GitHub Raw.</p>
      </DocsSection>
      <DocsSection id="operations" title="Установка и состояние">
        <DocsTable columns={['Операция', 'Изменение']} rows={[
          ['Install', 'Создает installed state и включает package'],
          ['Disable', 'Сохраняет установку, отключает activation'],
          ['Enable', 'Повторно активирует package'],
          ['Uninstall', 'Удаляет installed state'],
        ]} />
      </DocsSection>
      <DocsSection id="internal-api" title="Внутренний HTTP API IDE">
        <DocsCodeBlock language="http" code={`GET  /api/extensions
POST /api/extensions/:id/install
POST /api/extensions/:id/uninstall
POST /api/extensions/:id/enable
POST /api/extensions/:id/disable`} />
        <DocsCallout title="Это не runtime API">
          Extension sandbox не получает fetch и не должен обращаться к внутренним endpoints. Они предназначены для UI BlinkCode.
        </DocsCallout>
      </DocsSection>
    </>
  );
}
