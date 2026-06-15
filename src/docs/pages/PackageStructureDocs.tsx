import DocsCallout from '../../components/docs/DocsCallout';
import DocsCodeBlock from '../../components/docs/DocsCodeBlock';
import DocsFileTree from '../../components/docs/DocsFileTree';
import DocsSection from '../../components/docs/DocsSection';
import DocsTable from '../../components/docs/DocsTable';

export default function PackageStructureDocs() {
  return (
    <>
      <DocsSection id="files" title="Обязательные файлы">
        <DocsFileTree folder="publisher-extension" files={[
          { kind: 'json', name: 'bcode.json', note: 'обязательный manifest' },
          { kind: 'code', name: 'extension.js', note: 'entry file до 128 KiB' },
          { kind: 'text', name: 'README.md', note: 'Markdown до 512 KiB' },
          { kind: 'image', name: 'icon.svg', note: 'PNG/JPEG/WebP/SVG до 256 KiB' },
        ]} />
        <p>Имена можно изменить через manifest, но <code>main</code>, <code>readme</code> и <code>icon</code> обязаны быть файлами непосредственно в корне package.</p>
      </DocsSection>
      <DocsSection id="paths" title="Правила путей">
        <DocsTable columns={['Допустимо', 'Запрещено', 'Причина']} rows={[
          [<code>extension.js</code>, <code>dist/extension.js</code>, 'Вложенные пути schema v1 не поддерживает'],
          [<code>README.md</code>, <code>../README.md</code>, 'Запрещен выход из package root'],
          [<code>icon.svg</code>, <code>./assets/icon.svg</code>, 'Значение не может начинаться с точки'],
        ]} />
      </DocsSection>
      <DocsSection id="readme" title="README и detail preview">
        <DocsCodeBlock language="markdown" code={`# Acme Tools

Коротко объясните пользу расширения.

## Features
- Что добавляет пакет

## Commands
- \`acme.tools.about\`

## Configuration
Как пользователь меняет поведение.

## Limitations
Что пока не поддерживается.`} />
      </DocsSection>
      <DocsSection id="icon" title="Безопасная иконка">
        <DocsCallout type="warning" title="Активный SVG запрещен">
          Не используйте script, foreignObject, event handlers, javascript URLs и внешние HTTP-ресурсы.
        </DocsCallout>
        <DocsCodeBlock language="svg" code={`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" rx="28" fill="#4f8cff"/>
  <path d="M36 64h56" stroke="#fff" stroke-width="10"/>
</svg>`} />
      </DocsSection>
      <DocsSection id="publish-files" title="Что попадет в marketplace">
        <p>Publish рекурсивно копирует package, исключая только <code>.git</code> и <code>node_modules</code>. Не храните рядом secrets, .env, backups и лишние build artifacts.</p>
      </DocsSection>
    </>
  );
}
