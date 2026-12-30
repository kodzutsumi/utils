// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type {
  ExtractTaggedMetadata,
  TaggedUnion,
  TaggedUnionKeys,
} from '@kz/type-utils/nominal';
import type { Widen } from '@kz/type-utils/types';

import type { TaggedSymbolKeyType } from './_internal/mod.ts';

const IS_TRUE = true;

type Style = TaggedUnion<{
  outline: { color: string; borderWidth: number };
  filled: { color: string; backgroundColor: string };
  link: { color: string; underline: boolean };
}>;

class _ {
  @Should('create a tagged union')
  [TestNames.new](): void {
    type Style = TaggedUnion<{
      outline: { color: string; borderWidth: number };
      filled: { color: string; backgroundColor: string };
      link: { color: string; underline: boolean };
    }>;

    assertTypeHas<
      Style,
      ({
        [TaggedSymbolKeyType]: 'link';
        color: string;
        underline: boolean;
      } | {
        [TaggedSymbolKeyType]: 'outline';
        color: string;
        borderWidth: number;
      } | {
        [TaggedSymbolKeyType]: 'filled';
        color: string;
        backgroundColor: string;
      })
    >(IS_TRUE);
  }

  @Should('extract tagged union keys')
  [TestNames.new](): void {
    assertTypeIs<TaggedUnionKeys<Style>, 'outline' | 'filled' | 'link'>(
      IS_TRUE,
    );
  }

  @Should('extract metadata from a tagged union')
  [TestNames.new](): void {
    type LinkStyle = ExtractTaggedMetadata<Style, 'link'>;
    type OutlineStyle = ExtractTaggedMetadata<Style, 'outline'>;

    assertTypeHas<LinkStyle, {
      color: string;
      underline: boolean;
    }>(IS_TRUE);

    assertTypeHas<OutlineStyle, {
      color: string;
      borderWidth: number;
    }>(IS_TRUE);

    assertTypeIs<LinkStyle, OutlineStyle>(!IS_TRUE);
  }

  @Should('widen to the untagged type')
  [TestNames.new](): void {
    type UntaggedStyle = Widen<Style>;

    assertTypeHas<
      UntaggedStyle,
      | { color: string; borderWidth: number }
      | { color: string; backgroundColor: string }
      | { color: string; underline: boolean }
    >(IS_TRUE);
  }
}
