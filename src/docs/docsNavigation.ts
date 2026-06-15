import type { ComponentType } from 'react';
import CliDocs from './pages/CliDocs';
import DebuggingDocs from './pages/DebuggingDocs';
import ManifestDocs from './pages/ManifestDocs';
import OverviewDocs from './pages/OverviewDocs';
import PackageStructureDocs from './pages/PackageStructureDocs';
import PermissionsDocs from './pages/PermissionsDocs';
import PublishingDocs from './pages/PublishingDocs';
import QuickStartDocs from './pages/QuickStartDocs';
import RuntimeApiDocs from './pages/RuntimeApiDocs';

export interface DocsEntry {
  component: ComponentType;
  description: string;
  group: 'Начало' | 'Справочник' | 'Выпуск';
  slug: string;
  title: string;
}

export const docsNavigation: DocsEntry[] = [
  { slug: 'overview', title: 'Обзор платформы', description: 'Архитектура и возможности extension schema v1.', group: 'Начало', component: OverviewDocs },
  { slug: 'quick-start', title: 'Быстрый старт', description: 'Первое расширение от create до запуска.', group: 'Начало', component: QuickStartDocs },
  { slug: 'package-structure', title: 'Структура пакета', description: 'Файлы, README, icon и правила путей.', group: 'Справочник', component: PackageStructureDocs },
  { slug: 'manifest', title: 'Манифест bcode.json', description: 'Все поля, contributions и metadata.', group: 'Справочник', component: ManifestDocs },
  { slug: 'runtime-api', title: 'Runtime API', description: 'registerCommand, registerFeature и actions.', group: 'Справочник', component: RuntimeApiDocs },
  { slug: 'permissions', title: 'Permissions и sandbox', description: 'Изоляция, лимиты и безопасность.', group: 'Справочник', component: PermissionsDocs },
  { slug: 'cli', title: 'CLI bcode', description: 'Create, validate, publish и private catalog.', group: 'Выпуск', component: CliDocs },
  { slug: 'publishing', title: 'Публикация', description: 'Marketplace, версии и lifecycle установки.', group: 'Выпуск', component: PublishingDocs },
  { slug: 'debugging', title: 'Тестирование и отладка', description: 'Ошибки, CI и release checklist.', group: 'Выпуск', component: DebuggingDocs },
];

export function getDocsEntry(slug: string | undefined) {
  return docsNavigation.find(entry => entry.slug === slug);
}
