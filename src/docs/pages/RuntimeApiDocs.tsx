import DocsApiCard from '../../components/docs/DocsApiCard';
import DocsCallout from '../../components/docs/DocsCallout';
import DocsCodeBlock from '../../components/docs/DocsCodeBlock';
import DocsSection from '../../components/docs/DocsSection';
import DocsTable from '../../components/docs/DocsTable';

export default function RuntimeApiDocs() {
  return (
    <>
      <DocsSection id="global" title="Глобальный объект blinkcode">
        <p>Entry file запускается как script. В его глобальной области доступен только замороженный объект <code>blinkcode</code>.</p>
        <DocsCodeBlock language="typescript" code={`blinkcode.registerCommand(commandId, action);
blinkcode.registerFeature(featureId);`} />
      </DocsSection>
      <DocsSection id="register-command" title="registerCommand">
        <DocsApiCard title="blinkcode.registerCommand" permission="commands" signature={`registerCommand(
  command: string,
  action:
    | { type: 'showMessage'; message: string }
    | { type: 'openSettings' }
): void`}>
          <p>Регистрирует command action. Идентификатор должен совпадать с declaration в <code>contributes.commands</code>.</p>
        </DocsApiCard>
        <div className="docs-two-column">
          <DocsCodeBlock title="showMessage" language="javascript" code={`blinkcode.registerCommand('acme.about', {
  type: 'showMessage',
  message: 'Acme is active.',
});`} />
          <DocsCodeBlock title="openSettings" language="javascript" code={`blinkcode.registerCommand('acme.settings', {
  type: 'openSettings',
});`} />
        </div>
      </DocsSection>
      <DocsSection id="register-feature" title="registerFeature">
        <DocsApiCard title="blinkcode.registerFeature" permission="feature:<id>" signature="registerFeature(feature: string): void">
          <p>Включает подготовленную возможность BlinkCode. Расширение не внедряет ее код, а активирует встроенный модуль IDE.</p>
        </DocsApiCard>
        <DocsTable columns={['Feature', 'Permission', 'Назначение']} rows={[
          [<code>markdown-preview</code>, <code>feature:markdown-preview</code>, 'Preview Markdown и MDX'],
          [<code>spell-checker</code>, <code>feature:spell-checker</code>, 'Орфография и quick fixes'],
          [<code>theme-import</code>, <code>feature:theme-import</code>, 'Импорт JSON color themes'],
        ]} />
      </DocsSection>
      <DocsSection id="combined" title="Комбинированный runtime">
        <DocsCodeBlock language="javascript" title="extension.js" code={`blinkcode.registerFeature('markdown-preview');

blinkcode.registerCommand('acme.markdown.about', {
  type: 'showMessage',
  message: 'Markdown Preview is enabled.',
});

blinkcode.registerCommand('acme.markdown.settings', {
  type: 'openSettings',
});`} />
      </DocsSection>
      <DocsSection id="errors" title="Ошибки API">
        <DocsTable columns={['Ситуация', 'Результат']} rows={[
          ['Нет commands permission', <code>Missing permission: commands</code>],
          ['Нет feature permission', <code>Missing permission: feature:&lt;id&gt;</code>],
          ['Пустой command id', <code>Invalid command id</code>],
          ['Неизвестный action', <code>Unsupported command action</code>],
          ['Выполнение дольше 100 ms', 'VM timeout'],
        ]} />
        <DocsCallout title="Top-level код является activation">
          Lifecycle hooks пока отсутствуют. Entry file должен быть детерминированным, быстрым и заниматься только регистрацией contributions.
        </DocsCallout>
      </DocsSection>
    </>
  );
}
