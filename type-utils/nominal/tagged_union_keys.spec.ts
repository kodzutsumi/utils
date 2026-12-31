// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { TaggedUnion, TaggedUnionKeys } from '@kz/type-utils/nominal';

const IS_TRUE = true;

@TestFixture('TaggedUnionKeys')
class _ {
  @Should('extract tagged union keys')
  [TestNames.new](): void {
    type Style = TaggedUnion<{
      outline: { color: string; borderWidth: number };
      filled: { color: string; backgroundColor: string };
      link: { color: string; underline: boolean };
    }>;

    assertTypeIs<TaggedUnionKeys<Style>, 'outline' | 'filled' | 'link'>(
      IS_TRUE,
    );
  }

  @Should('extract tagged union keys with custom tag')
  [TestNames.new](): void {
    type Style = TaggedUnion<{
      outline: { color: string; borderWidth: number };
      filled: { color: string; backgroundColor: string };
      link: { color: string; underline: boolean };
    }, 'style'>;

    assertTypeIs<
      TaggedUnionKeys<Style, 'style'>,
      'outline' | 'filled' | 'link'
    >(IS_TRUE);
  }
}
