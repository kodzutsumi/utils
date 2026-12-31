// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type {
  ExtractTaggedMetadata,
  Tagged,
  TaggedUnion,
} from '@kz/type-utils/nominal';

const IS_TRUE = true;

@TestFixture('ExtractTaggedMetadata')
class _ {
  @Should('extract metadata from a tagged type')
  [TestNames.new](): void {
    type JsonOf<Type> = Tagged<string, 'Json', Type>;
    type UserString = JsonOf<{ name: string; age: number }>;
    type UserJson = ExtractTaggedMetadata<UserString, 'Json'>;

    assertTypeIs<UserJson, { name: string; age: number }>(IS_TRUE);
  }

  @Should('extract metadata from a tagged union type')
  [TestNames.new](): void {
    type Style = TaggedUnion<{
      outline: { color: string; borderWidth: number };
      filled: { color: string; backgroundColor: string };
      link: { color: string; underline: boolean };
    }>;
    type OutlineStyle = ExtractTaggedMetadata<Style, 'outline'>;

    assertTypeHas<OutlineStyle, { color: string; borderWidth: number }>(
      IS_TRUE,
    );
  }
}
