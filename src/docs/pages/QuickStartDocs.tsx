import DocsCallout from '../../components/docs/DocsCallout';
import DocsChecklist from '../../components/docs/DocsChecklist';
import DocsCodeBlock from '../../components/docs/DocsCodeBlock';
import DocsSection from '../../components/docs/DocsSection';
import DocsSteps from '../../components/docs/DocsSteps';

export default function QuickStartDocs() {
  return (
    <>
      <DocsSection id="requirements" title="Требования">
        <DocsChecklist items={[
          'Node.js 20 или новее.',
          'npm и установленный BlinkCode.',
          <>Глобальный пакет <code>@lovlydev/blinkcode-cli</code>.</>,
        ]} />
        <DocsCodeBlock title="Установка CLI" language="bash" code={`npm install -g @lovlydev/blinkcode-cli
bcode --help`} />
      </DocsSection>
      <DocsSection id="create" title="Создание первого расширения">
        <DocsSteps steps={[
          { title: 'Создайте package', description: <code>bcode create acme.hello-world</code> },
          { title: 'Перейдите в директорию', description: <code>cd acme-hello-world</code> },
          { title: 'Измените manifest и runtime', description: 'Сохраните одинаковый command id в declaration и registration.' },
          { title: 'Проверьте package', description: <code>bcode validate</code> },
          { title: 'Установите локально', description: <code>bcode install</code> },
          { title: 'Опубликуйте для всех', description: <code>bcode publish . --catalog ../blinkcode-extensions</code> },
        ]} />
        <DocsCodeBlock title="extension.js" language="javascript" code={`blinkcode.registerCommand('acme.hello-world.hello', {
  type: 'showMessage',
  message: 'Привет! Расширение работает.',
});`} />
      </DocsSection>
      <DocsSection id="manifest" title="Минимальный manifest">
        <DocsCodeBlock title="bcode.json" language="json" code={`{
  "schemaVersion": 1,
  "id": "acme.hello-world",
  "name": "hello-world",
  "displayName": "Acme Hello World",
  "publisher": "acme",
  "version": "0.1.0",
  "description": "Первое расширение Acme.",
  "main": "extension.js",
  "readme": "README.md",
  "icon": "icon.svg",
  "permissions": ["commands"],
  "contributes": {
    "commands": [{
      "command": "acme.hello-world.hello",
      "title": "Hello World: Показать приветствие"
    }]
  }
}`} />
        <DocsCallout type="warning" title="Declaration и registration">
          Команда появляется в IDE только если один command id указан и в <code>contributes.commands</code>, и в <code>registerCommand</code>.
        </DocsCallout>
      </DocsSection>
      <DocsSection id="verify" title="Проверка в BlinkCode">
        <DocsSteps steps={[
          { title: 'Откройте Extensions', description: 'Перейдите в раздел расширений через Activity Bar.' },
          { title: 'Найдите пакет', description: 'Используйте displayName или полный extension id.' },
          { title: 'Установите расширение', description: 'Установите пакет и убедитесь, что он включён.' },
          { title: 'Проверьте страницу', description: 'Откройте detail preview и прочитайте README.' },
          { title: 'Запустите команду', description: 'Выполните зарегистрированную команду в блоке Commands.' },
          { title: 'Проверьте отключение', description: 'Отключите расширение и убедитесь, что contribution исчезла.' },
        ]} />
      </DocsSection>
    </>
  );
}
