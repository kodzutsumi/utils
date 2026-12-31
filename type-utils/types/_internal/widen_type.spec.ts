// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createInputs, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { WidenType } from './mod.ts';

const IS_TRUE = true;

type Inputs = {
  string: 'hello world';
  number: 25;
  boolean: false;
  array: ('Hello' | 'World' | 25)[];
  object: { key: 'hello world'; value: 25 };
};

const takes = createInputs<Inputs>({
  string: 'string',
  number: 'number',
  boolean: 'boolean',
  array: 'array',
  object: 'object',
});

@TestFixture('WidenType')
class _ {
  @takes.string.Should('be string')
  [TestNames.new](): void {
    assertTypeIs<WidenType<Inputs['string']>, string>(IS_TRUE);
  }

  @takes.number.Should('be number')
  [TestNames.new](): void {
    assertTypeIs<WidenType<Inputs['number']>, number>(IS_TRUE);
  }

  @takes.boolean.Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<WidenType<Inputs['boolean']>, boolean>(IS_TRUE);
  }

  @takes.array.Should('be unchanged')
  [TestNames.new](): void {
    assertTypeIs<WidenType<Inputs['array']>, Inputs['array']>(IS_TRUE);
  }

  @takes.object.Should('be unchanged')
  [TestNames.new](): void {
    assertTypeIs<WidenType<Inputs['object']>, Inputs['object']>(IS_TRUE);
  }
}
