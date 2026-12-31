// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { Tagged } from '@kz/type-utils/nominal';

import type { ExtractTaggedMetadata } from './extract_tagged_metadata.ts';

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
}
