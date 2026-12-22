// import { BadRequestException } from "@nestjs/common";

// export const normalizeTypeIds = (typeId: string | string[]): string[] => {
//     if (Array.isArray(typeId)) {
//         return [...new Set(typeId.map(id => id.trim()).filter(Boolean))];
//     }

//     const value = typeId.trim();

//     if (!value) {
//         return [];
//     }

//     if (value.startsWith('[')) {
//         const parsed: unknown = JSON.parse(value);

//         if (
//             !Array.isArray(parsed) ||
//             !parsed.every(id => typeof id === 'string')
//         ) {
//             throw new BadRequestException('Invalid typeId format');
//         }

//         return [
//             ...new Set(
//                 parsed.map(id => id.trim()).filter(Boolean),
//             ),
//         ];
//     }

//     return [value];
// }



import { BadRequestException } from '@nestjs/common';

export function normalizeTypeIds(
  value: string | string[],
): string[] {
  if (Array.isArray(value)) {
    return [...new Set(
      value.map(item => item.trim()).filter(Boolean),
    )];
  }

  const normalizedValue = value.trim();

  if (!normalizedValue) {
    return [];
  }

  if (normalizedValue.startsWith('[') &&
      normalizedValue.endsWith(']')) {
    try {
      const parsed: unknown = JSON.parse(normalizedValue);

      if (
        !Array.isArray(parsed) ||
        !parsed.every(item => typeof item === 'string')
      ) {
        throw new Error();
      }

      return [...new Set(
        parsed.map(item => item.trim()).filter(Boolean),
      )];
    } catch {
      // پشتیبانی از فرمت [id1,id2]
      const items = normalizedValue
        .slice(1, -1)
        .split(',')
        .map(item => item.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);

      return [...new Set(items)];
    }
  }

  return [normalizedValue];
}
