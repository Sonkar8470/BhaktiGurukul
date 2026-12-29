import { applyDecorators } from '@nestjs/common';
import { Transform } from 'class-transformer';
import { Matches, ValidateIf } from 'class-validator';

/** The field may be left out, but null is not allowed (the column is NOT NULL). */
export const OptionalNotNull = () =>
  ValidateIf((_, value) => value !== undefined);

export const Trim = () =>
  Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  );

/** http(s) link, or a file uploaded to this API. Blocks javascript: links. */
export const IsAssetUrl = () =>
  applyDecorators(
    Matches(/^(https?:\/\/\S+|\/uploads\/[\w.-]+)$/i, {
      message: '$property must be an http(s) link or an uploaded file',
    }),
  );

export const IsSlug = () =>
  Matches(/^[a-z0-9]+(-[a-z0-9]+)*$/, {
    message: 'slug may only have small letters, numbers and hyphens',
  });
