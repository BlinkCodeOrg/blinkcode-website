import DocsCallout from '../../components/docs/DocsCallout';
import DocsCodeBlock from '../../components/docs/DocsCodeBlock';
import DocsSection from '../../components/docs/DocsSection';
import DocsTable from '../../components/docs/DocsTable';

export default function CliDocs() {
  return (
    <>
      <DocsSection id="install" title="Установка CLI">
        <DocsCodeBlock language="bash" code={`npm install -g @lovlydev/blinkcode-cli
bcode --help`} />
        <p>CLI требует Node.js 20+ и работает из любого терминала, проекта или редактора.</p>
      </DocsSection>
      <DocsSection id="commands" title="Команды">
        <DocsTable columns={['Команда', 'Назначение']} rows={[
          [<code>bcode create publisher.extension [directory]</code>, 'Создать starter package'],
          [<code>bcode validate [directory]</code>, 'Проверить manifest, files и activation'],
          [<code>bcode install [directory]</code>, 'Установить в локальный marketplace'],
          [<code>bcode publish [directory] --catalog path</code>, 'Подготовить публикацию в официальный GitHub-каталог'],
        ]} />
      </DocsSection>
      <DocsSection id="create" title="create">
        <DocsCodeBlock language="bash" code={`bcode create acme.sample
bcode create acme.sample ./extensions/sample`} />
        <p>Команда не перезаписывает существующую директорию. Шаблон содержит working command, README и безопасную SVG icon.</p>
      </DocsSection>
      <DocsSection id="validate" title="validate">
        <DocsCodeBlock language="text" title="Успешный вывод" code={`Valid acme.sample@0.1.0
Features: none
Commands: acme.sample.hello`} />
        <p>Validate проверяет JSON, schema, semver, resources, permissions, наличие файлов и реальную sandbox activation. Non-zero exit code подходит для CI.</p>
      </DocsSection>
      <DocsSection id="publish" title="Локальная установка и публичная публикация">
        <DocsCodeBlock language="powershell" code={`bcode install .
bcode install . --marketplace D:\\team\\blinkcode-marketplace

$env:BCODE_MARKETPLACE = 'D:\\team\\blinkcode-marketplace'
bcode install .

git clone https://github.com/YOUR_NAME/blinkcode-extensions.git
bcode publish . --catalog ..\\blinkcode-extensions`} />
        <DocsCallout title="Публичный каталог работает без отдельного сервера">
          После проверки pull request пакет скачивается прямо из GitHub через HTTPS. Установленная копия остается доступной офлайн.
        </DocsCallout>
      </DocsSection>
      <DocsSection id="repo-aliases" title="Aliases в репозитории BlinkCode">
        <DocsCodeBlock language="bash" code={`npm run bcode:create -- acme.sample
npm run bcode:validate -- ./extensions/sample
npm run bcode:publish -- ./extensions/sample`} />
      </DocsSection>
    </>
  );
}
