// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas } from '@kz/testing/types';

import type { TaggedUnion } from '@kz/type-utils/nominal';

import type { ExtractTaggedUnionMetadata } from './extract_tagged_union_metadata.ts';

const IS_TRUE = true;

@TestFixture('ExtractTaggedUnionMetadata')
class _ {
  @Should('extract metadata from a tagged union type')
  [TestNames.new](): void {
    type Style = TaggedUnion<{
      outline: { color: string; borderWidth: number };
      filled: { color: string; backgroundColor: string };
      link: { color: string; underline: boolean };
    }>;
    type OutlineStyle = ExtractTaggedUnionMetadata<Style, 'outline'>;

    assertTypeHas<OutlineStyle, { color: string; borderWidth: number }>(
      IS_TRUE,
    );
  }
}
