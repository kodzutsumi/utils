// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { TestFixture, TestNames, With } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { ResolveExtends } from './mod.ts';

const IS_TRUE = true;

const paramTypes = With('Type', 'SuperType');

type Type = { first: string; last: string; middle: string };
type SuperType = { first: string; last: string };

@TestFixture('ResolveExtends')
class _ {
  @paramTypes.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<ResolveExtends<Type, SuperType>, true>(IS_TRUE);
  }

  @paramTypes.reversed.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<ResolveExtends<SuperType, Type>, false>(IS_TRUE);
  }

  @paramTypes.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<ResolveExtends<[Type], [SuperType]>, true>(IS_TRUE);
  }

  @paramTypes.reversed.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<ResolveExtends<[SuperType], [Type]>, false>(IS_TRUE);
  }

  @paramTypes.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<ResolveExtends<[Type, Type], [Type, Type]>, true>(IS_TRUE);
  }

  @paramTypes.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      ResolveExtends<[SuperType, SuperType], [SuperType, SuperType]>,
      true
    >(IS_TRUE);
  }

  @paramTypes.reversed.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<ResolveExtends<[Type, SuperType], [SuperType, Type]>, false>(
      IS_TRUE,
    );
  }
}
