import { PLATFORM_LIEPIN } from '@/common';

export function getJobDateKind(platform: string) {
  return platform === PLATFORM_LIEPIN ? '最近刷新' : '发布';
}

export function getUnknownJobDateLabel(platform: string) {
  return platform === PLATFORM_LIEPIN ? '刷新时间未知' : '发布时间未知';
}
