// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
// deno-lint-ignore-file no-explicit-any ban-types

import { createInputs, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { BannedTypes } from '@kz/type-utils/lint';

const IS_TRUE = true;

const inputs = createInputs<Omit<BannedTypes, '{}'> & { 'nonNil': string }>({
  nonNil: '{}',
  any: 'any',
  Boolean: 'Boolean',
  Function: 'Function',
  Number: 'Number',
  Object: 'Object',
  String: 'String',
  Symbol: 'Symbol',
});

@TestFixture('BannedTypes')
class _ {
  @inputs.nonNil.Should('be {}')
  [TestNames.new](): void {
    assertTypeIs<BannedTypes['{}'], {}>(IS_TRUE);
  }

  @inputs.any.Should('be any')
  [TestNames.new](): void {
    assertTypeIs<BannedTypes['any'], any>(IS_TRUE);
  }

  @inputs.Boolean.Should('be Boolean')
  [TestNames.new](): void {
    assertTypeIs<BannedTypes['Boolean'], Boolean>(IS_TRUE);
  }

  @inputs.Function.Should('be Function')
  [TestNames.new](): void {
    assertTypeIs<BannedTypes['Function'], Function>(IS_TRUE);
  }

  @inputs.Number.Should('be Number')
  [TestNames.new](): void {
    assertTypeIs<BannedTypes['Number'], Number>(IS_TRUE);
  }

  @inputs.Object.Should('be Object')
  [TestNames.new](): void {
    assertTypeIs<BannedTypes['Object'], Object>(IS_TRUE);
  }

  @inputs.String.Should('be String')
  [TestNames.new](): void {
    assertTypeIs<BannedTypes['String'], String>(IS_TRUE);
  }

  @inputs.Symbol.Should('be Symbol')
  [TestNames.new](): void {
    assertTypeIs<BannedTypes['Symbol'], Symbol>(IS_TRUE);
  }
}
