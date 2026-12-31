// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createInputs, Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { PermitBannedType } from './mod.ts';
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

@TestFixture('PermitBannedType')
class _ {
  @Should('be never')
  [TestNames.new](): void {
    assertTypeIs<PermitBannedType<'any'>, never>(IS_TRUE);
  }

  @inputs.nonNil.Should('be {}')
  [TestNames.new](): void {
    assertTypeIs<PermitBannedType<'{}', 'Testing'>, BannedTypes['{}']>(IS_TRUE);
  }

  @inputs.any.Should('be any')
  [TestNames.new](): void {
    assertTypeIs<PermitBannedType<'any', 'Testing'>, BannedTypes['any']>(
      IS_TRUE,
    );
  }

  @inputs.Boolean.Should('be Boolean')
  [TestNames.new](): void {
    assertTypeIs<
      PermitBannedType<'Boolean', 'Testing'>,
      BannedTypes['Boolean']
    >(IS_TRUE);
  }

  @inputs.Function.Should('be Function')
  [TestNames.new](): void {
    assertTypeIs<
      PermitBannedType<'Function', 'Testing'>,
      BannedTypes['Function']
    >(IS_TRUE);
  }

  @inputs.Number.Should('be Number')
  [TestNames.new](): void {
    assertTypeIs<PermitBannedType<'Number', 'Testing'>, BannedTypes['Number']>(
      IS_TRUE,
    );
  }

  @inputs.Object.Should('be Object')
  [TestNames.new](): void {
    assertTypeIs<PermitBannedType<'Object', 'Testing'>, BannedTypes['Object']>(
      IS_TRUE,
    );
  }

  @inputs.String.Should('be String')
  [TestNames.new](): void {
    assertTypeIs<PermitBannedType<'String', 'Testing'>, BannedTypes['String']>(
      IS_TRUE,
    );
  }

  @inputs.Symbol.Should('be Symbol')
  [TestNames.new](): void {
    assertTypeIs<PermitBannedType<'Symbol', 'Testing'>, BannedTypes['Symbol']>(
      IS_TRUE,
    );
  }
}
